import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';

const LevelComplete = ({ ctx }: { ctx: any }) => {
  const { showLevelComplete, setShowLevelComplete, stars, finalTime, accuracy, nextLevel, backToLevelMenu } = ctx;

  return (
    <Modal visible={showLevelComplete} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.completeContent}>
          <Text style={styles.completeTitle}>Level Complete!</Text>
          <View style={styles.completeStars}>
            {Array.from({ length: stars }).map((_, i) => (
              <Text key={i} style={styles.completeStar}>⭐</Text>
            ))}
          </View>
          <View style={styles.completeStats}>
            <View style={styles.completeStat}>
              <Text style={styles.completeStatValue}>{finalTime}s</Text>
              <Text style={styles.completeStatLabel}>Time</Text>
            </View>
            <View style={styles.completeStat}>
              <Text style={styles.completeStatValue}>{accuracy}%</Text>
              <Text style={styles.completeStatLabel}>Accuracy</Text>
            </View>
          </View>
          <View style={styles.completeButtons}>
            <TouchableOpacity style={styles.completeButton} onPress={nextLevel}>
              <Text style={styles.completeButtonText}>Next</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.completeButton, styles.secondaryButton]} onPress={backToLevelMenu}>
              <Text style={styles.completeButtonText}>Menu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default LevelComplete;
