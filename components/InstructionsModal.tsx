import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';
import { powerUpTypes } from '../data/gameData';

const InstructionsModal = ({ ctx }: { ctx: any }) => {
  const { showInstructions, setShowInstructions, currentLevelIndex, levels, availablePowerUps, powerUpCharges, startChallenge } = ctx;

  const level = levels[currentLevelIndex];

  return (
    <Modal visible={showInstructions} animationType="fade" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.instructionsContent}>
          <Text style={styles.instructionTitle}>{level.name}</Text>
          <Text style={styles.instructionText}>{level.description}</Text>

          {availablePowerUps.length > 0 && (
            <View style={styles.powerUpPreview}>
              <Text style={styles.powerUpPreviewTitle}>Available Power-ups:</Text>
              <View style={styles.powerUpPreviewList}>
                {availablePowerUps.map((p: string) => {
                  const key = p as keyof typeof powerUpTypes;
                  return (
                    <View key={p} style={styles.powerUpPreviewItem}>
                      <Text style={styles.powerUpPreviewIcon}>{powerUpTypes[key].icon}</Text>
                      <Text style={styles.powerUpPreviewText}>{powerUpTypes[key].name}</Text>
                      <Text style={styles.powerUpPreviewCharges}>{powerUpCharges[p] || 0}x</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          )}

          <TouchableOpacity
            style={styles.startButton}
            onPress={() => {
              setShowInstructions(false);
              startChallenge();
            }}
          >
            <Text style={styles.startButtonText}>Start Challenge</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default InstructionsModal;
