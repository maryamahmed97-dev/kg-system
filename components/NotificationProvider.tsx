'use client'

import { useNotificationStore } from '@/stores/notificationStore'
import { motion, AnimatePresence } from 'motion/react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

export function NotificationProvider() {
  const { notifications, removeNotification } = useNotificationStore()

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />
      default:
        return null
    }
  }

  const getBgColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 dark:bg-green-950'
      case 'error':
        return 'bg-red-50 dark:bg-red-950'
      case 'warning':
        return 'bg-yellow-50 dark:bg-yellow-950'
      case 'info':
        return 'bg-blue-50 dark:bg-blue-950'
      default:
        return 'bg-background'
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
            className={`${getBgColor(notification.type)} rounded-lg shadow-lg p-4 pointer-events-auto max-w-sm flex items-start gap-3 border border-border`}
          >
            {getIcon(notification.type)}
            <div className="flex-1">
              <p className="text-sm font-medium">{notification.message}</p>
            </div>
            <button onClick={() => removeNotification(notification.id)} className="text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
