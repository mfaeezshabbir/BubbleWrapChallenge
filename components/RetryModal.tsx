import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';

const RetryModal = ({ ctx }: { ctx: any }) => {
  const { showRetryModal, setShowRetryModal, retryLevel, backToLevelMenu } = ctx;

  return (
    <Modal visible={showRetryModal} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.retryContent}>
          <Text style={styles.retryTitle}>Try Again?</Text>
          <Text style={styles.retryText}>You can retry the level or go back to the menu.</Text>
          <View style={styles.retryButtons}>
            <TouchableOpacity style={styles.retryButton} onPress={retryLevel}>
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.retryButton, styles.secondaryButton]} onPress={backToLevelMenu}>
              <Text style={styles.retryButtonText}>Menu</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RetryModal;
