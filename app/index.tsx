// @ts-nocheck
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Dimensions, SafeAreaView, StatusBar } from 'react-native';
import styles from '../assets/styles';
import GameView from '../components/GameView';
import LevelComplete from '../components/LevelComplete';
import LevelMenu from '../components/LevelMenu';
import Modals from '../components/Modals';
import RetryModal from '../components/RetryModal';
import { achievements, levels, powerUpTypes } from '../data/gameData';

const { width, height } = Dimensions.get('window');

const BubbleWrapGame = () => {
  // Game State
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [targetCount, setTargetCount] = useState(0);
  const [poppedCount, setPoppedCount] = useState(0);
  const [wrongPops, setWrongPops] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [sequence, setSequence] = useState([]);
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [showingSequence, setShowingSequence] = useState(false);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  
  // Power-ups State
  const [activePowerUps, setActivePowerUps] = useState([]);
  const [availablePowerUps, setAvailablePowerUps] = useState([]);
  const [powerUpCharges, setPowerUpCharges] = useState({});
  
  // UI State
  const [showLevelMenu, setShowLevelMenu] = useState(true);
  const [showInstructions, setShowInstructions] = useState(false);
  const [showLevelComplete, setShowLevelComplete] = useState(false);
  const [showRetryModal, setShowRetryModal] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showPowerUpShop, setShowPowerUpShop] = useState(false);
  const [stars, setStars] = useState(0);
  const [finalTime, setFinalTime] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  
  // Visual Effects
  const [screenShake, setScreenShake] = useState(new Animated.Value(0));
  const [particles, setParticles] = useState([]);
  const [scorePopups, setScorePopups] = useState([]);
  const [comboIndicator, setComboIndicator] = useState(null);
  
  // Player Progress
  const [playerProgress, setPlayerProgress] = useState({
    totalStars: 0,
    totalScore: 0,
    levelsCompleted: 0,
    levelScores: {},
    unlockedAchievements: [],
    totalCoins: 100,
    retryCount: {},
    powerUpInventory: {},
  });
  
  // Bubbles
  const [bubbles, setBubbles] = useState([]);
  
  // Refs
  const timerRef = useRef(null);
  const soundRef = useRef(null);
  const backgroundMusicRef = useRef(null);
  
  // Initialize Audio and Haptics
  useEffect(() => {
    const initAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          staysActiveInBackground: false,
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          playThroughEarpieceAndroid: false,
        });
      } catch (e) {
        console.log('Failed to initialize audio', e);
      }
    };
    
    initAudio();
    loadPlayerProgress();
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);
  
  // Load Player Progress from AsyncStorage
  const loadPlayerProgress = async () => {
    try {
      const saved = await AsyncStorage.getItem('bubbleWrapProgress');
      if (saved) {
        const progress = JSON.parse(saved);
        setPlayerProgress(progress);
      }
    } catch (e) {
      console.log('Failed to load progress', e);
    }
  };
  
  // Save Player Progress
  const savePlayerProgress = async (progress) => {
    try {
      await AsyncStorage.setItem('bubbleWrapProgress', JSON.stringify(progress));
    } catch (e) {
      console.log('Failed to save progress', e);
    }
  };
  
  // Enhanced Sound Effects
  const playSound = useCallback(async (type = 'pop', frequency = 200, duration = 0.1) => {
    try {
      // Different sound types
      const soundTypes = {
        pop: { freq: 200, duration: 0.1 },
        success: { freq: 400, duration: 0.2 },
        error: { freq: 100, duration: 0.3 },
        powerup: { freq: 600, duration: 0.3 },
        achievement: { freq: 800, duration: 0.5 },
        combo: { freq: 300 + (combo * 10), duration: 0.1 }
      };
      
      const sound = soundTypes[type] || soundTypes.pop;
      
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }
      
      // Create a simple beep sound
      const { sound: audioSound } = await Audio.Sound.createAsync(
        { uri: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT' },
        { shouldPlay: true, volume: 0.5 }
      );
      
      soundRef.current = audioSound;
    } catch (e) {
      console.log('Failed to play sound', e);
    }
  }, [combo]);
  
  // Haptic Feedback
  const triggerHaptic = useCallback((type) => {
    switch(type) {
      case 'light':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'heavy':
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case 'success':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'error':
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
    }
  }, []);
  
  // Screen Shake Effect
  const triggerScreenShake = useCallback(() => {
    Animated.sequence([
      Animated.timing(screenShake, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(screenShake, { toValue: -10, duration: 50, useNativeDriver: true }),
      Animated.timing(screenShake, { toValue: 10, duration: 50, useNativeDriver: true }),
      Animated.timing(screenShake, { toValue: 0, duration: 50, useNativeDriver: true }),
    ]).start();
  }, [screenShake]);
  
  // Create Particle Effects
  const createParticles = useCallback((x, y, color = '#ffffff', count = 8) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const velocity = 50 + Math.random() * 100;
      newParticles.push({
        id: Date.now() + i,
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        color,
        size: 4 + Math.random() * 4,
        life: 1,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    
    // Remove particles after animation
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  }, []);
  
  // Check and Unlock Achievements
  const checkAchievements = useCallback(() => {
    const newAchievements = [];
    
    // Check various achievement conditions
    if (poppedCount === 1 && !playerProgress.unlockedAchievements.includes('first_pop')) {
      newAchievements.push('first_pop');
    }
    
    if (combo >= 50 && !playerProgress.unlockedAchievements.includes('combo_master')) {
      newAchievements.push('combo_master');
    }
    
    if (playerProgress.totalStars >= 30 && !playerProgress.unlockedAchievements.includes('star_collector')) {
      newAchievements.push('star_collector');
    }
    
    // Unlock new achievements
    if (newAchievements.length > 0) {
      const updatedProgress = {
        ...playerProgress,
        unlockedAchievements: [...playerProgress.unlockedAchievements, ...newAchievements],
      };
      setPlayerProgress(updatedProgress);
      savePlayerProgress(updatedProgress);
      
      // Show achievement notification
      newAchievements.forEach(achievementId => {
        const achievement = achievements.find(a => a.id === achievementId);
        if (achievement) {
          showAchievementNotification(achievement);
        }
      });
    }
  }, [poppedCount, combo, playerProgress]);
  
  // Show Achievement Notification
  const showAchievementNotification = (achievement) => {
    playSound('achievement');
    triggerHaptic('success');
    // You could show a toast or modal here
    Alert.alert('🏆 Achievement Unlocked!', `${achievement.name}\n${achievement.description}`);
  };
  
  // Activate Power-up
  const activatePowerUp = useCallback((powerUpType) => {
    if (powerUpCharges[powerUpType] <= 0) return;
    
    const powerUp = powerUpTypes[powerUpType];
    
    // Decrease charge
    setPowerUpCharges(prev => ({
      ...prev,
      [powerUpType]: prev[powerUpType] - 1
    }));
    
    // Activate power-up
    if (powerUpType === 'extraLife') {
      setLives(prev => prev + 1);
      playSound('powerup');
      triggerHaptic('success');
    } else {
      setActivePowerUps(prev => [...prev, { type: powerUpType, endTime: Date.now() + powerUp.duration }]);
      playSound('powerup');
      triggerHaptic('medium');
    }
  }, [powerUpCharges, playSound, triggerHaptic]);
  
  // Check Active Power-ups
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setActivePowerUps(prev => prev.filter(p => p.endTime > now));
    }, 100);
    
    return () => clearInterval(interval);
  }, []);
  
  // Update Particles
  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: p.x + p.vx * 0.1,
        y: p.y + p.vy * 0.1,
        vy: p.vy + 2, // gravity
        life: p.life - 0.02,
      })).filter(p => p.life > 0));
    }, 16);
    
    return () => clearInterval(interval);
  }, []);
  
  // Start Timer with Power-up Effects
  const startTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        // Check for freeze power-up
        const isFrozen = activePowerUps.some(p => p.type === 'freeze');
        if (isFrozen) return prev;
        
        if (prev <= 1) {
          endLevel(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [activePowerUps]);
  
  // Create Bubbles with Power-ups
  const createBubbles = useCallback((level) => {
    const newBubbles = [];
    
    for (let i = 0; i < level.bubbleCount; i++) {
      let type = 'normal';
      
      // Set bubble type based on level
      switch(level.type) {
        case 'accuracy':
          if (Math.random() < 0.4) {
            type = 'target';
          } else if (Math.random() < 0.3) {
            type = 'danger';
          }
          break;
        case 'bonus':
          if (Math.random() < 0.25) {
            type = 'bonus';
          }
          break;
        case 'memory':
          type = 'sequence';
          break;
        case 'sequence':
          type = 'sequence';
          break;
        case 'ultimate':
          const rand = Math.random();
          if (rand < 0.2) type = 'bonus';
          else if (rand < 0.3) type = 'danger';
          else if (rand < 0.4) type = 'target';
          break;
      }
      
      // Add power-up bubbles randomly
      if (Math.random() < 0.05 && level.powerUps && level.powerUps.length > 0) {
        type = 'powerup';
      }
      
      newBubbles.push({
        id: i,
        type,
        popped: false,
        animValue: new Animated.Value(1),
        position: {
          x: (i % 8) * (width / 8) + 40,
          y: Math.floor(i / 8) * 80 + 100
        },
        powerUpType: type === 'powerup' ? level.powerUps[Math.floor(Math.random() * level.powerUps.length)] : null,
      });
    }
    
    setBubbles(newBubbles);
    
    // Set available power-ups for the level
    if (level.powerUps) {
      setAvailablePowerUps(level.powerUps);
      const charges = {};
      level.powerUps.forEach(p => {
        charges[p] = playerProgress.powerUpInventory[p] || 1;
      });
      setPowerUpCharges(charges);
    }
  }, [playerProgress.powerUpInventory]);
  
  // Enhanced Pop Bubble with Combos and Effects
  const popBubble = useCallback((bubbleId, level) => {
    if (!gameActive || showingSequence) return;
    
    const bubble = bubbles.find(b => b.id === bubbleId);
    if (!bubble || bubble.popped) return;
    
    let points = 0;
    let correct = false;
    
    // Check for magnet power-up
    const hasMagnet = activePowerUps.some(p => p.type === 'magnet');
    
    // Handle different level types
    switch(level.type) {
      case 'speed':
      case 'timeattack':
      case 'survival':
      case 'zen':
        points = 10;
        correct = true;
        break;
      case 'accuracy':
        if (bubble.type === 'target') {
          points = 20;
          correct = true;
        } else if (bubble.type === 'danger') {
          const hasShield = activePowerUps.some(p => p.type === 'shield');
          if (!hasShield) {
            setLives(prev => prev - 1);
            triggerScreenShake();
            triggerHaptic('error');
          }
          correct = false;
          playSound('error');
        }
        break;
      case 'bonus':
        if (bubble.type === 'bonus') {
          points = 50;
          correct = true;
        } else {
          points = 5;
          correct = true;
        }
        break;
      case 'memory':
        if (sequenceIndex < sequence.length && 
            bubbleId === sequence[sequenceIndex]) {
          points = 30;
          correct = true;
          setSequenceIndex(prev => prev + 1);
        } else {
          const hasShield = activePowerUps.some(p => p.type === 'shield');
          if (!hasShield) {
            setLives(prev => prev - 1);
            triggerScreenShake();
            triggerHaptic('error');
          }
          correct = false;
          playSound('error');
        }
        break;
      case 'sequence':
        if (bubble.type === 'sequence') {
          points = 15;
          correct = true;
        }
        break;
      case 'combo':
        points = 10 + (combo * 2);
        correct = true;
        break;
      case 'ultimate':
        if (bubble.type === 'bonus') {
          points = 50;
        } else if (bubble.type === 'target') {
          points = 20;
        } else if (bubble.type === 'danger') {
          const hasShield = activePowerUps.some(p => p.type === 'shield');
          if (!hasShield) {
            setLives(prev => prev - 1);
            triggerScreenShake();
            triggerHaptic('error');
          }
          correct = false;
          playSound('error');
        } else {
          points = 10;
        }
        if (bubble.type !== 'danger') correct = true;
        break;
    }
    
    // Handle power-up bubbles
    if (bubble.type === 'powerup' && bubble.powerUpType) {
      activatePowerUp(bubble.powerUpType);
      points = 25;
      correct = true;
    }
    
    if (correct) {
      // Update combo
      setCombo(prev => {
        const newCombo = prev + 1;
        if (newCombo > maxCombo) {
          setMaxCombo(newCombo);
        }
        
        // Show combo indicator at milestones
        if (newCombo % 10 === 0) {
          setComboIndicator(newCombo);
          playSound('combo');
          triggerHaptic('medium');
          setTimeout(() => setComboIndicator(null), 1000);
        }
        
        return newCombo;
      });
      
      // Apply double points power-up
      const hasDouble = activePowerUps.some(p => p.type === 'double');
      if (hasDouble) {
        points *= 2;
      }
      
      // Animate bubble pop
      Animated.timing(bubble.animValue, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true
      }).start();
      
      setBubbles(prev => prev.map(b => 
        b.id === bubbleId 
          ? { ...b, popped: true }
          : b
      ));
      
      setScore(prev => prev + points);
      setPoppedCount(prev => prev + 1);
      playSound('pop');
      triggerHaptic('light');
      
      // Create enhanced particle effects
      const bubbleColor = getBubbleColor(bubble.type);
      createParticles(bubble.position.x + 30, bubble.position.y + 30, bubbleColor, 12);
      
      // Add score popup with animation
      setScorePopups(prev => [...prev, {
        id: Date.now(),
        x: bubble.position.x,
        y: bubble.position.y,
        points,
        combo: combo > 0 ? combo : null,
      }]);
      
      // Remove score popup after animation
      setTimeout(() => {
        setScorePopups(prev => prev.filter(p => p.id !== Date.now()));
      }, 1000);
    } else {
      // Reset combo on wrong pop
      setCombo(0);
      setWrongPops(prev => prev + 1);
    }
    
    checkAchievements();
    checkWinCondition(level);
  }, [gameActive, showingSequence, bubbles, sequenceIndex, sequence, combo, maxCombo, activePowerUps, triggerScreenShake, triggerHaptic, playSound, createParticles, activatePowerUp, checkAchievements]);
  
  // Get Bubble Color
  const getBubbleColor = (type) => {
    switch(type) {
      case 'target': return '#fbbf24';
      case 'danger': return '#ef4444';
      case 'bonus': return '#4ade80';
      case 'sequence': return '#a78bfa';
      case 'powerup': return '#f472b6';
      default: return '#ffffff';
    }
  };
  
  // Check Win Condition
  const checkWinCondition = useCallback((level) => {
    if (lives <= 0) {
      endLevel(false);
      return;
    }
    
    if (poppedCount >= targetCount) {
      endLevel(true);
    }
  }, [lives, poppedCount, targetCount]);
  
  // End Level
  const endLevel = useCallback((won) => {
    // Clear timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    
    setGameActive(false);
    
    const level = levels[currentLevelIndex];
    const earnedStars = calculateStars(won, level);
    const finalAccuracy = poppedCount > 0 ? Math.round((poppedCount / (poppedCount + wrongPops)) * 100) : 0;
    
    setStars(earnedStars);
    setFinalTime(level.timeLimit - timeLeft);
    setAccuracy(finalAccuracy);
    
    if (won) {
      // Update progress
      const newProgress = { ...playerProgress };
      if (!newProgress.levelScores[currentLevelIndex] || 
          newProgress.levelScores[currentLevelIndex] < poppedCount) {
        newProgress.levelScores[currentLevelIndex] = poppedCount;
      }
      
      newProgress.totalScore += score;
      newProgress.totalStars += earnedStars;
      if (!newProgress.levelScores[currentLevelIndex]) {
        newProgress.levelsCompleted++;
      }
      
      // Award coins
      const coinsEarned = earnedStars * 10 + Math.floor(score / 100);
      newProgress.totalCoins += coinsEarned;
      
      setPlayerProgress(newProgress);
      savePlayerProgress(newProgress);
      
      setShowLevelComplete(true);
      playSound('success');
      triggerHaptic('success');
    } else {
      // Update retry count
      const newProgress = { ...playerProgress };
      newProgress.retryCount[currentLevelIndex] = (newProgress.retryCount[currentLevelIndex] || 0) + 1;
      setPlayerProgress(newProgress);
      savePlayerProgress(newProgress);
      
      setShowRetryModal(true);
      playSound('error');
      triggerHaptic('error');
    }
  }, [currentLevelIndex, timeLeft, poppedCount, wrongPops, score, playerProgress, playSound, triggerHaptic]);
  
  // Calculate Stars
  const calculateStars = useCallback((won, level) => {
    if (!won) return 0;
    
    for (let i = level.stars.length - 1; i >= 0; i--) {
      if (poppedCount >= level.stars[i]) {
        return i + 1;
      }
    }
    return 1;
  }, [poppedCount]);
  
  // Start Challenge
  const startChallenge = useCallback(() => {
    const level = levels[currentLevelIndex];
    
    // Reset game state
    setScore(0);
    setLives(level.lives);
    setTargetCount(level.target);
    setPoppedCount(0);
    setWrongPops(0);
    setTimeLeft(level.timeLimit);
    setGameActive(true);
    setSequence([]);
    setSequenceIndex(0);
    setCombo(0);
    setMaxCombo(0);
    setScorePopups([]);
    setActivePowerUps([]);
    setParticles([]);
    
    // Create bubbles based on level type
    createBubbles(level);
    
    // Start timer
    startTimer();
    
    // Special handling for memory levels
    if (level.type === 'memory') {
      setTimeout(() => showMemorySequence(), 1000);
    }
  }, [currentLevelIndex, createBubbles, startTimer]);
  
  // Show Memory Sequence
  const showMemorySequence = useCallback(() => {
    setShowingSequence(true);
    const sequenceBubbles = bubbles.filter(b => b.type === 'sequence');
    const newSequence = [];
    
    // Generate random sequence
    for (let i = 0; i < targetCount; i++) {
      const randomIndex = Math.floor(Math.random() * sequenceBubbles.length);
      newSequence.push(randomIndex);
    }
    
    setSequence(newSequence);
    
    // Show sequence
    let index = 0;
    const showNext = () => {
      if (index < newSequence.length) {
        const bubbleId = sequenceBubbles[newSequence[index]].id;
        
        // Animate bubble
        setBubbles(prev => prev.map(b => 
          b.id === bubbleId 
            ? { ...b, highlighted: true }
            : b
        ));
        
        playSound('success', 400, 0.2);
        
        setTimeout(() => {
          setBubbles(prev => prev.map(b => 
            b.id === bubbleId 
              ? { ...b, highlighted: false }
              : b
          ));
          index++;
          setTimeout(showNext, 300);
        }, 600);
      } else {
        setShowingSequence(false);
      }
    };
    
    showNext();
  }, [bubbles, targetCount, playSound]);
  
  // Select Level
  const selectLevel = useCallback((index) => {
    setCurrentLevelIndex(index);
    setShowLevelMenu(false);
    setShowInstructions(true);
  }, []);
  
  // Retry Level
  const retryLevel = useCallback(() => {
    setShowRetryModal(false);
    startChallenge();
  }, [startChallenge]);
  
  // Next Level
  const nextLevel = useCallback(() => {
    setShowLevelComplete(false);
    if (currentLevelIndex < levels.length - 1) {
      selectLevel(currentLevelIndex + 1);
    } else {
      setShowLevelMenu(true);
    }
  }, [currentLevelIndex, selectLevel]);
  
  // Back to Level Menu
  const backToLevelMenu = useCallback(() => {
    setShowLevelComplete(false);
    setShowRetryModal(false);
    setShowInstructions(false);
    setShowLevelMenu(true);
  }, []);
  
  // UI rendering moved to components: LevelMenu, GameView, Modals, LevelComplete, RetryModal
  
  const ctx = {
    // state
    currentLevelIndex,
    score,
    lives,
    targetCount,
    poppedCount,
    wrongPops,
    gameActive,
    timeLeft,
    sequence,
    sequenceIndex,
    showingSequence,
    combo,
    maxCombo,
    activePowerUps,
    availablePowerUps,
    powerUpCharges,
    showLevelMenu,
    showInstructions,
    showLevelComplete,
    showRetryModal,
    showAchievements,
    showPowerUpShop,
    stars,
    finalTime,
    accuracy,
    screenShake,
    particles,
    scorePopups,
    comboIndicator,
    playerProgress,
    bubbles,
    // refs
    timerRef,
    soundRef,
    backgroundMusicRef,
    // actions
    selectLevel,
    startChallenge,
    retryLevel,
    nextLevel,
    backToLevelMenu,
    activatePowerUp,
    popBubble,
    getBubbleColor,
    startTimer,
    createBubbles,
    showMemorySequence,
    playSound,
    triggerHaptic,
    triggerScreenShake,
    createParticles,
    checkAchievements,
    savePlayerProgress,
    loadPlayerProgress,
    calculateStars,
    // misc
    levels,
    achievements,
    powerUpTypes,
    setShowAchievements,
    setShowPowerUpShop,
    setShowInstructions,
    setShowLevelComplete,
    setShowRetryModal,
    setPlayerProgress,
    setPowerUpCharges,
    setAvailablePowerUps,
    setBubbles,
    setScore,
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <GameView ctx={ctx} />
      <LevelMenu ctx={ctx} />
      <Modals ctx={ctx} />
      <LevelComplete ctx={ctx} />
      <RetryModal ctx={ctx} />
    </SafeAreaView>
  );
};

export default BubbleWrapGame;