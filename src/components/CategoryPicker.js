import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, Spacing, FontSize, BorderRadius } from '../utils/theme';

const CategoryPicker = ({ selected, onSelect }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {CATEGORIES.map((cat) => {
        const isActive = selected === cat.id;
        return (
          <TouchableOpacity
            key={cat.id}
            onPress={() => onSelect(cat.id)}
            style={[
              styles.item,
              {
                backgroundColor: isActive
                  ? cat.color + '20'
                  : colors.surfaceAlt,
                borderColor: isActive ? cat.color : colors.border,
              },
            ]}
          >
            <Text style={styles.icon}>{cat.icon}</Text>
            <Text
              style={[
                styles.label,
                { color: isActive ? cat.color : colors.textSecondary },
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    gap: Spacing.xs,
  },
  icon: {
    fontSize: 16,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
});

export default React.memo(CategoryPicker);
