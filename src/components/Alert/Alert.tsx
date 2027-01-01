'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef, useState } from 'react'

import { Surface } from '@/primitives/surface'
import { cn } from '@/utils/cn'

/* 테두리는 옅게 — 바탕과 아이콘이 이미 심각도를 말한다. 진한 테두리는 입력 오류처럼 보인다. */
const alertVariants = cva(
  '[&_[data-slot=surface-body]]:flex [&_[data-slot=surface-body]]:gap-3 [&_[data-slot=surface-body]]:px-4 [&_[data-slot=surface-body]]:py-3',
  {
    variants: {
      severity: {
        info: 'border-info-border/40',
        success: 'border-success-border/40',
        warning: 'border-warning-border/40',
        danger: 'border-error-border/40',
        neutral: '',
      },
    },
    defaultVariants: { severity: 'info' },
  },
)

export type AlertSeverity = NonNullable<VariantProps<typeof alertVariants>['severity']>

/* ── severity 아이콘 ─────────────────────────────────────────────────── */

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn('size-4 shrink-0', className)}>
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7.5v3M8 5.25v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function SuccessIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn('size-4 shrink-0', className)}>
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5 8.5l2 2 4-4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WarningIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn('size-4 shrink-0', className)}>
      <path
        d="M7.13 2.33a1 1 0 0 1 1.74 0l5.5 9.5A1 1 0 0 1 13.5 13.5h-11a1 1 0 0 1-.87-1.67l5.5-9.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 6.5v3M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function DangerIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn('size-4 shrink-0', className)}>
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M5.5 5.5l5 5M10.5 5.5l-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function NeutralIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={cn('size-4 shrink-0', className)}>
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 7.5v3M8 5.25v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-3.5"
      aria-hidden
    >
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  )
}

/** 심각도 색은 아이콘만 진다 — 글까지 물들이면 긴 안내가 읽히지 않고, 무엇이 제목인지도 묻힌다. */
const SeverityIconColor: Record<AlertSeverity, string> = {
  info: 'text-info-text',
  success: 'text-success-text',
  warning: 'text-warning-text',
  danger: 'text-error-text',
  neutral: 'text-fg-muted',
}

const SeverityIconMap: Record<AlertSeverity, typeof InfoIcon> = {
  info: InfoIcon,
  success: SuccessIcon,
  warning: WarningIcon,
  danger: DangerIcon,
  neutral: NeutralIcon,
}

/* ── Alert ───────────────────────────────────────────────────────────── */

type AlertProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> &
  VariantProps<typeof alertVariants> & {
    title?: React.ReactNode
    icon?: React.ReactNode
    dismissible?: boolean
    open?: boolean
    defaultOpen?: boolean
    onDismiss?: () => void
    action?: React.ReactNode
  }

const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      className,
      severity = 'info',
      title,
      children,
      icon,
      dismissible = false,
      open: openProp,
      defaultOpen = true,
      onDismiss,
      action,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen)
    const isControlled = openProp !== undefined
    const open = isControlled ? openProp : uncontrolledOpen

    const handleDismiss = () => {
      if (!isControlled) setUncontrolledOpen(false)
      onDismiss?.()
    }

    if (!open) return null

    const IconComponent = SeverityIconMap[severity ?? 'info']

    return (
      <Surface
        ref={ref}
        role="alert"
        kind="section"
        variant="callout"
        calloutSeverity={severity ?? 'info'}
        data-slot="alert-root"
        data-severity={severity}
        className={cn(alertVariants({ severity }), className)}
        {...props}
      >
        <span
          data-slot="alert-icon"
          aria-hidden
          className={cn('flex h-5 shrink-0 items-center', SeverityIconColor[severity ?? 'info'])}
        >
          {icon ?? <IconComponent />}
        </span>

        {/* 넓으면 버튼이 글 오른쪽에, 좁으면 글 아래로 내려간다 — 두 줄짜리 상자가 세 줄로 늘지 않게. */}
        <div
          data-slot="alert-body"
          className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2"
        >
          <div className="min-w-0 flex-1 basis-56">
            {title != null && (
              <p data-slot="alert-title" className="text-sm leading-5 font-semibold text-fg">
                {title}
              </p>
            )}
            {children != null && (
              <div
                data-slot="alert-description"
                className={cn(
                  'text-sm leading-5 break-keep [overflow-wrap:anywhere]',
                  title != null ? 'mt-0.5 text-fg-subtle' : 'text-fg',
                )}
              >
                {children}
              </div>
            )}
          </div>
          {action != null && (
            <div data-slot="alert-action" className="shrink-0">
              {action}
            </div>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            aria-label="닫기"
            onClick={handleDismiss}
            data-slot="alert-dismiss"
            className={cn(
              '-mt-0.5 -mr-1 flex shrink-0 items-center justify-center rounded-md p-1',
              'text-fg-muted transition-colors hover:text-fg',
              'focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
            )}
          >
            <CloseIcon />
          </button>
        )}
      </Surface>
    )
  },
)

Alert.displayName = 'Alert'

export { Alert, alertVariants }
export type { AlertProps }
