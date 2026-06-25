import { useState } from 'react';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function useFormState<T extends Record<string, string>>(initialState: T) {
  const [formData, setFormData] = useState<T>(initialState);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof T]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    return /^[\d\s+\-()]{10,15}$/.test(phone);
  };

  const validate = (requiredFields: (keyof T)[]): boolean => {
    const newErrors: Partial<Record<keyof T, string>> = {};
    
    requiredFields.forEach(field => {
      const value = formData[field];
      if (!value || !value.trim()) {
        newErrors[field] = 'This field is required';
      }
    });

    if (formData.email && !validateEmail(formData.email as string)) {
      newErrors['email' as keyof T] = 'Please enter a valid email address';
    }

    if (formData.phone && !validatePhone(formData.phone as string)) {
      newErrors['phone' as keyof T] = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (requiredFields: (keyof T)[], onSuccess?: () => void) => {
    if (!validate(requiredFields)) return;

    setStatus('submitting');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setStatus('success');
    onSuccess?.();
    
    setTimeout(() => {
      setFormData(initialState);
      setTimeout(() => setStatus('idle'), 3000);
    }, 100);
  };

  const reset = () => {
    setFormData(initialState);
    setStatus('idle');
    setErrors({});
  };

  return {
    formData,
    status,
    errors,
    handleChange,
    handleSubmit,
    reset,
    setStatus,
  };
}
