'use client'

import { useState, useCallback, useMemo } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Separator } from '@/components/ui/separator'
import {
  Calculator,
  Loader2,
  Download,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Zap,
  Database,
  Settings,
  TrendingUp,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// TypeScript Interfaces based on the response schema
interface AgentConfig {
  totalAgents: number
  types: string[]
  managerRequired: boolean
  description: string
}

interface KnowledgeBase {
  required: boolean
  estimatedDocuments: number
}

interface Architecture {
  agentConfig: AgentConfig
  knowledgeBase: KnowledgeBase
  tools: string[]
  estimatedSessions: number
  avgTokensPerSession: number
  architecture_description: string
}

interface SetupCosts {
  agentCreation: number
  knowledgeBase: number
  toolIntegration: number
  totalSetup: number
}

interface MonthlyOperations {
  sessionFees: number
  retrievalCosts: number
  tokenCosts: number
  totalMonthly: number
}

interface CostBreakdown {
  setupCosts: SetupCosts
  monthlyOperations: MonthlyOperations
  breakdown_details: string
}

interface TotalSummary {
  totalSetupCost: number
  totalMonthlyCost: number
  firstYearCost: number
  recommendations: string[]
}

interface EstimationResult {
  architecture: Architecture
  costBreakdown: CostBreakdown
  totalSummary: TotalSummary
}

interface EstimationResponse {
  status: 'success' | 'error'
  result: EstimationResult
  metadata: {
    agent_name: string
    timestamp: string
  }
}

// Header Component
function Header() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <Calculator className="h-8 w-8" />
          <h1 className="text-4xl font-bold">Lyzr Credit Calculator</h1>
        </div>
        <p className="text-blue-100 text-lg">
          Estimate your agent costs instantly
        </p>
      </div>
    </div>
  )
}

// Input Card Component
function InputCard({
  value,
  onChange,
  onSubmit,
  isLoading,
}: {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  isLoading: boolean
}) {
  const charCount = value.length
  const maxChars = 500

  return (
    <Card className="border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl">Describe Your Application</CardTitle>
        <CardDescription>
          Tell us about your use case and we'll recommend an architecture and
          estimate costs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Textarea
            placeholder="Describe your app idea... e.g., 'A customer support chatbot that answers from company documentation and creates tickets in Zendesk'"
            value={value}
            onChange={(e) => onChange(e.target.value.slice(0, maxChars))}
            rows={5}
            disabled={isLoading}
            className="resize-none border-blue-100 focus:border-blue-400"
          />
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>{charCount} / {maxChars} characters</span>
            {charCount === maxChars && (
              <span className="text-blue-600 font-medium">
                Character limit reached
              </span>
            )}
          </div>
        </div>

        <Button
          onClick={onSubmit}
          disabled={isLoading || charCount === 0}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 h-auto"
          size="lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Analyzing requirements...
            </>
          ) : (
            <>
              <Calculator className="h-4 w-4 mr-2" />
              Calculate Estimate
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}

// Architecture Card Component
function ArchitectureCard({ architecture }: { architecture: Architecture }) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card className="border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Zap className="h-5 w-5 text-blue-600" />
          Recommended Architecture
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Summary Chips */}
        <div className="flex flex-wrap gap-3">
          <Badge
            variant="secondary"
            className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1"
          >
            <span className="font-bold mr-1">{architecture.agentConfig.totalAgents}</span>
            {architecture.agentConfig.totalAgents === 1 ? 'Agent' : 'Agents'}
          </Badge>
          <Badge
            variant="secondary"
            className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1"
          >
            <span className="font-bold mr-1">{architecture.tools.length}</span>
            {architecture.tools.length === 1 ? 'Tool' : 'Tools'}
          </Badge>
          <Badge
            variant="secondary"
            className={`border px-3 py-1 ${
              architecture.knowledgeBase.required
                ? 'bg-green-50 text-green-700 border-green-200'
                : 'bg-gray-50 text-gray-700 border-gray-200'
            }`}
          >
            <Database className="h-3 w-3 mr-1" />
            {architecture.knowledgeBase.required
              ? `KB (${architecture.knowledgeBase.estimatedDocuments} docs)`
              : 'No KB'}
          </Badge>
        </div>

        <Separator />

        {/* Description */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-2">Configuration</h3>
          <p className="text-gray-700 leading-relaxed">
            {architecture.agentConfig.description}
          </p>
        </div>

        {/* Expandable Details */}
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between border-blue-200 hover:bg-blue-50"
            >
              <span>Architecture Details</span>
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4 space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Agent Types</h4>
              <div className="space-y-1">
                {architecture.agentConfig.types.map((type, idx) => (
                  <p key={idx} className="text-gray-600 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    {type}
                  </p>
                ))}
              </div>
            </div>

            {architecture.knowledgeBase.required && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2">
                  Knowledge Base
                </h4>
                <p className="text-gray-600">
                  {architecture.knowledgeBase.estimatedDocuments} documents
                </p>
              </div>
            )}

            <div>
              <h4 className="font-medium text-gray-900 mb-2">Tools & APIs</h4>
              <div className="space-y-1">
                {architecture.tools.map((tool, idx) => (
                  <p key={idx} className="text-gray-600 flex items-center gap-2">
                    <Settings className="h-4 w-4 text-blue-500" />
                    {tool}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <p className="text-sm text-gray-600">Estimated Sessions/Month</p>
                <p className="text-lg font-bold text-gray-900">
                  {architecture.estimatedSessions.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Tokens/Session</p>
                <p className="text-lg font-bold text-gray-900">
                  {architecture.avgTokensPerSession.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed">
                {architecture.architecture_description}
              </p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}

// Cost Breakdown Card Component
function CostBreakdownCard({ costBreakdown }: { costBreakdown: CostBreakdown }) {
  const [expandedDetails, setExpandedDetails] = useState(false)

  return (
    <Card className="border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-blue-600" />
          Cost Estimate
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Setup Costs Table */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Setup Costs</h3>
          <div className="border border-blue-100 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50 border-blue-100">
                  <TableHead className="text-gray-700 font-semibold">
                    Component
                  </TableHead>
                  <TableHead className="text-right text-gray-700 font-semibold">
                    Cost
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="border-blue-100 hover:bg-blue-50">
                  <TableCell className="text-gray-700">
                    Agent Creation
                  </TableCell>
                  <TableCell className="text-right font-medium text-gray-900">
                    ${costBreakdown.setupCosts.agentCreation.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow className="border-blue-100 hover:bg-white">
                  <TableCell className="text-gray-700">
                    Knowledge Base
                  </TableCell>
                  <TableCell className="text-right font-medium text-gray-900">
                    ${costBreakdown.setupCosts.knowledgeBase.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow className="border-blue-100 hover:bg-blue-50">
                  <TableCell className="text-gray-700">
                    Tool Integration
                  </TableCell>
                  <TableCell className="text-right font-medium text-gray-900">
                    ${costBreakdown.setupCosts.toolIntegration.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow className="border-t-2 border-blue-200 bg-blue-50 hover:bg-blue-50">
                  <TableCell className="font-bold text-gray-900">
                    Total Setup
                  </TableCell>
                  <TableCell className="text-right font-bold text-blue-700 text-lg">
                    ${costBreakdown.setupCosts.totalSetup.toFixed(2)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Monthly Operations Table */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3">Monthly Operations</h3>
          <div className="border border-blue-100 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50 border-blue-100">
                  <TableHead className="text-gray-700 font-semibold">
                    Component
                  </TableHead>
                  <TableHead className="text-right text-gray-700 font-semibold">
                    Cost
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="border-blue-100 hover:bg-blue-50">
                  <TableCell className="text-gray-700">Session Fees</TableCell>
                  <TableCell className="text-right font-medium text-gray-900">
                    ${costBreakdown.monthlyOperations.sessionFees.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow className="border-blue-100 hover:bg-white">
                  <TableCell className="text-gray-700">Retrieval Costs</TableCell>
                  <TableCell className="text-right font-medium text-gray-900">
                    ${costBreakdown.monthlyOperations.retrievalCosts.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow className="border-blue-100 hover:bg-blue-50">
                  <TableCell className="text-gray-700">Token Costs</TableCell>
                  <TableCell className="text-right font-medium text-gray-900">
                    ${costBreakdown.monthlyOperations.tokenCosts.toFixed(2)}
                  </TableCell>
                </TableRow>
                <TableRow className="border-t-2 border-blue-200 bg-blue-50 hover:bg-blue-50">
                  <TableCell className="font-bold text-gray-900">
                    Total Monthly
                  </TableCell>
                  <TableCell className="text-right font-bold text-blue-700 text-lg">
                    ${costBreakdown.monthlyOperations.totalMonthly.toFixed(2)}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Breakdown Details */}
        <Collapsible
          open={expandedDetails}
          onOpenChange={setExpandedDetails}
        >
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between border-blue-200 hover:bg-blue-50"
            >
              <span>Cost Breakdown Details</span>
              {expandedDetails ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed">
                {costBreakdown.breakdown_details}
              </p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}

// Adjustment Panel Component
function AdjustmentPanel({
  sessions,
  tokensPerSession,
  onSessionsChange,
  onTokensChange,
  baseMonthly,
  setupCost,
}: {
  sessions: number
  tokensPerSession: number
  onSessionsChange: (value: number) => void
  onTokensChange: (value: number) => void
  baseMonthly: number
  setupCost: number
}) {
  // Calculate adjusted costs
  const sessionCostPerUnit = baseMonthly > 0 ? 0.05 : 0
  const adjustedMonthly = sessions * sessionCostPerUnit + baseMonthly * 0.5
  const firstYearCost = setupCost + adjustedMonthly * 12

  return (
    <Card className="border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Settings className="h-5 w-5 text-blue-600" />
          Adjust Your Parameters
        </CardTitle>
        <CardDescription>
          Fine-tune the estimates based on your expected usage
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Sessions Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="font-semibold text-gray-900">
              Expected Monthly Sessions
            </label>
            <span className="text-2xl font-bold text-blue-600">
              {sessions.toLocaleString()}
            </span>
          </div>
          <Slider
            value={[sessions]}
            onValueChange={(value) => onSessionsChange(value[0])}
            min={100}
            max={10000}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>100</span>
            <span>10,000</span>
          </div>
        </div>

        {/* Tokens per Session Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <label className="font-semibold text-gray-900">
              Avg Tokens per Session
            </label>
            <span className="text-2xl font-bold text-blue-600">
              {tokensPerSession.toLocaleString()}
            </span>
          </div>
          <Slider
            value={[tokensPerSession]}
            onValueChange={(value) => onTokensChange(value[0])}
            min={1000}
            max={50000}
            step={1000}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>1,000</span>
            <span>50,000</span>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Cost Summary */}
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Adjusted Cost Estimates</p>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg border border-blue-200">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">Setup Cost</p>
                <p className="text-lg font-bold text-gray-900">
                  ${setupCost.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Monthly Est.</p>
                <p className="text-lg font-bold text-gray-900">
                  ${adjustedMonthly.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Year 1 Total</p>
                <p className="text-lg font-bold text-blue-700">
                  ${firstYearCost.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Pricing Reference Component
function PricingReference() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Card className="border-blue-200">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-blue-50">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Pricing Reference</CardTitle>
              {isOpen ? (
                <ChevronUp className="h-5 w-5" />
              ) : (
                <ChevronDown className="h-5 w-5" />
              )}
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0 space-y-4">
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-gray-900 mb-1">Agent Creation</p>
                <p className="text-sm text-gray-600">$0.05 per agent</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  Knowledge Base
                </p>
                <p className="text-sm text-gray-600">$1.00 one-time setup</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  Tool Integration
                </p>
                <p className="text-sm text-gray-600">$0.10 per tool</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Sessions</p>
                <p className="text-sm text-gray-600">$0.05 per session</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">
                  Retrieval Calls
                </p>
                <p className="text-sm text-gray-600">$0.001 per call</p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">Tokens</p>
                <p className="text-sm text-gray-600">$0.000005 per token</p>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  )
}

// Error Display Component
function ErrorDisplay({ error }: { error: string }) {
  return (
    <Card className="border-red-200 bg-red-50">
      <CardContent className="pt-6 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-red-900">Error</p>
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      </CardContent>
    </Card>
  )
}

// Main Page Component
export default function CreditCalculatorPage() {
  const [userInput, setUserInput] = useState('')
  const [response, setResponse] = useState<EstimationResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sessions, setSessions] = useState(3000)
  const [tokensPerSession, setTokensPerSession] = useState(800)

  const handleCalculate = useCallback(async () => {
    if (!userInput.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/calculate-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userInput }),
      })

      const data = await res.json()

      if (!res.ok || !data.response) {
        setError(data.error || 'Failed to calculate estimate')
        setResponse(null)
      } else {
        setResponse(data.response)
        // Reset sliders to default values from response
        setSessions(data.response.result.architecture.estimatedSessions || 3000)
        setTokensPerSession(
          data.response.result.architecture.avgTokensPerSession || 800
        )
      }
    } catch (err) {
      console.error('Calculation error:', err)
      setError('Network error. Please try again.')
      setResponse(null)
    } finally {
      setIsLoading(false)
    }
  }, [userInput])

  const handleReset = useCallback(() => {
    setUserInput('')
    setResponse(null)
    setError(null)
    setSessions(3000)
    setTokensPerSession(800)
  }, [])

  const handleExportPDF = useCallback(() => {
    if (!response) return

    const element = document.createElement('div')
    element.innerHTML = `
      <h1>Lyzr Credit Estimate</h1>
      <h2>Architecture</h2>
      <p>${response.result.architecture.architecture_description}</p>
      <h2>Costs</h2>
      <p>Setup: $${response.result.totalSummary.totalSetupCost.toFixed(2)}</p>
      <p>Monthly: $${response.result.totalSummary.totalMonthlyCost.toFixed(2)}</p>
      <p>Year 1: $${response.result.totalSummary.firstYearCost.toFixed(2)}</p>
    `

    window.print()
  }, [response])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Input Section */}
          <InputCard
            value={userInput}
            onChange={setUserInput}
            onSubmit={handleCalculate}
            isLoading={isLoading}
          />

          {/* Error Display */}
          {error && <ErrorDisplay error={error} />}

          {/* Results Section */}
          {response && (
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Architecture Results */}
              <ArchitectureCard
                architecture={response.result.architecture}
              />

              {/* Cost Breakdown */}
              <CostBreakdownCard
                costBreakdown={response.result.costBreakdown}
              />

              {/* Total Summary Bar */}
              <Card className="border-blue-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-3 gap-6">
                    <div>
                      <p className="text-blue-100 text-sm mb-1">Setup Cost</p>
                      <p className="text-3xl font-bold">
                        ${response.result.totalSummary.totalSetupCost.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-100 text-sm mb-1">Monthly Estimate</p>
                      <p className="text-3xl font-bold">
                        ${response.result.totalSummary.totalMonthlyCost.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-blue-100 text-sm mb-1">First Year Total</p>
                      <p className="text-3xl font-bold">
                        ${response.result.totalSummary.firstYearCost.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Adjustment Panel */}
              <AdjustmentPanel
                sessions={sessions}
                tokensPerSession={tokensPerSession}
                onSessionsChange={setSessions}
                onTokensChange={setTokensPerSession}
                baseMonthly={response.result.totalSummary.totalMonthlyCost}
                setupCost={response.result.totalSummary.totalSetupCost}
              />

              {/* Recommendations */}
              {response.result.totalSummary.recommendations.length > 0 && (
                <Card className="border-blue-200 bg-blue-50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-blue-600" />
                      Recommendations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {response.result.totalSummary.recommendations.map(
                        (rec, idx) => (
                          <li key={idx} className="flex gap-3 text-gray-700">
                            <span className="text-blue-600 font-bold">
                              •
                            </span>
                            <span>{rec}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={handleExportPDF}
                  variant="outline"
                  className="border-blue-200 text-blue-600 hover:bg-blue-50"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Summary
                </Button>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-blue-200 text-blue-600 hover:bg-blue-50"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  New Calculation
                </Button>
              </div>
            </div>
          )}

          {/* Pricing Reference */}
          {!response && <PricingReference />}

          {/* Footer spacing */}
          <div className="py-8" />
        </div>
      </div>
    </div>
  )
}
