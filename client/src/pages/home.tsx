import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { FloatingParticles } from '@/components/FloatingParticles';
import { MusicPlayer } from '@/components/MusicPlayer';
import { LoadingScreen } from '@/components/LoadingScreen';
import { SiDiscord, SiInstagram, SiX, SiTiktok } from 'react-icons/si';
import type { DiscordProfile } from '@shared/schema';
import backgroundVideo from '@assets/power-poles-purple-sky-pixel-moewalls-com_1761502524389.mp4';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const { data: profile, isLoading } = useQuery<DiscordProfile>({
    queryKey: ['/api/discord/profile'],
    refetchInterval: 30000,
  });

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'online':
        return 'bg-status-online';
      case 'idle':
        return 'bg-status-away';
      case 'dnd':
        return 'bg-status-busy';
      default:
        return 'bg-status-offline';
    }
  };

  const getActivityText = (activity: any) => {
    const activityTypes = ['Playing', 'Streaming', 'Listening to', 'Watching', '', 'Competing in'];
    return `${activityTypes[activity.type] || 'Playing'} ${activity.name}`;
  };

  const socialLinks = [
    {
      icon: SiDiscord,
      href: 'https://discord.com/users/1256516173785469012',
      label: 'Discord',
      color: 'hover:bg-[#5865F2]/20',
    },
    {
      icon: SiInstagram,
      href: 'https://instagram.com/justwhite_',
      label: 'Instagram',
      color: 'hover:bg-[#E4405F]/20',
    },
    {
      icon: SiX,
      href: 'https://x.com/justwhite_',
      label: 'X (Twitter)',
      color: 'hover:bg-white/20',
    },
    {
      icon: SiTiktok,
      href: 'https://tiktok.com/@justwhite_',
      label: 'TikTok',
      color: 'hover:bg-[#00F2EA]/20',
    },
  ];

  const displayActivities = profile?.presence?.activities?.filter(a => a.type !== 4) || [];
  const customStatus = profile?.presence?.activities?.find(a => a.type === 4);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {!hasEntered && <LoadingScreen onEnter={() => setHasEntered(true)} />}
      
      {/* Video background */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: 'brightness(0.5) blur(8px)',
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <FloatingParticles />

      {/* Main content */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        animate={hasEntered ? { scale: 1, opacity: 1 } : { scale: 0.3, opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 min-h-screen flex items-center justify-center p-4"
      >
        <div 
          className="w-full max-w-md rounded-2xl border shadow-2xl p-6"
          style={{
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            backgroundColor: 'rgba(20, 20, 25, 0.4)',
            borderColor: 'rgba(255, 255, 255, 0.3)',
            boxShadow: '0 0 20px rgba(255, 255, 255, 0.2), 0 0 40px rgba(255, 255, 255, 0.1), 0 20px 60px rgba(0, 0, 0, 0.5)',
          }}
        >
          {isLoading ? (
            <div className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <Skeleton className="w-32 h-32 rounded-full" />
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-32" />
              </div>
              <div className="flex justify-center gap-2">
                <Skeleton className="w-8 h-8 rounded" />
                <Skeleton className="w-8 h-8 rounded" />
                <Skeleton className="w-8 h-8 rounded" />
              </div>
              <Skeleton className="h-16 w-full rounded-xl" />
              <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="w-12 h-12 rounded-lg" />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Main Profile Section - Avatar grande arriba */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-col items-center space-y-3"
              >
                <div className="relative animate-float">
                  <div 
                    className="relative w-32 h-32 rounded-full overflow-hidden"
                    style={{
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 0 4px rgba(255, 255, 255, 0.3), 0 0 0 8px rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <Avatar className="w-full h-full">
                      <AvatarImage
                        src={
                          profile?.user.avatar
                            ? `https://cdn.discordapp.com/avatars/${profile.user.id}/${profile.user.avatar}.webp?size=256`
                            : undefined
                        }
                        alt={profile?.user.username || 'Profile avatar'}
                      />
                      <AvatarFallback className="bg-primary text-primary-foreground text-3xl font-bold">
                        {profile?.user.username?.[0]?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div
                    className={`absolute bottom-2 right-2 w-6 h-6 rounded-full ${getStatusColor(profile?.presence?.status)} animate-glow`}
                    style={{
                      boxShadow: '0 0 0 4px rgba(0, 0, 0, 0.4)',
                    }}
                    data-testid="status-indicator"
                  />
                </div>

                {/* Username grande */}
                <motion.h1
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={hasEntered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="text-3xl font-bold tracking-tight text-white"
                  data-testid="text-username"
                  style={{
                    textShadow: '0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4), 0 0 40px rgba(255, 255, 255, 0.2)',
                    animation: 'glow 2s ease-in-out infinite alternate',
                  }}
                >
                  {profile?.user.username || 'justwhite_'}
                </motion.h1>
                
                {/* Custom Status con ícono de ubicación */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  className="flex items-center justify-center gap-1.5 text-sm text-white/70"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {customStatus?.emoji && (
                    customStatus.emoji.id ? (
                      <img
                        src={`https://cdn.discordapp.com/emojis/${customStatus.emoji.id}.${customStatus.emoji.animated ? 'gif' : 'png'}`}
                        alt={customStatus.emoji.name || ''}
                        className="w-4 h-4"
                      />
                    ) : (
                      <span className="text-base">{customStatus.emoji.name}</span>
                    )
                  )}
                  <span>
                    {customStatus?.state || 'Inside your house'}
                  </span>
                </motion.div>
              </motion.div>

              {/* Discord Card - Tarjeta estilo Discord */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={hasEntered ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.3, delay: 0.4 }} 
                className="border border-white/10 rounded-2xl p-4"
                style={{
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  backgroundColor: 'rgba(60, 60, 70, 0.4)',
                }}
              >
                <div className="flex items-center gap-3">
                  {/* Avatar pequeño */}
                  <div className="relative flex-shrink-0">
                    <Avatar className="w-12 h-12">
                      <AvatarImage
                        src={
                          profile?.user.avatar
                            ? `https://cdn.discordapp.com/avatars/${profile.user.id}/${profile.user.avatar}.webp?size=128`
                            : undefined
                        }
                        alt={profile?.user.username || 'Profile avatar'}
                      />
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm font-bold">
                        {profile?.user.username?.[0]?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full ${getStatusColor(profile?.presence?.status)} border-2`}
                      style={{
                        borderColor: 'rgba(60, 60, 70, 0.8)',
                      }}
                    />
                  </div>

                  {/* Username y estado */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-white font-semibold text-base">
                        {profile?.user.username || 'just_white'}
                      </span>
                      {/* Discord Badges inline */}
                      {profile?.badges && profile.badges.length > 0 && (
                        <>
                          {profile.badges.map((badge) => (
                            <img
                              key={badge.id}
                              src={badge.icon}
                              alt={badge.description}
                              className="w-5 h-5 transition-transform hover:scale-110 duration-200"
                              title={badge.description}
                              data-testid={`badge-${badge.id}`}
                            />
                          ))}
                        </>
                      )}
                    </div>
                    {/* Custom Status */}
                    {customStatus && (
                      <div className="flex items-center gap-1.5 text-sm text-white/70 mt-0.5">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <circle cx="10" cy="10" r="8" />
                        </svg>
                        {customStatus.emoji && (
                          customStatus.emoji.id ? (
                            <img
                              src={`https://cdn.discordapp.com/emojis/${customStatus.emoji.id}.${customStatus.emoji.animated ? 'gif' : 'png'}`}
                              alt={customStatus.emoji.name || ''}
                              className="w-4 h-4"
                            />
                          ) : (
                            <span className="text-base">{customStatus.emoji.name}</span>
                          )
                        )}
                        <span data-testid="custom-status">
                          {customStatus.state || customStatus.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* All Activities/Presence */}
              {displayActivities.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="space-y-3"
                >
                  {displayActivities.map((activity, index) => (
                    <div
                      key={`${activity.name}-${index}`}
                      className="border border-white/10 rounded-2xl p-4 overflow-hidden"
                      style={{
                        backdropFilter: 'blur(20px)',
                        WebkitBackdropFilter: 'blur(20px)',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      }}
                      data-testid="activity-container"
                    >
                      <div className="flex items-center gap-4">
                        {activity.assets?.largeImage && (
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-black/30">
                            <img
                              src={
                                activity.assets.largeImage.startsWith('spotify:')
                                  ? `https://i.scdn.co/image/${activity.assets.largeImage.replace('spotify:', '')}`
                                  : activity.assets.largeImage.startsWith('mp:')
                                  ? `https://media.discordapp.net/${activity.assets.largeImage.replace('mp:', '')}`
                                  : activity.applicationId
                                  ? `https://cdn.discordapp.com/app-assets/${activity.applicationId}/${activity.assets.largeImage}.png`
                                  : ''
                              }
                              alt={activity.assets.largeText || activity.name}
                              className="w-full h-full object-cover"
                              data-testid="activity-image"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-emerald-400 font-medium">
                              {getActivityText(activity)}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-white truncate" data-testid="text-activity">
                            {activity.name}
                          </p>
                          {activity.details && (
                            <p className="text-xs text-white/70 truncate">
                              {activity.details}
                            </p>
                          )}
                          {activity.state && (
                            <p className="text-xs text-white/50 truncate">
                              {activity.state}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                className="flex gap-4 justify-center items-center"
              >
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-all duration-200 hover:scale-110 opacity-80 hover:opacity-100"
                    data-testid={`link-${link.label.toLowerCase()}`}
                    aria-label={link.label}
                    style={{
                      filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.5)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.3))',
                    }}
                  >
                    <link.icon className="w-8 h-8 text-white" />
                  </a>
                ))}
              </motion.div>
            </div>
          )}
        </div>
      </motion.div>

      <MusicPlayer />
    </div>
  );
}
