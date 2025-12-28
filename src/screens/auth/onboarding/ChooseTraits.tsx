import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../../types';
import Screen from '../../../components/layout/Screen';
import Button from '../../../components/ui/Button';
import { colors, theme } from '../../../theme';

type ChooseTraitsNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'ChooseTraits'>;

const traits = [
  { id: 'kindness', name: 'Kindness', icon: '❤️' },
  { id: 'honesty', name: 'Honesty', icon: '💎' },
  { id: 'courage', name: 'Courage', icon: '🦁' },
  { id: 'patience', name: 'Patience', icon: '🕊️' },
  { id: 'gratitude', name: 'Gratitude', icon: '🙏' },
  { id: 'discipline', name: 'Discipline', icon: '⚡' },
];

export default function ChooseTraits() {
  const navigation = useNavigation<ChooseTraitsNavigationProp>();
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);

  const toggleTrait = (traitId: string) => {
    if (selectedTraits.includes(traitId)) {
      setSelectedTraits(selectedTraits.filter(id => id !== traitId));
    } else {
      if (selectedTraits.length < 3) {
        setSelectedTraits([...selectedTraits, traitId]);
      }
    }
  };

  const handleContinue = () => {
    navigation.navigate('SetMiniGoal');
  };

  return (
    <Screen scrollable style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Focus</Text>
        <Text style={styles.subtitle}>
          Select up to 3 character traits you want to develop
        </Text>
      </View>

      <View style={styles.traitsContainer}>
        {traits.map((trait) => {
          const isSelected = selectedTraits.includes(trait.id);
          return (
            <TouchableOpacity
              key={trait.id}
              style={[styles.traitCard, isSelected && styles.traitCardSelected]}
              onPress={() => toggleTrait(trait.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.traitIcon}>{trait.icon}</Text>
              <Text style={[styles.traitName, isSelected && styles.traitNameSelected]}>
                {trait.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Text style={styles.selectedCount}>
          {selectedTraits.length}/3 selected
        </Text>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={selectedTraits.length === 0}
          fullWidth
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: theme.spacing.xl,
  },
  header: {
    marginBottom: theme.spacing.xl,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: colors.text.secondary,
  },
  traitsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  traitCard: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border.light,
    ...theme.shadows.sm,
  },
  traitCardSelected: {
    borderColor: colors.primary.main,
    backgroundColor: colors.primary.light + '20',
  },
  traitIcon: {
    fontSize: 40,
    marginBottom: theme.spacing.sm,
  },
  traitName: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium,
    color: colors.text.primary,
  },
  traitNameSelected: {
    color: colors.primary.main,
    fontWeight: theme.typography.fontWeight.bold,
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: theme.spacing.lg,
  },
  selectedCount: {
    fontSize: theme.typography.fontSize.sm,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
});
