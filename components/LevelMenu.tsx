import React from 'react';
import { ImageBackground, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';
import { levels } from '../data/gameData';

const LevelMenu = ({ ctx }: { ctx: any }) => {
  const { showLevelMenu, playerProgress, selectLevel, setShowAchievements, setShowPowerUpShop } = ctx;

  return (
    <Modal visible={showLevelMenu} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <ImageBackground 
          source={{ uri: 'https://picsum.photos/seed/bubblewrap/800/600' }}
          style={styles.backgroundImage}
          blurRadius={5}
        >
          <View style={styles.levelMenuContent}>
            <Text style={styles.menuTitle}>🎮 Bubble Wrap Challenge</Text>
            <Text style={styles.menuSubtitle}>Pop your way through exciting challenges!</Text>

            <View style={styles.playerStats}>
              <View style={styles.playerStat}>
                <Text style={styles.playerStatValue}>{playerProgress.totalStars}</Text>
                <Text style={styles.playerStatLabel}>⭐ Stars</Text>
              </View>
              <View style={styles.playerStat}>
                <Text style={styles.playerStatValue}>{playerProgress.totalScore}</Text>
                <Text style={styles.playerStatLabel}>🏆 Score</Text>
              </View>
              <View style={styles.playerStat}>
                <Text style={styles.playerStatValue}>{playerProgress.totalCoins}</Text>
                <Text style={styles.playerStatLabel}>💰 Coins</Text>
              </View>
            </View>

            <View style={styles.menuButtons}>
              <TouchableOpacity
                style={styles.menuButton}
                onPress={() => setShowAchievements(true)}
              >
                <Text style={styles.menuButtonText}>🏆 Achievements</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.menuButton}
                onPress={() => setShowPowerUpShop(true)}
              >
                <Text style={styles.menuButtonText}>⚡ Power-ups</Text>
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.levelsGrid}>
              {levels.map((level, index) => {
                const isUnlocked = index === 0 || playerProgress.levelScores[index - 1] > 0;
                const score = playerProgress.levelScores[index] || 0;
                return (
                  <TouchableOpacity
                    key={level.id}
                    style={[
                      styles.levelCard,
                      !isUnlocked && styles.lockedCard,
                      score > 0 && styles.completedCard
                    ]}
                    onPress={() => isUnlocked && selectLevel(index)}
                    disabled={!isUnlocked}
                  >
                    <Text style={styles.levelNumber}>{level.id}</Text>
                    <Text style={styles.levelName}>{level.name}</Text>
                    <Text style={styles.levelDifficulty}>Difficulty: {'⭐'.repeat(level.difficulty)}</Text>
                    <View style={styles.levelStars}>
                      {[0, 1, 2].map(i => (
                        <Text key={i} style={styles.star}>
                          {score >= level.stars[i] ? '⭐' : '☆'}
                        </Text>
                      ))}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </ImageBackground>
      </View>
    </Modal>
  );
};

export default LevelMenu;
