import React from 'react';
import { Pressable, Text, ActivityIndicator } from 'react-native';
import { styles } from './Button.styles';

/**
 * Button Component Props
 */
export interface ButtonProps {
  /** Button label text */
  title: string;
  /** Press handler */
  onPress: () => void;
  /** Disable button interaction */
  disabled?: boolean;
  /** Show loading spinner */
  loading?: boolean;
  /** Button style variant */
  variant?: 'primary' | 'secondary';
  /** Custom test ID for testing */
  testID?: string;
}

/**
 * Reusable Button Component
 * 
 * A customizable button with support for:
 * - Primary and secondary variants
 * - Loading state with spinner
 * - Disabled state
 * 
 * TODO: Add more variants:
 * - Icon button for recording
 * - Danger variant for destructive actions
 * - Size variants (small, medium, large)
 */
const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  testID,
}) => {
  const isDisabled = disabled || loading;

  const buttonStyles = [
    styles.button,
    variant === 'secondary' && styles.buttonSecondary,
    isDisabled && styles.buttonDisabled,
  ];

  const textStyles = [
    styles.buttonText,
    variant === 'secondary' && styles.buttonSecondaryText,
    isDisabled && styles.buttonTextDisabled,
  ];

  return (
    <Pressable
      style={({ pressed }) => [
        ...buttonStyles,
        pressed && !isDisabled && styles.buttonPressed,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      testID={testID}
    >
      {loading ? (
        <ActivityIndicator color="#ffffff" size="small" />
      ) : (
        <Text style={textStyles}>{title}</Text>
      )}
    </Pressable>
  );
};

export default Button;
