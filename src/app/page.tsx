"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, Heart, Sparkles, Shield, TrendingUp, Users, Check, ArrowRight, Star, Zap, Crown } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly")

  const features = [
    {
      icon: Brain,
      title: "Terapia Cognitiva",
      description: "Exercícios baseados em TCC para reestruturar pensamentos negativos"
    },
    {
      icon: Heart,
      title: "Diário de Humor",
      description: "Acompanhe suas emoções e identifique padrões ao longo do tempo"
    },
    {
      icon: Sparkles,
      title: "Meditações Guiadas",
      description: "Sessões personalizadas para reduzir ansiedade e estresse"
    },
    {
      icon: Shield,
      title: "Ambiente Seguro",
      description: "Seus dados são criptografados e totalmente confidenciais"
    },
    {
      icon: TrendingUp,
      title: "Acompanhamento de Progresso",
      description: "Visualize sua evolução com gráficos e estatísticas detalhadas"
    },
    {
      icon: Users,
      title: "Comunidade de Apoio",
      description: "Conecte-se com pessoas que entendem sua jornada"
    }
  ]

  const plans = [
    {
      name: "Premium",
      price: 99.90,
      icon: Star,
      color: "from-purple-500 to-purple-600",
      features: [
        "Acesso a ferramentas básicas",
        "Meditações guiadas diárias",
        "Diário de humor",
        "Exercícios de respiração",
        "Acompanhamento de progresso",
        "Suporte por email"
      ]
    },
    {
      name: "Pró",
      price: 119.90,
      icon: Sparkles,
      color: "from-blue-500 to-blue-600",
      popular: true,
      features: [
        "Tudo do Premium +",
        "Chat de apoio 24/7",
        "Análise de IA personalizada",
        "Exercícios avançados de TCC",
        "Comunidade exclusiva",
        "Sessões de grupo semanais",
        "Relatórios detalhados"
      ]
    },
    {
      name: "Max",
      price: 149.90,
      icon: Crown,
      color: "from-amber-500 to-amber-600",
      features: [
        "Tudo do Pró +",
        "Consultas com psicólogos",
        "Plano personalizado de IA",
        "Acesso prioritário a novos recursos",
        "Sessões individuais mensais",
        "Conteúdo exclusivo premium",
        "Suporte VIP 24/7",
        "Sem anúncios"
      ]
    }
  ]

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Usuária há 6 meses",
      content: "Este app mudou minha vida. Finalmente encontrei ferramentas que realmente funcionam para controlar minha ansiedade.",
      rating: 5
    },
    {
      name: "João Santos",
      role: "Usuário há 1 ano",
      content: "O diário de humor me ajudou a identificar gatilhos que eu nem sabia que existiam. Recomendo muito!",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Usuária há 3 meses",
      content: "As meditações guiadas são incríveis. Consigo dormir melhor e me sinto mais calma durante o dia.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10 dark:from-purple-900/20 dark:to-blue-900/20" />
        <div className="container mx-auto px-4 py-20 sm:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900/30 px-4 py-2 rounded-full text-sm font-medium text-purple-700 dark:text-purple-300">
              <Sparkles className="w-4 h-4" />
              Mais de 50.000 pessoas já transformaram suas vidas
            </div>
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
              Sua jornada para uma
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"> mente saudável </span>
              começa aqui
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Ferramentas científicas e personalizadas para superar depressão e ansiedade. 
              Transforme sua saúde mental com acompanhamento diário.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                asChild
              >
                <Link href="#pricing">
                  Ver Planos <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-6 border-2 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                asChild
              >
                <Link href="#features">
                  Conhecer Recursos
                </Link>
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 pt-8 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                <span>100% Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                <span>4.9/5 Avaliação</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-purple-600" />
                <span>Resultados Rápidos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Recursos Poderosos para Sua Transformação
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Ferramentas baseadas em ciência para ajudar você a superar desafios emocionais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-8 hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-white dark:bg-gray-800 border-2 hover:border-purple-300 dark:hover:border-purple-700"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 sm:py-32 bg-gradient-to-b from-purple-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Escolha Seu Plano
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Invista na sua saúde mental com o plano ideal para você
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card 
                key={index} 
                className={`p-8 relative ${
                  plan.popular 
                    ? 'border-4 border-blue-500 shadow-2xl scale-105' 
                    : 'border-2 hover:border-purple-300 dark:hover:border-purple-700'
                } bg-white dark:bg-gray-800 hover:shadow-xl transition-all duration-300`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                    MAIS POPULAR
                  </div>
                )}
                
                <div className="text-center space-y-4 mb-8">
                  <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {plan.name}
                  </h3>
                  
                  <div>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white">
                        R$ {plan.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">/mês</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  size="lg" 
                  className={`w-full ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
                      : 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700'
                  } text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                  asChild
                >
                  <Link href={`/checkout?plan=${plan.name.toLowerCase()}&price=${plan.price}`}>
                    Começar Agora
                  </Link>
                </Button>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-400">
              Todos os planos incluem garantia de 7 dias • Cancele quando quiser
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              Histórias de Transformação
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Veja como outras pessoas mudaram suas vidas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 bg-white dark:bg-gray-800 hover:shadow-xl transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Pronto para Transformar Sua Vida?
            </h2>
            <p className="text-xl text-white/90">
              Junte-se a milhares de pessoas que já estão vivendo com mais leveza e felicidade
            </p>
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 bg-white text-purple-600 hover:bg-gray-100 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="#pricing">
                Ver Planos <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2024 MindCare. Todos os direitos reservados. • Privacidade • Termos de Uso
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Este aplicativo não substitui tratamento médico profissional. Consulte sempre um especialista.
          </p>
        </div>
      </footer>
    </div>
  )
}
