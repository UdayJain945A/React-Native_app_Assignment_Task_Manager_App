import React, { useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import { getCategoryById, formatDate, formatDateRelative, isOverdue } from '../utils/helpers';
import CustomButton from '../components/CustomButton';
import { Spacing, FontSize, BorderRadius } from '../utils/theme';

const TaskDetailScreen = ({ route, navigation }) => {
  const { taskId } = route.params;
  const { getTaskById, toggleTaskStatus, deleteTask } = useTasks();
  const { colors } = useTheme();

  const task = getTaskById(taskId);

  const handleDelete = useCallback(() => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteTask(taskId);
            navigation.goBack();
          },
        },
      ]
    );
  }, [deleteTask, taskId, navigation]);

  if (!task) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.notFound}>
          <Text style={{ fontSize: 48 }}>🔍</Text>
          <Text style={[styles.notFoundText, { color: colors.textSecondary }]}>
            Task not found
          </Text>
        </View>
      </View>
    );
  }

  const category = getCategoryById(task.category);
  const overdue = !task.completed && isOverdue(task.dueDate);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Status banner */}
        <View
          style={[
            styles.statusBanner,
            {
              backgroundColor: task.completed
                ? colors.success + '15'
                : overdue
                ? colors.danger + '15'
                : colors.primary + '15',
            },
          ]}
        >
          <Text style={styles.statusEmoji}>
            {task.completed ? '✅' : overdue ? '⚠️' : '⏳'}
          </Text>
          <View>
            <Text
              style={[
                styles.statusText,
                {
                  color: task.completed
                    ? colors.success
                    : overdue
                    ? colors.danger
                    : colors.primary,
                },
              ]}
            >
              {task.completed ? 'Completed' : overdue ? 'Overdue' : 'Pending'}
            </Text>
            {task.dueDate && (
              <Text
                style={[
                  styles.statusSubtext,
                  { color: colors.textSecondary },
                ]}
              >
                {formatDateRelative(task.dueDate)}
              </Text>
            )}
          </View>
        </View>

        {/* Title */}
        <Text
          style={[
            styles.title,
            { color: colors.text },
            task.completed && { textDecorationLine: 'line-through', opacity: 0.6 },
          ]}
        >
          {task.title}
        </Text>

        {/* Meta cards */}
        <View style={styles.metaGrid}>
          {/* Category */}
          <View
            style={[
              styles.metaCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.metaIcon}>{category.icon}</Text>
            <Text style={[styles.metaLabel, { color: colors.textTertiary }]}>
              Category
            </Text>
            <Text style={[styles.metaValue, { color: category.color }]}>
              {category.label}
            </Text>
          </View>

          {/* Due Date */}
          <View
            style={[
              styles.metaCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.metaIcon}>📅</Text>
            <Text style={[styles.metaLabel, { color: colors.textTertiary }]}>
              Due Date
            </Text>
            <Text
              style={[
                styles.metaValue,
                { color: overdue ? colors.danger : colors.text },
              ]}
            >
              {formatDate(task.dueDate)}
            </Text>
          </View>

          {/* Source */}
          <View
            style={[
              styles.metaCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.metaIcon}>
              {task.source === 'api' ? '🌐' : '👤'}
            </Text>
            <Text style={[styles.metaLabel, { color: colors.textTertiary }]}>
              Source
            </Text>
            <Text style={[styles.metaValue, { color: colors.text }]}>
              {task.source === 'api' ? 'API' : 'User'}
            </Text>
          </View>

          {/* Created */}
          <View
            style={[
              styles.metaCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Text style={styles.metaIcon}>🕐</Text>
            <Text style={[styles.metaLabel, { color: colors.textTertiary }]}>
              Created
            </Text>
            <Text style={[styles.metaValue, { color: colors.text }]}>
              {formatDate(task.createdAt)}
            </Text>
          </View>
        </View>

        {/* Description */}
        <View
          style={[
            styles.descriptionCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Description
          </Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {task.description || 'No description provided.'}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            onPress={() => toggleTaskStatus(taskId)}
            style={[
              styles.toggleButton,
              {
                backgroundColor: task.completed
                  ? colors.warning + '15'
                  : colors.success + '15',
                borderColor: task.completed ? colors.warning : colors.success,
              },
            ]}
          >
            <Text
              style={[
                styles.toggleText,
                { color: task.completed ? colors.warning : colors.success },
              ]}
            >
              {task.completed ? '↩ Mark as Pending' : '✓ Mark as Completed'}
            </Text>
          </TouchableOpacity>

          <View style={styles.buttonRow}>
            <CustomButton
              title="✏️ Edit"
              variant="secondary"
              onPress={() =>
                navigation.navigate('AddEditTask', { taskId: task.id })
              }
              style={styles.flexButton}
            />
            <CustomButton
              title="🗑️ Delete"
              variant="danger"
              onPress={handleDelete}
              style={styles.flexButton}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    marginTop: Spacing.md,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statusEmoji: {
    fontSize: 28,
  },
  statusText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
  },
  statusSubtext: {
    fontSize: FontSize.sm,
    marginTop: 2,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: Spacing.xl,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  metaCard: {
    width: '48%',
    flexGrow: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaIcon: {
    fontSize: 22,
  },
  metaLabel: {
    fontSize: FontSize.xs,
    fontWeight: '500',
  },
  metaValue: {
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  descriptionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: FontSize.md,
    lineHeight: 24,
  },
  actions: {
    gap: Spacing.md,
  },
  toggleButton: {
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  toggleText: {
    fontSize: FontSize.md,
    fontWeight: '700',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  flexButton: {
    flex: 1,
  },
});

export default TaskDetailScreen;
