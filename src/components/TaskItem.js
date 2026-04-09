import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { useTheme } from '../context/ThemeContext';
import { getCategoryById, formatDateRelative, isOverdue } from '../utils/helpers';
import { Spacing, FontSize, BorderRadius } from '../utils/theme';

const TaskItem = ({ task, onPress, onToggle, onDelete }) => {
  const { colors } = useTheme();
  const category = getCategoryById(task.category);
  const overdue = !task.completed && isOverdue(task.dueDate);
  const relativeDate = formatDateRelative(task.dueDate);

  const renderRightActions = (progress, dragX) => {
    const translateX = dragX.interpolate({
      inputRange: [-100, 0],
      outputRange: [0, 100],
      extrapolate: 'clamp',
    });

    return (
      <Animated.View
        style={[
          styles.deleteAction,
          { transform: [{ translateX }] },
        ]}
      >
        <TouchableOpacity
          style={[styles.deleteButton, { backgroundColor: colors.danger }]}
          onPress={() => onDelete(task.id)}
        >
          <Text style={styles.deleteText}>🗑️ Delete</Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      overshootRight={false}
      friction={2}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => onPress(task)}
        style={[
          styles.container,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            shadowColor: colors.cardShadow,
          },
        ]}
      >
        {/* Left accent bar */}
        <View
          style={[
            styles.accentBar,
            { backgroundColor: task.completed ? colors.success : category.color },
          ]}
        />

        {/* Checkbox */}
        <TouchableOpacity
          onPress={() => onToggle(task.id)}
          style={[
            styles.checkbox,
            {
              borderColor: task.completed ? colors.success : colors.border,
              backgroundColor: task.completed ? colors.success : 'transparent',
            },
          ]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>

        {/* Content */}
        <View style={styles.content}>
          <Text
            style={[
              styles.title,
              { color: colors.text },
              task.completed && {
                textDecorationLine: 'line-through',
                color: colors.textTertiary,
              },
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>

          <View style={styles.metaRow}>
            {/* Category badge */}
            <View
              style={[
                styles.categoryBadge,
                { backgroundColor: category.color + '18' },
              ]}
            >
              <Text style={[styles.categoryText, { color: category.color }]}>
                {category.icon} {category.label}
              </Text>
            </View>

            {/* Due date */}
            {task.dueDate && (
              <Text
                style={[
                  styles.dueDate,
                  { color: overdue ? colors.danger : colors.textTertiary },
                ]}
              >
                {overdue ? '⚠ ' : '📅 '}
                {relativeDate}
              </Text>
            )}
          </View>
        </View>

        {/* Arrow */}
        <Text style={[styles.arrow, { color: colors.textTertiary }]}>›</Text>
      </TouchableOpacity>
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    marginVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  accentBar: {
    width: 4,
    alignSelf: 'stretch',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.md,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  title: {
    fontSize: FontSize.md,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  categoryText: {
    fontSize: FontSize.xs,
    fontWeight: '600',
  },
  dueDate: {
    fontSize: FontSize.xs,
    fontWeight: '500',
  },
  arrow: {
    fontSize: 22,
    fontWeight: '300',
    paddingRight: Spacing.md,
  },
  deleteAction: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginVertical: Spacing.xs + 2,
    marginRight: Spacing.lg,
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 90,
    height: '100%',
    borderRadius: BorderRadius.md,
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
});

export default React.memo(TaskItem);
