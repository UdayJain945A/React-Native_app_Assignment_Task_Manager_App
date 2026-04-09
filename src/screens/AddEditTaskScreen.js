import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTasks } from '../context/TaskContext';
import { useTheme } from '../context/ThemeContext';
import CategoryPicker from '../components/CategoryPicker';
import CustomButton from '../components/CustomButton';
import { formatDate } from '../utils/helpers';
import { Spacing, FontSize, BorderRadius } from '../utils/theme';

const AddEditTaskScreen = ({ route, navigation }) => {
  const { taskId } = route.params || {};
  const isEditing = !!taskId;
  const { addTask, editTask, getTaskById } = useTasks();
  const { colors } = useTheme();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('work');
  const [dueDate, setDueDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Pre-fill form if editing
  useEffect(() => {
    if (isEditing) {
      const task = getTaskById(taskId);
      if (task) {
        setTitle(task.title);
        setDescription(task.description || '');
        setCategory(task.category || 'work');
        setDueDate(task.dueDate ? new Date(task.dueDate) : new Date());
      }
    }
  }, [isEditing, taskId, getTaskById]);

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const validateAndSave = async () => {
    if (!title.trim()) {
      Alert.alert('Validation Error', 'Please enter a task title.');
      return;
    }

    setIsSaving(true);
    try {
      const taskData = {
        title: title.trim(),
        description: description.trim(),
        category,
        dueDate: dueDate.toISOString(),
      };

      if (isEditing) {
        await editTask(taskId, taskData);
      } else {
        await addTask(taskData);
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to save task. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Title Input */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: colors.text }]}>
            Title <Text style={{ color: colors.danger }}>*</Text>
          </Text>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            placeholder="What needs to be done?"
            placeholderTextColor={colors.textTertiary}
            value={title}
            onChangeText={setTitle}
            maxLength={100}
            autoFocus={!isEditing}
          />
          <Text style={[styles.charCount, { color: colors.textTertiary }]}>
            {title.length}/100
          </Text>
        </View>

        {/* Description Input */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: colors.text }]}>
            Description
          </Text>
          <TextInput
            style={[
              styles.input,
              styles.textArea,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            placeholder="Add some details..."
            placeholderTextColor={colors.textTertiary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            maxLength={500}
          />
          <Text style={[styles.charCount, { color: colors.textTertiary }]}>
            {description.length}/500
          </Text>
        </View>

        {/* Category Picker */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Category</Text>
          <CategoryPicker selected={category} onSelect={setCategory} />
        </View>

        {/* Due Date Picker */}
        <View style={styles.fieldGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Due Date</Text>
          <TouchableOpacity
            onPress={() => setShowDatePicker(true)}
            style={[
              styles.dateButton,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={styles.dateEmoji}>📅</Text>
            <Text style={[styles.dateText, { color: colors.text }]}>
              {formatDate(dueDate.toISOString())}
            </Text>
            <Text style={[styles.dateChange, { color: colors.primary }]}>
              Change
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={dueDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}
        </View>

        {/* Submit Button */}
        <View style={styles.submitArea}>
          <CustomButton
            title={isEditing ? 'Save Changes' : 'Create Task'}
            onPress={validateAndSave}
            loading={isSaving}
            disabled={!title.trim()}
            size="lg"
            style={styles.submitButton}
          />
          <CustomButton
            title="Cancel"
            variant="ghost"
            onPress={() => navigation.goBack()}
            size="lg"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  fieldGroup: {
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: FontSize.md,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
  },
  textArea: {
    minHeight: 100,
    paddingTop: Spacing.md,
  },
  charCount: {
    fontSize: FontSize.xs,
    textAlign: 'right',
    marginTop: Spacing.xs,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md + 2,
    gap: Spacing.sm,
  },
  dateEmoji: {
    fontSize: 18,
  },
  dateText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    flex: 1,
  },
  dateChange: {
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  submitArea: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  submitButton: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
});

export default AddEditTaskScreen;
