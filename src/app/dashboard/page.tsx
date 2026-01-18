"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Brain, 
  Heart, 
  Wind, 
  BookOpen, 
  Trophy, 
  TrendingUp, 
  Calendar,
  Smile,
  Meh,
  Frown,
  Moon,
  Sun,
  Sparkles,
  Play,
  Pause,
  RotateCcw,
  MessageCircle,
  Award,
  Target,
  Zap,
  CheckCircle2
} from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  const [currentMood, setCurrentMood] = useState<"happy" | "neutral" | "sad" | null>(null)
  const [breathingActive, setBreathingActive] = useState(false)
  const [breathingPhase, setBreathingPhase] = useState<"inhale" | "hold" | "exhale">("inhale")
  const [breathingTimer, setBreathingTimer] = useState(4)
  const [meditationTime, setMeditationTime] = useState(0)
  const [meditationActive, setMeditationActive] = useState(false)

  // Breathing exercise timer
  useEffect(() => {
    if (!breathingActive) return

    const interval = setInterval(() => {
      setBreathingTimer((prev) => {
        if (prev <= 1) {
          if (breathingPhase === "inhale") {
            setBreathingPhase("hold")
            return 4
          } else if (breathingPhase === "hold") {
            setBreathingPhase("exhale")
            return 6
          } else {
            setBreathingPhase("inhale")
            return 4
          }
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [breathingActive, breathingPhase])

  // Meditation timer
  useEffect(() => {
    if (!meditationActive) return

    const interval = setInterval(() => {
      setMeditationTime((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [meditationActive])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const stats = {
    streak: 7,
    totalSessions: 42,
    moodScore: 78,
    achievements: 12
  }

  const achievements = [
    { id: 1, title: "Primeira Semana", description: "Complete 7 dias consecutivos", unlocked: true, icon: Trophy },
    { id: 2, title: "Meditador", description: "Complete 10 meditações", unlocked: true, icon: Brain },
    { id: 3, title: "Respiração Zen", description: "Pratique 20 exercícios de respiração", unlocked: true, icon: Wind },
    { id: 4, title: "Diário Completo", description: "Registre seu humor por 30 dias", unlocked: false, icon: BookOpen },
    { id: 5, title: "Transformação", description: "Alcance 90 dias de uso", unlocked: false, icon: Sparkles },
    { id: 6, title: "Mestre da Calma", description: "Complete 100 sessões", unlocked: false, icon: Award }
  ]

  const moodHistory = [
    { day: "Seg", mood: 7 },
    { day: "Ter", mood: 6 },
    { day: "Qua", mood: 8 },
    { day: "Qui", mood: 7 },
    { day: "Sex", mood: 9 },
    { day: "Sáb", mood: 8 },
    { day: "Dom", mood: 8 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">MindCare</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Sua jornada de bem-estar</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 px-4 py-2 rounded-full">
                <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                  {stats.streak} dias de sequência
                </span>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/">Início</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="w-8 h-8" />
              <span className="text-3xl font-bold">{stats.streak}</span>
            </div>
            <p className="text-sm text-purple-100">Dias Consecutivos</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <Target className="w-8 h-8" />
              <span className="text-3xl font-bold">{stats.totalSessions}</span>
            </div>
            <p className="text-sm text-blue-100">Sessões Completas</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-pink-500 to-pink-600 text-white border-0 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <Heart className="w-8 h-8" />
              <span className="text-3xl font-bold">{stats.moodScore}%</span>
            </div>
            <p className="text-sm text-pink-100">Score de Humor</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8" />
              <span className="text-3xl font-bold">{stats.achievements}</span>
            </div>
            <p className="text-sm text-green-100">Conquistas</p>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto p-1 bg-white dark:bg-gray-800 shadow-lg">
            <TabsTrigger value="today" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Calendar className="w-4 h-4 mr-2" />
              Hoje
            </TabsTrigger>
            <TabsTrigger value="breathing" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Wind className="w-4 h-4 mr-2" />
              Respiração
            </TabsTrigger>
            <TabsTrigger value="meditation" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Brain className="w-4 h-4 mr-2" />
              Meditação
            </TabsTrigger>
            <TabsTrigger value="journal" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <BookOpen className="w-4 h-4 mr-2" />
              Diário
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600 data-[state=active]:text-white">
              <Trophy className="w-4 h-4 mr-2" />
              Conquistas
            </TabsTrigger>
          </TabsList>

          {/* Today Tab */}
          <TabsContent value="today" className="space-y-6">
            <Card className="p-8 bg-white dark:bg-gray-800 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Como você está se sentindo hoje?</h2>
              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => setCurrentMood("happy")}
                  className={`p-6 rounded-2xl border-2 transition-all hover:scale-105 ${
                    currentMood === "happy"
                      ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-green-300"
                  }`}
                >
                  <Smile className={`w-12 h-12 mx-auto mb-3 ${currentMood === "happy" ? "text-green-500" : "text-gray-400"}`} />
                  <p className="font-medium text-gray-900 dark:text-white">Bem</p>
                </button>
                <button
                  onClick={() => setCurrentMood("neutral")}
                  className={`p-6 rounded-2xl border-2 transition-all hover:scale-105 ${
                    currentMood === "neutral"
                      ? "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-yellow-300"
                  }`}
                >
                  <Meh className={`w-12 h-12 mx-auto mb-3 ${currentMood === "neutral" ? "text-yellow-500" : "text-gray-400"}`} />
                  <p className="font-medium text-gray-900 dark:text-white">Neutro</p>
                </button>
                <button
                  onClick={() => setCurrentMood("sad")}
                  className={`p-6 rounded-2xl border-2 transition-all hover:scale-105 ${
                    currentMood === "sad"
                      ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                      : "border-gray-200 dark:border-gray-700 hover:border-red-300"
                  }`}
                >
                  <Frown className={`w-12 h-12 mx-auto mb-3 ${currentMood === "sad" ? "text-red-500" : "text-gray-400"}`} />
                  <p className="font-medium text-gray-900 dark:text-white">Mal</p>
                </button>
              </div>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-8 bg-white dark:bg-gray-800 shadow-xl">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Seu Progresso Semanal</h3>
                <div className="space-y-4">
                  {moodHistory.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-12">{item.day}</span>
                      <Progress value={item.mood * 10} className="flex-1 h-3" />
                      <span className="text-sm font-bold text-gray-900 dark:text-white w-8">{item.mood}/10</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-xl">
                <h3 className="text-xl font-bold mb-4">Dica do Dia</h3>
                <div className="space-y-4">
                  <p className="text-lg leading-relaxed">
                    "A ansiedade não esvazia o amanhã de suas tristezas, apenas esvazia o hoje de sua força."
                  </p>
                  <p className="text-sm text-purple-100">- Charles Spurgeon</p>
                  <Button className="w-full bg-white text-purple-600 hover:bg-gray-100 mt-4" asChild>
                    <Link href="/chat">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Conversar com IA
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Breathing Tab */}
          <TabsContent value="breathing">
            <Card className="p-8 lg:p-12 bg-white dark:bg-gray-800 shadow-xl">
              <div className="max-w-2xl mx-auto text-center space-y-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Exercício de Respiração</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Técnica 4-4-6: Inspire por 4 segundos, segure por 4, expire por 6
                </p>

                <div className="relative w-64 h-64 mx-auto">
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-1000 ${
                      breathingActive
                        ? breathingPhase === "inhale"
                          ? "scale-100 bg-gradient-to-br from-blue-400 to-blue-600"
                          : breathingPhase === "hold"
                          ? "scale-100 bg-gradient-to-br from-purple-400 to-purple-600"
                          : "scale-75 bg-gradient-to-br from-pink-400 to-pink-600"
                        : "scale-90 bg-gradient-to-br from-gray-300 to-gray-400"
                    }`}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-6xl font-bold">{breathingTimer}</span>
                    <span className="text-xl mt-2 capitalize">
                      {breathingPhase === "inhale" ? "Inspire" : breathingPhase === "hold" ? "Segure" : "Expire"}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={() => setBreathingActive(!breathingActive)}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    {breathingActive ? (
                      <>
                        <Pause className="w-5 h-5 mr-2" /> Pausar
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 mr-2" /> Iniciar
                      </>
                    )}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => {
                      setBreathingActive(false)
                      setBreathingPhase("inhale")
                      setBreathingTimer(4)
                    }}
                  >
                    <RotateCcw className="w-5 h-5 mr-2" /> Reiniciar
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Meditation Tab */}
          <TabsContent value="meditation">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-8 bg-white dark:bg-gray-800 shadow-xl">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Sessão de Meditação</h2>
                <div className="text-center space-y-6">
                  <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl">
                    <span className="text-5xl font-bold text-white">{formatTime(meditationTime)}</span>
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Button
                      size="lg"
                      onClick={() => setMeditationActive(!meditationActive)}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      {meditationActive ? (
                        <>
                          <Pause className="w-5 h-5 mr-2" /> Pausar
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 mr-2" /> Iniciar
                        </>
                      )}
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => {
                        setMeditationActive(false)
                        setMeditationTime(0)
                      }}
                    >
                      <RotateCcw className="w-5 h-5 mr-2" /> Reiniciar
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-white dark:bg-gray-800 shadow-xl">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Meditações Guiadas</h3>
                <div className="space-y-4">
                  {[
                    { title: "Ansiedade Matinal", duration: "10 min", icon: Sun },
                    { title: "Pausa para Calma", duration: "5 min", icon: Heart },
                    { title: "Sono Tranquilo", duration: "15 min", icon: Moon },
                    { title: "Gratidão Diária", duration: "8 min", icon: Sparkles }
                  ].map((meditation, index) => (
                    <button
                      key={index}
                      className="w-full p-4 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700 transition-all hover:shadow-lg text-left flex items-center gap-4"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <meditation.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">{meditation.title}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{meditation.duration}</p>
                      </div>
                      <Play className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Journal Tab */}
          <TabsContent value="journal">
            <Card className="p-8 bg-white dark:bg-gray-800 shadow-xl">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Diário de Pensamentos</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Como foi seu dia?
                  </label>
                  <textarea
                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:bg-gray-900 dark:text-white min-h-[200px]"
                    placeholder="Escreva seus pensamentos, sentimentos e reflexões..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Pelo que você é grato hoje?
                  </label>
                  <textarea
                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:bg-gray-900 dark:text-white min-h-[120px]"
                    placeholder="Liste 3 coisas pelas quais você é grato..."
                  />
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Salvar Entrada
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`p-6 transition-all hover:shadow-xl ${
                    achievement.unlocked
                      ? "bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800"
                      : "bg-white dark:bg-gray-800 opacity-60"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        achievement.unlocked
                          ? "bg-gradient-to-br from-purple-500 to-blue-500"
                          : "bg-gray-300 dark:bg-gray-700"
                      }`}
                    >
                      <achievement.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {achievement.description}
                      </p>
                      {achievement.unlocked && (
                        <div className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-purple-600 dark:text-purple-400">
                          <CheckCircle2 className="w-4 h-4" />
                          Desbloqueado
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
