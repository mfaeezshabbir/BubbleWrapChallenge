import React from 'react';
import { Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';
import { achievements } from '../data/gameData';

const AchievementsModal = ({ ctx }: { ctx: any }) => {
  const { showAchievements, setShowAchievements, playerProgress } = ctx;

  return (
    <Modal visible={showAchievements} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.achievementsContent}>
          <Text style={styles.achievementsTitle}>🏆 Achievements</Text>
          <ScrollView contentContainerStyle={styles.achievementsList}>
            {achievements.map(achievement => {
              const isUnlocked = playerProgress.unlockedAchievements.includes(achievement.id);
              return (
                <View key={achievement.id} style={[
                  styles.achievementCard,
                  isUnlocked && styles.achievementUnlocked
                ]}>
                  <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                  <View style={styles.achievementInfo}>
                    <Text style={styles.achievementName}>{achievement.name}</Text>
                    <Text style={styles.achievementDescription}>{achievement.description}</Text>
                  </View>
                  <Text style={styles.achievementStatus}>
                    {isUnlocked ? '✅' : '🔒'}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowAchievements(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AchievementsModal;
