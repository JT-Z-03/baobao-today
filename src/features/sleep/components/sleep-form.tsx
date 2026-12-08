import { useDraftField } from '@/features/records/hooks/use-record-draft';
import { useRef, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { AppButton } from '@/components/ui/app-button';
import { AppIllustration } from '@/components/ui/app-illustration';
import { AppTextInput } from '@/components/ui/app-text-input';
import { FormField } from '@/components/ui/form-field';
import { FormScreen } from '@/components/ui/form-screen';
import { RecordDateTimeField, RecordDateHint } from '@/components/ui/record-date-time-field';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { SleepValidationError } from '@/domain/sleep/sleep-validation';
import { formatSleepClock, formatSleepDuration } from '@/features/sleep/sleep-format';
import { toSafeUiMessage } from '@/features/system/safe-ui-message';
import { useTheme } from '@/hooks/use-theme';

export type SleepFormValue = { startMs: number; endMs: number | null; note: string | null };
type Mode = 'new' | 'active' | 'completed';
type ErrorField = 'start' | 'end' | 'note';

type Props = {
  mode: Mode;
  initialValue: SleepFormValue;
  nowMs: number;
  headerSubtitle?: string;
  onSave(value: SleepFormValue, draftRequestId?: string): Promise<void>;
  onFinish?: (endMs: number, changes?: Pick<SleepFormValue, 'startMs' | 'note'>) => Promise<void>;
  onDelete?: () => void;
};

export function createSleepActionLock() {
  let active = false;
  return async (task: () => Promise<void>) => {
    if (active) return;
    active = true;
    try { await task(); } finally { active = false; }
  };
}

export function SleepForm({ mode, initialValue, nowMs, headerSubtitle, onSave, onFinish, onDelete }: Props) {
  const theme = useTheme();
  const { width, fontScale } = useWindowDimensions();
  const stackedPanel = width < 360 || fontScale > 1.3;
  const lock = useRef(createSleepActionLock());
  const [startMs, setStartMs] = useDraftField('startMs', initialValue.startMs);
  const [endMs, setEndMs] = useDraftField('endMs', initialValue.endMs);
  const [note, setNote] = useDraftField('note', initialValue.note ?? '');
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrorField, string>>>({});
  const choosingWakeTime = mode === 'active' && endMs !== null;
  const [finishCapturedAtMs, setFinishCapturedAtMs] = useState<number | null>(null);
  const [shortcutField, setShortcutField] = useState<'start' | 'end'>('start');

  const clearFieldError = (field: ErrorField) => setFieldErrors((current) => {
    const { [field]: _removed, ...remaining } = current;
    return remaining;
  });
  const runAction = (task: () => Promise<void>) => lock.current(async () => {
    setSaving(true);
    setErrorMessage(null);
    setFieldErrors({});
    try { await task(); }
    catch (error) {
      if (error instanceof SleepValidationError) {
        const field = error.message.startsWith('开始时间') ? 'start'
          : error.message.startsWith('结束时间') ? 'end'
            : error.message.startsWith('备注') ? 'note' : null;
        if (field && (field !== 'end' || endMs !== null)) setFieldErrors({ [field]: error.message });
        else setErrorMessage(toSafeUiMessage(error, '保存失败，请检查时间后重试。'));
      } else setErrorMessage(toSafeUiMessage(error, '保存失败，请检查时间后重试。'));
    }
    finally { setSaving(false); }
  });
  const renderTimeField = (field: 'start' | 'end', value: number, label: string) => (
    <RecordDateTimeField
      label={label}
      shortcuts={shortcutField === field}
      onActivate={() => setShortcutField(field)}
      valueMs={value}
      error={fieldErrors[field]}
      maximumDate={new Date(Math.max(nowMs, finishCapturedAtMs ?? nowMs))}
      dateAccessibilityLabel={field === 'start' ? '修改开始日期' : '修改结束日期'}
      timeAccessibilityLabel={field === 'start' ? '修改开始时间' : '修改结束时间'}
      onChange={(next) => {
        if (field === 'start') setStartMs(next);
        else setEndMs(next);
        clearFieldError(field);
      }}
    />
  );

  const footer = (
    <>
        <RecordDateHint valueMs={choosingWakeTime ? endMs : startMs} />
        {errorMessage && <ThemedText accessibilityLiveRegion="polite" themeColor="danger" selectable>{errorMessage}</ThemedText>}
        {mode === 'active' && onFinish && !choosingWakeTime && (
          <AppButton
            accessibilityLabel="宝宝醒了"
            loading={saving}
            label="醒了"
            onPress={() => void runAction(() => onFinish(Date.now(), { startMs, note: note || null }))}
          />
        )}

        {choosingWakeTime && onFinish && (
          <>
            <AppButton
              accessibilityLabel="确认结束睡眠"
              label="确认结束睡眠"
              loading={saving}
              onPress={() => void runAction(() => onFinish(endMs, { startMs, note: note || null }))}
            />
            <AppButton
              accessibilityLabel="取消结束睡眠"
              disabled={saving}
              label="取消"
              onPress={() => {
                setFinishCapturedAtMs(null);
                setEndMs(null);
                clearFieldError('end');
                setErrorMessage(null);
              }}
              variant="secondary"
            />
          </>
        )}

        {!choosingWakeTime && (
          <AppButton
            accessibilityLabel={mode === 'new' ? '开始睡眠' : '保存睡眠修改'}
            label={mode === 'new' ? '开始睡眠' : '保存修改'}
            loading={saving}
            onPress={() => void runAction(() => onSave({ startMs, endMs, note: note || null }))}
            variant={mode === 'active' ? 'secondary' : 'primary'}
          />
        )}

        {onDelete && (
          <AppButton
            accessibilityLabel="删除睡眠记录"
            disabled={saving}
            label="删除记录"
            onPress={onDelete}
            variant="destructive-ghost"
          />
        )}
    </>
  );

  return (
    <FormScreen title="睡眠记录" subtitle={headerSubtitle} icon="sleep" footer={footer}>
      {mode === 'active' && (
        <View style={[styles.activePanel, { backgroundColor: theme.primaryContainer }, stackedPanel && styles.stackedPanel]}>
          <View style={styles.sleepSummary}>
            <ThemedText themeColor="textSecondary">宝宝正在睡觉</ThemedText>
            <ThemedText style={styles.elapsed} selectable>已睡 {formatSleepDuration(nowMs - startMs)}</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.clockText}>{formatSleepClock(startMs)} 开始</ThemedText>
          </View>
          <View style={styles.illustration}>
            <AppIllustration name="babySleeping" width={112} height={80} />
          </View>
        </View>
      )}

      {renderTimeField('start', startMs, '入睡时间')}
      {mode === 'active' && onFinish && !choosingWakeTime && (
        <AppButton
          label="选择醒来时间"
          variant="ghost"
          disabled={saving}
          onPress={() => {
            const capturedAtMs = Date.now();
            setEndMs(capturedAtMs);
            setFinishCapturedAtMs(capturedAtMs);
            clearFieldError('end');
            setShortcutField('end');
          }}
        />
      )}
      {(mode === 'completed' || choosingWakeTime) && endMs !== null && (
        <>
          {renderTimeField('end', endMs, '醒来时间')}
          <ThemedText themeColor="textSecondary" selectable>本次睡眠 {formatSleepDuration(endMs - startMs)}</ThemedText>
        </>
      )}

      <FormField label="备注" optional error={fieldErrors.note}>
        <AppTextInput
          accessibilityLabel="睡眠备注"
          error={fieldErrors.note}
          maxCodePointLength={200}
          multiline
          onChangeText={(value) => { setNote(value); clearFieldError('note'); }}
          placeholder="选填"
          value={note}
        />
      </FormField>
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  activePanel: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, padding: Spacing.xl, borderRadius: Radius.hero },
  stackedPanel: { flexDirection: 'column', alignItems: 'stretch' },
  sleepSummary: { flex: 1, minWidth: 0, gap: Spacing.md },
  illustration: { alignSelf: 'flex-end' },
  elapsed: { ...Typography.keyNumber },
  clockText: { fontVariant: ['tabular-nums'] },
});
