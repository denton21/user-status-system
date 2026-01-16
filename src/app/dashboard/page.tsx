'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, Button, Avatar } from '@/components/ui';
import { StatusSelector, CustomStatusInput, UserStatusCard } from '@/components/status';
import { Sidebar } from '@/components/layout';
import { StatusType, UserStatus, StatusWithProfile } from '@/lib/database.types';
import { getStatusEmoji, getStatusLabel } from '@/lib/utils';
import { Save, RefreshCw, CheckCircle } from 'lucide-react';

export default function DashboardPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  const [selectedStatus, setSelectedStatus] = useState<StatusType | null>(null);
  const [customMessage, setCustomMessage] = useState('');
  const [currentStatus, setCurrentStatus] = useState<UserStatus | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const fetchCurrentStatus = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from('user_statuses')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (data) {
        const statusData = data as UserStatus;
        setCurrentStatus(statusData);
        setSelectedStatus(statusData.status_type);
        setCustomMessage(statusData.custom_message || '');
      }
    };

    fetchCurrentStatus();
  }, [user, supabase]);

  const handleSaveStatus = async () => {
    if (!user || !selectedStatus) return;

    setIsSaving(true);
    setError(null);
    setSaveSuccess(false);

    try {
      const { data, error: upsertError } = await supabase
        .from('user_statuses')
        .upsert(
          {
            user_id: user.id,
            status_type: selectedStatus,
            custom_message: customMessage || null,
            updated_at: new Date().toISOString(),
          } as any,
          {
            onConflict: 'user_id',
          }
        )
        .select()
        .single();

      if (upsertError) {
        setError(upsertError.message);
        return;
      }

      if (data) {
        setCurrentStatus(data as UserStatus);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      setError('Failed to update status');
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <RefreshCw className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              My Status
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Update your status to let your team know your availability
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Status Update Card */}
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Update Status</CardTitle>
              </CardHeader>

              <CardContent className="space-y-6">
                {error && (
                  <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-600 dark:text-red-400 text-sm">
                    {error}
                  </div>
                )}

                {saveSuccess && (
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-600 dark:text-green-400 text-sm flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Status updated successfully!
                  </div>
                )}

                <StatusSelector
                  selectedStatus={selectedStatus}
                  onStatusChange={setSelectedStatus}
                  disabled={isSaving}
                />

                <CustomStatusInput
                  value={customMessage}
                  onChange={setCustomMessage}
                  disabled={isSaving}
                />
              </CardContent>

              <CardFooter>
                <Button
                  onClick={handleSaveStatus}
                  disabled={!selectedStatus || isSaving}
                  isLoading={isSaving}
                  className="w-full"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Status
                </Button>
              </CardFooter>
            </Card>

            {/* Current Status Preview */}
            <div className="space-y-6">
              <Card variant="bordered">
                <CardHeader>
                  <CardTitle>Current Status Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  {currentStatus && profile ? (
                    <UserStatusCard
                      status={{
                        ...currentStatus,
                        profiles: profile,
                      } as StatusWithProfile}
                    />
                  ) : selectedStatus ? (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={profile?.avatar_url}
                          fallback={profile?.display_name || user.email || ''}
                          size="lg"
                        />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {profile?.display_name || user.email?.split('@')[0]}
                          </p>
                          <p className="text-sm text-gray-500">
                            {getStatusEmoji(selectedStatus)} {getStatusLabel(selectedStatus)}
                          </p>
                          {customMessage && (
                            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 italic">
                              "{customMessage}"
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                      <p>Select a status to see preview</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Tips */}
              <Card variant="bordered">
                <CardHeader>
                  <CardTitle className="text-base">Quick Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">🟢</span>
                      <span>Use "Online" when you're available for quick chats</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500">🔴</span>
                      <span>Set "Busy" when you need focused work time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-500">🟡</span>
                      <span>Update to "In a Meeting" to avoid interruptions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">🔵</span>
                      <span>"Remote" lets others know you're working from home</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
