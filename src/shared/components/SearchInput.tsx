import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { colors } from '@/app/theme/colors';
import { radius, spacing } from '@/app/theme/metrics';

type Props = TextInputProps & {
  onClear?: () => void;
};

export const SearchInput: React.FC<Props> = ({
  onClear,
  style,
  ...rest
}: Props) => {
  return (
    <View style={[styles.container, style]}>
      <TextInput
        placeholderTextColor={colors.textSecondary}
        selectionColor={colors.primary}
        style={styles.input}
        {...rest}
      />
      {!!rest.value && onClear && (
        <Pressable onPress={onClear}>
          <Text style={styles.clear}>Clear</Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 16,
  },
  clear: {
    color: colors.primary,
    fontWeight: '700',
  },
});
