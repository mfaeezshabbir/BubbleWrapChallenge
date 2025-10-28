import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Animated, ImageBackground, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';
import { levels, powerUpTypes } from '../data/gameData';

const GameView = ({ ctx }: { ctx: any }) => {
  const {
    screenShake,
    activePowerUps,
    availablePowerUps,
    powerUpCharges,
    gameActive,
    comboIndicator,
  bubbles,
    particles,
    scorePopups,
    score,
    poppedCount,
    targetCount,
    lives,
    combo,
    backToLevelMenu,
    activatePowerUp,
    popBubble,
    timeLeft,
    currentLevelIndex,
    getBubbleColor,
  } = ctx;

  return (
    <Animated.View style={[styles.gameContainer, { transform: [{ translateX: screenShake }] }]}> 
      <ImageBackground 
        source={{ uri: 'https://picsum.photos/seed/gamebg/800/600' }}
        style={styles.backgroundImage}
        blurRadius={3}
      >
        <LinearGradient
          colors={['rgba(102, 126, 234, 0.8)', 'rgba(118, 75, 162, 0.8)']}
          style={styles.background}
        />

        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.title}>🫧 Bubble Wrap Challenge</Text>
            <View style={styles.levelInfo}>
              <Text style={styles.levelInfoText}>Level {levels[currentLevelIndex].id}: {levels[currentLevelIndex].name}</Text>
            </View>
            <View style={styles.gameStats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{score}</Text>
                <Text style={styles.statLabel}>Score</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{poppedCount}/{targetCount}</Text>
                <Text style={styles.statLabel}>Target</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{lives}</Text>
                <Text style={styles.statLabel}>Lives</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{combo}x</Text>
                <Text style={styles.statLabel}>Combo</Text>
              </View>
            </View>
            <View style={styles.controls}>
              <TouchableOpacity style={styles.controlButton} onPress={backToLevelMenu}>
                <Text style={styles.controlButtonText}>📋 Menu</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {activePowerUps.length > 0 && (
          <View style={styles.activePowerUpsBar}>
            {activePowerUps.map((powerUp: any, index: number) => {
              const key = powerUp.type as keyof typeof powerUpTypes;
              return (
                <View key={index} style={styles.activePowerUp}>
                  <Text style={styles.activePowerUpIcon}>{powerUpTypes[key].icon}</Text>
                  <Text style={styles.activePowerUpTimer}>{Math.ceil((powerUp.endTime - Date.now()) / 1000)}s</Text>
                </View>
              );
            })}
          </View>
        )}

        {availablePowerUps.length > 0 && gameActive && (
          <View style={styles.powerUpControls}>
            {availablePowerUps.map((powerUpType: string) => {
              const powerUp = powerUpTypes[powerUpType as keyof typeof powerUpTypes];
              const charges = powerUpCharges[powerUpType] || 0;
              const isActive = activePowerUps.some((p: any) => p.type === powerUpType);

              return (
                <TouchableOpacity
                  key={powerUpType}
                  style={[
                    styles.powerUpControl,
                    { backgroundColor: powerUp.color },
                    charges <= 0 && styles.powerUpControlDisabled,
                    isActive && styles.powerUpControlActive
                  ]}
                  onPress={() => activatePowerUp(powerUpType)}
                  disabled={charges <= 0 || isActive}
                >
                  <Text style={styles.powerUpControlIcon}>{powerUp.icon}</Text>
                  <Text style={styles.powerUpControlCharges}>{charges}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {gameActive && (
          <View style={styles.gameProgress}>
            <Text style={styles.timer}>{timeLeft}s</Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${((levels[currentLevelIndex].timeLimit - timeLeft) / levels[currentLevelIndex].timeLimit) * 100}%` }
                ]}
              />
            </View>
          </View>
        )}

        {comboIndicator && (
          <View style={styles.comboIndicator}>
            <Text style={styles.comboText}>{comboIndicator}x COMBO!</Text>
          </View>
        )}

        <View style={styles.bubbleContainer}>
          {bubbles.map((bubble: any) => (
            <Animated.View
              key={bubble.id}
              style={[
                styles.bubble,
                {
                  backgroundColor: getBubbleColor ? getBubbleColor(bubble.type) : '#ffffff',
                  left: bubble.position.x,
                  top: bubble.position.y,
                  transform: [{ scale: bubble.animValue }],
                  borderWidth: bubble.highlighted ? 3 : 0,
                  borderColor: '#fbbf24',
                }
              ]}
            >
              <TouchableOpacity
                style={styles.bubbleTouchable}
                onPress={() => popBubble(bubble.id, levels[currentLevelIndex])}
                disabled={!gameActive || bubble.popped}
              />
              {bubble.type === 'powerup' && bubble.powerUpType && (
                <Text style={styles.powerUpBubbleIcon}>{powerUpTypes[bubble.powerUpType as keyof typeof powerUpTypes].icon}</Text>
              )}
            </Animated.View>
          ))}

          {particles.map((particle: any) => (
            <Animated.View
              key={particle.id}
              style={[
                styles.particle,
                {
                  left: particle.x,
                  top: particle.y,
                  backgroundColor: particle.color,
                  width: particle.size,
                  height: particle.size,
                  opacity: particle.life,
                }
              ]}
            />
          ))}

          {scorePopups.map((popup: any) => (
            <Animated.Text
              key={popup.id}
              style={[
                styles.scorePopup,
                {
                  left: popup.x,
                  top: popup.y,
                }
              ]}
            >
              +{popup.points}
              {popup.combo && <Text style={styles.comboPopupText}> x{popup.combo}</Text>}
            </Animated.Text>
          ))}
        </View>
      </ImageBackground>
    </Animated.View>
  );
};

export default GameView;
