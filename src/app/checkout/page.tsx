"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  CreditCard, 
  Lock, 
  Check, 
  ArrowLeft,
  Shield,
  Sparkles,
  Brain,
  Star,
  Crown
} from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

export default function CheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  })

  // Obter plano e preço da URL
  const planParam = searchParams.get("plan") || "premium"
  const priceParam = searchParams.get("price") || "99.90"

  const plans = {
    premium: {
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
    pró: {
      name: "Pró",
      price: 119.90,
      icon: Sparkles,
      color: "from-blue-500 to-blue-600",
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
    max: {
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
  }

  const selectedPlan = plans[planParam as keyof typeof plans] || plans.premium
  const price = parseFloat(priceParam)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulação de processamento de pagamento via gateway
    // Aqui você integraria com Stripe, Mercado Pago, PagSeguro, etc.
    setTimeout(() => {
      setLoading(false)
      router.push("/dashboard")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">MindCare</h1>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Complete Sua Assinatura
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Comece sua jornada de transformação hoje
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Payment Form */}
            <Card className="p-8 bg-white dark:bg-gray-800 shadow-2xl order-2 lg:order-1">
              <div className="flex items-center gap-2 mb-6">
                <Lock className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Pagamento 100% seguro e criptografado
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="João Silva"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="joao@exemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="mt-2"
                  />
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CreditCard className="w-5 h-5 text-purple-600" />
                    <Label>Informações do Cartão</Label>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Número do Cartão</Label>
                      <Input
                        id="cardNumber"
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        value={formData.cardNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\s/g, "")
                          const formatted = value.match(/.{1,4}/g)?.join(" ") || value
                          setFormData({ ...formData, cardNumber: formatted })
                        }}
                        required
                        className="mt-2"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Validade</Label>
                        <Input
                          id="expiry"
                          type="text"
                          placeholder="MM/AA"
                          maxLength={5}
                          value={formData.expiry}
                          onChange={(e) => {
                            let value = e.target.value.replace(/\D/g, "")
                            if (value.length >= 2) {
                              value = value.slice(0, 2) + "/" + value.slice(2, 4)
                            }
                            setFormData({ ...formData, expiry: value })
                          }}
                          required
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          type="text"
                          placeholder="123"
                          maxLength={3}
                          value={formData.cvv}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, "")
                            setFormData({ ...formData, cvv: value })
                          }}
                          required
                          className="mt-2"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm text-blue-900 dark:text-blue-100 font-medium mb-2">
                    💳 Gateway de Pagamento Seguro
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    Seu pagamento será processado de forma segura através de nosso gateway de pagamento. 
                    O valor será creditado diretamente na conta do MindCare.
                  </p>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className={`w-full bg-gradient-to-r ${selectedPlan.color} hover:opacity-90 text-lg py-6 text-white shadow-xl`}
                >
                  {loading ? (
                    "Processando pagamento..."
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Confirmar Pagamento - R$ {price.toFixed(2).replace('.', ',')}
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                  Ao confirmar, você concorda com nossos Termos de Serviço e Política de Privacidade
                </p>
              </form>
            </Card>

            {/* Order Summary */}
            <div className="space-y-6 order-1 lg:order-2">
              <Card className={`p-8 bg-gradient-to-br ${selectedPlan.color} text-white shadow-2xl`}>
                <div className="flex items-center gap-2 mb-6">
                  <selectedPlan.icon className="w-6 h-6" />
                  <h2 className="text-2xl font-bold">Plano {selectedPlan.name}</h2>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center pb-4 border-b border-white/20">
                    <span className="text-lg">Valor Mensal</span>
                    <span className="text-3xl font-bold">R$ {price.toFixed(2).replace('.', ',')}</span>
                  </div>

                  <div className="space-y-3 pt-4">
                    {selectedPlan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/20 pt-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-lg">Total Hoje</span>
                    <span className="text-2xl font-bold">R$ {price.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-white/80">
                    <span>Cobrado mensalmente</span>
                    <span>Renovação automática</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white dark:bg-gray-800 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                      Garantia de 7 Dias
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Não está satisfeito? Reembolsamos 100% do seu dinheiro, sem perguntas.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                <div className="text-center space-y-2">
                  <p className="text-sm font-medium text-purple-900 dark:text-purple-100">
                    🎁 Oferta Especial de Lançamento
                  </p>
                  <p className="text-xs text-purple-700 dark:text-purple-300">
                    Assine agora e ganhe acesso imediato a todos os recursos premium
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
