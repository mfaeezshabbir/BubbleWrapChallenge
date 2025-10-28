import React from 'react';
import { Alert, Modal, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import styles from '../assets/styles';
import { powerUpTypes } from '../data/gameData';

const PowerUpShop = ({ ctx }: { ctx: any }) => {
  const { showPowerUpShop, setShowPowerUpShop, playerProgress } = ctx;

  return (
    <Modal visible={showPowerUpShop} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.shopContent}>
          <Text style={styles.shopTitle}>⚡ Power-up Shop</Text>
          <Text style={styles.shopCoins}>💰 Coins: {playerProgress.totalCoins}</Text>
          <ScrollView contentContainerStyle={styles.shopList}>
            {Object.entries(powerUpTypes).map(([key, powerUp]) => (
              <View key={key} style={styles.powerUpCard}>
                <Text style={styles.powerUpIcon}>{powerUp.icon}</Text>
                <View style={styles.powerUpInfo}>
                  <Text style={styles.powerUpName}>{powerUp.name}</Text>
                  <Text style={styles.powerUpDescription}>
                    {powerUp.duration > 0 ? `Lasts ${powerUp.duration/1000}s` : 'One-time use'}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.buyButton}
                  onPress={() => {
                    Alert.alert('Purchase', `Buy ${powerUp.name} for 50 coins?`);
                  }}
                >
                  <Text style={styles.buyButtonText}>50 💰</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setShowPowerUpShop(false)}
          >
            <Text style={styles.closeButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default PowerUpShop;
