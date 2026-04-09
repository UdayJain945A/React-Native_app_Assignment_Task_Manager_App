import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, Spacing, FontSize, BorderRadius } from '../utils/theme';

const STATUS_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
];

const FilterBar = ({
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
}) => {
  const { colors } = useTheme();

  const renderChip = (item, isActive, onPress) => (
    <TouchableOpacity
      key={item.id}
      onPress={() => onPress(item.id)}
      style={[
        styles.chip,
        {
          backgroundColor: isActive ? colors.primary : colors.surfaceAlt,
          borderColor: isActive ? colors.primary : colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.chipText,
          { color: isActive ? '#FFFFFF' : colors.textSecondary },
        ]}
      >
        {item.icon ? `${item.icon} ` : ''}
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.wrapper}>
      {/* Status filter row */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {STATUS_FILTERS.map((filter) =>
          renderChip(filter, statusFilter === filter.id, onStatusChange)
        )}
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        {[{ id: 'all', label: 'All', icon: '🏷️' }, ...CATEGORIES].map((cat) =>
          renderChip(
            cat,
            categoryFilter === cat.id,
            onCategoryChange
          )
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.md,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    alignItems: 'center',
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 20,
    marginHorizontal: Spacing.xs,
  },
});

export default React.memo(FilterBar);
