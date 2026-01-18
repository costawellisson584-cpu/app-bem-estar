"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { 
  Brain, 
  Heart, 
  BookOpen, 
  Video, 
  Headphones,
  ArrowLeft,
  Play,
  Clock,
  Star,
  TrendingUp,
  Shield,
  Users,
  Lightbulb,
  Target
} from "lucide-react"
import Link from "next/link"

export default function ResourcesPage() {
  const articles = [
    {
      id: 1,
      title: "Entendendo a Ansiedade: Causas e Sintomas",
      description: "Aprenda sobre os diferentes tipos de ansiedade e como identificá-los",
      category: "Educação",
      readTime: "8 min",
      icon: Brain,
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 2,
      title: "Técnicas de Mindfulness para o Dia a Dia",
      description: "Práticas simples que você pode incorporar na sua rotina",
      category: "Prática",
      readTime: "6 min",
      icon: Heart,
      color: "from-pink-500 to-pink-600"
    },
    {
      id: 3,
      title: "Como a Terapia Cognitivo-Comportamental Funciona",
      description: "Entenda os princípios da TCC e como ela pode ajudar",
      category: "Terapia",
      readTime: "10 min",
      icon: Lightbulb,
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 4,
      title: "Construindo Resiliência Emocional",
      description: "Desenvolva habilidades para lidar melhor com desafios",
      category: "Desenvolvimento",
      readTime: "7 min",
      icon: Shield,
      color: "from-green-500 to-green-600"
    },
    {
      id: 5,
      title: "A Importância do Sono na Saúde Mental",
      description: "Como o sono afeta seu bem-estar emocional",
      category: "Saúde",
      readTime: "5 min",
      icon: Target,
      color: "from-indigo-500 to-indigo-600"
    },
    {
      id: 6,
      title: "Relacionamentos Saudáveis e Bem-Estar",
      description: "Como cultivar conexões que promovem saúde mental",
      category: "Relacionamentos",
      readTime: "9 min",
      icon: Users,
      color: "from-orange-500 to-orange-600"
    }
  ]

  const videos = [
    {
      id: 1,
      title: "Meditação Guiada para Ansiedade",
      duration: "15 min",
      thumbnail: "from-purple-400 to-blue-500",
      views: "12.5k"
    },
    {
      id: 2,
      title: "Exercícios de Respiração para Crise de Pânico",
      duration: "8 min",
      thumbnail: "from-pink-400 to-red-500",
      views: "8.2k"
    },
    {
      id: 3,
      title: "Yoga para Reduzir o Estresse",
      duration: "20 min",
      thumbnail: "from-green-400 to-teal-500",
      views: "15.7k"
    },
    {
      id: 4,
      title: "Como Lidar com Pensamentos Intrusivos",
      duration: "12 min",
      thumbnail: "from-blue-400 to-indigo-500",
      views: "9.8k"
    }
  ]

  const podcasts = [
    {
      id: 1,
      title: "Conversas sobre Saúde Mental",
      episodes: 45,
      rating: 4.8
    },
    {
      id: 2,
      title: "Histórias de Superação",
      episodes: 32,
      rating: 4.9
    },
    {
      id: 3,
      title: "Dicas Práticas de Psicologia",
      episodes: 58,
      rating: 4.7
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Recursos Educacionais</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">Aprenda e cresça</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Centro de Conhecimento
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore artigos, vídeos e podcasts sobre saúde mental e bem-estar
          </p>
        </div>

        {/* Articles Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-purple-600" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Artigos em Destaque</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Card
                key={article.id}
                className="p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer bg-white dark:bg-gray-800"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${article.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                  <article.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </div>
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {article.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {article.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Videos Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Video className="w-6 h-6 text-blue-600" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Vídeos Educativos</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video) => (
              <Card
                key={video.id}
                className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer bg-white dark:bg-gray-800"
              >
                <div className={`h-40 bg-gradient-to-br ${video.thumbnail} relative group`}>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all">
                      <Play className="w-8 h-8 text-purple-600 ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {video.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {video.views} visualizações
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Podcasts Section */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Headphones className="w-6 h-6 text-pink-600" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Podcasts Recomendados</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {podcasts.map((podcast) => (
              <Card
                key={podcast.id}
                className="p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer bg-gradient-to-br from-purple-600 to-blue-600 text-white"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                  <Headphones className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold mb-2">{podcast.title}</h4>
                <div className="flex items-center justify-between text-sm">
                  <span>{podcast.episodes} episódios</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                    <span>{podcast.rating}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <Card className="p-8 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center">
          <TrendingUp className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4">Continue Sua Jornada</h3>
          <p className="text-lg mb-6 text-white/90">
            Novos conteúdos são adicionados semanalmente para apoiar seu crescimento
          </p>
          <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100" asChild>
            <Link href="/dashboard">
              Voltar ao Dashboard
            </Link>
          </Button>
        </Card>
      </div>
    </div>
  )
}
