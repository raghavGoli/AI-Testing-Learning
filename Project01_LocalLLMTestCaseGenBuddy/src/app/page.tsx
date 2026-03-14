"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SparklesIcon, FileUp, Settings2, Download, RefreshCcw, Loader2, CheckCircle2, XCircle, Plug } from "lucide-react";
import { toast } from "sonner";
import { parseMarkdownTable, TestCaseRow } from "@/lib/parse-markdown-table";
import * as XLSX from "xlsx";

export default function Home() {
  const [requirements, setRequirements] = useState("");
  const [provider, setProvider] = useState<string>("ollama");
  const [model, setModel] = useState<string>("llama3");
  const [apiKey, setApiKey] = useState("");
  const [baseUrl, setBaseUrl] = useState("http://localhost:11434/v1");
  const [isGenerating, setIsGenerating] = useState(false);
  const [testCases, setTestCases] = useState<TestCaseRow[]>([]);

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [tempProvider, setTempProvider] = useState(provider);
  const [tempModel, setTempModel] = useState(model);
  const [tempApiKey, setTempApiKey] = useState(apiKey);
  const [tempBaseUrl, setTempBaseUrl] = useState(baseUrl);
  const [isTesting, setIsTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [connectionMessage, setConnectionMessage] = useState('');

  // Model options per provider
  const modelOptions: Record<string, { value: string; label: string }[]> = {
    ollama: [
      { value: 'llama3', label: 'Llama 3' },
      { value: 'llama3.1', label: 'Llama 3.1' },
      { value: 'llama3.2', label: 'Llama 3.2' },
      { value: 'mistral', label: 'Mistral' },
      { value: 'mixtral', label: 'Mixtral' },
      { value: 'codellama', label: 'Code Llama' },
      { value: 'gemma2', label: 'Gemma 2' },
      { value: 'phi3', label: 'Phi-3' },
      { value: 'qwen2.5', label: 'Qwen 2.5' },
    ],
    lmstudio: [
      { value: 'llama3', label: 'Llama 3' },
      { value: 'llama3.1', label: 'Llama 3.1' },
      { value: 'mistral', label: 'Mistral' },
      { value: 'mixtral', label: 'Mixtral' },
      { value: 'codellama', label: 'Code Llama' },
      { value: 'phi3', label: 'Phi-3' },
      { value: 'gemma-3-4b', label: 'Gemma 3 4B' },
    ],
    groq: [
      { value: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B' },
      { value: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B Instant' },
      { value: 'mixtral-8x7b-32768', label: 'Mixtral 8x7B' },
      { value: 'gemma2-9b-it', label: 'Gemma 2 9B' },
    ],
    openai: [
      { value: 'gpt-4o', label: 'GPT-4o' },
      { value: 'gpt-4o-mini', label: 'GPT-4o Mini' },
      { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
      { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    ],
    anthropic: [
      { value: 'claude-sonnet-4-20250514', label: 'Claude Sonnet 4' },
      { value: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet' },
      { value: 'claude-3-haiku-20240307', label: 'Claude 3 Haiku' },
      { value: 'claude-3-opus-20240229', label: 'Claude 3 Opus' },
    ],
  };

  const handleDialogOpen = (open: boolean) => {
    if (open) {
      setTempProvider(provider);
      setTempModel(model);
      setTempApiKey(apiKey);
      setTempBaseUrl(baseUrl);
      setConnectionStatus('idle');
      setConnectionMessage('');
    }
    setDialogOpen(open);
  };

  const handleProviderChange = (v: string | null) => {
    if (!v) return;
    setTempProvider(v);
    setConnectionStatus('idle');
    // Auto-select first model of the new provider
    const models = modelOptions[v];
    if (models && models.length > 0) {
      setTempModel(models[0].value);
    }
  };

  const handleSaveSettings = () => {
    setProvider(tempProvider);
    setModel(tempModel);
    setApiKey(tempApiKey);
    setBaseUrl(tempBaseUrl);
    setDialogOpen(false);
    toast.success('LLM settings saved.');
  };

  const handleCancelSettings = () => {
    setDialogOpen(false);
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    setConnectionStatus('idle');
    setConnectionMessage('');
    try {
      const res = await fetch('/api/test-connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: tempProvider,
          model: tempModel,
          apiKey: tempApiKey,
          baseUrl: tempBaseUrl,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setConnectionStatus('success');
        setConnectionMessage(data.message);
        toast.success(data.message);
      } else {
        setConnectionStatus('error');
        setConnectionMessage(data.error);
        toast.error(data.error);
      }
    } catch (err: any) {
      setConnectionStatus('error');
      setConnectionMessage(err.message || 'Connection test failed.');
      toast.error(err.message || 'Connection test failed.');
    } finally {
      setIsTesting(false);
    }
  };

  const handleGenerate = async () => {
    if (!requirements.trim()) {
      toast.error("Please enter some requirements first.");
      return;
    }

    setIsGenerating(true);
    setTestCases([]);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          provider,
          model,
          requirements,
          apiKey,
          baseUrl
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      const parsed = parseMarkdownTable(data.result);
      if (parsed.length === 0) {
        throw new Error("Failed to parse LLM response into a valid table format.");
      }

      setTestCases(parsed);
      toast.success("Test cases generated successfully!");

    } catch (error: any) {
      toast.error(error.message || "An unexpected error occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  const exportToExcel = () => {
    if (testCases.length === 0) return;

    const mapped = testCases.map(tc => ({
      "Issue Type": tc.issueType,
      "Summary": tc.summary,
      "Description": tc.description,
      "Preconditions": tc.preconditions,
      "Steps to Reproduce": tc.steps,
      "Expected Result": tc.expectedResult,
      "Priority": tc.priority,
      "Labels": tc.labels
    }));

    const worksheet = XLSX.utils.json_to_sheet(mapped);
    // Auto-size columns
    const colWidths = Object.keys(mapped[0]).map(key => ({
      wch: Math.max(key.length, ...mapped.map(row => String((row as any)[key] || '').length).slice(0, 5)) + 2
    }));
    worksheet['!cols'] = colWidths;

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Test Cases");

    // Use a more robust Blob-based download to prevent "temp file" issues
    const wbout = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "JIRA_Test_Cases.xlsx";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 0);

    toast.success("Excel file downloaded.");
  };

  const exportToJIRACsv = () => {
    if (testCases.length === 0) return;

    const mapped = testCases.map(tc => ({
      "Issue Type": tc.issueType,
      "Summary": tc.summary,
      "Description": tc.description,
      "Precondition": tc.preconditions,
      "Step": tc.steps,
      "Expected Result": tc.expectedResult,
      "Priority": tc.priority,
      "Labels": tc.labels
    }));

    const worksheet = XLSX.utils.json_to_sheet(mapped);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Test Cases");

    // Robust CSV download
    const csvContent = XLSX.write(workbook, { bookType: 'csv', type: 'string' });
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "JIRA_Test_Cases.csv";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }, 0);

    toast.success("CSV file downloaded.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-slate-50 to-fuchsia-50 dark:from-slate-950 dark:via-indigo-950/20 dark:to-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-200 dark:selection:bg-indigo-900/50">

      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-indigo-100/50 dark:border-white/5 bg-white/70 dark:bg-black/40 backdrop-blur-xl sticky top-0 z-10 w-full shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/20">
            <SparklesIcon className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-500 dark:from-indigo-400 dark:to-pink-400">
            Local LLM Test Case Buddy
          </h1>
        </div>

        {/* Settings Dialog */}
        <Dialog open={dialogOpen} onOpenChange={handleDialogOpen}>
          <DialogTrigger
            render={<button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground h-8 px-3 cursor-pointer transition-colors" />}
          >
            <Settings2 className="w-4 h-4" />
            LLM Settings
          </DialogTrigger>
          <DialogContent className="sm:max-w-[480px]">
            <DialogHeader>
              <DialogTitle>LLM Configuration</DialogTitle>
              <DialogDescription>
                Configure the LLM provider and parameters here. For local models, use Ollama or LM Studio.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="provider">Provider</Label>
                <Select value={tempProvider} onValueChange={handleProviderChange}>
                  <SelectTrigger id="provider">
                    <SelectValue placeholder="Select provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ollama">Ollama (Local)</SelectItem>
                    <SelectItem value="lmstudio">LM Studio (Local)</SelectItem>
                    <SelectItem value="groq">Groq (Cloud)</SelectItem>
                    <SelectItem value="openai">OpenAI (Cloud)</SelectItem>
                    <SelectItem value="anthropic">Anthropic (Cloud)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="model">Model Name</Label>
                <Select value={tempModel} onValueChange={(v) => v && setTempModel(v)}>
                  <SelectTrigger id="model">
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent>
                    {(modelOptions[tempProvider] || []).map((m) => (
                      <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {(tempProvider === "ollama" || tempProvider === "lmstudio") && (
                <div className="grid gap-2">
                  <Label htmlFor="baseUrl">Base URL</Label>
                  <Input
                    id="baseUrl"
                    value={tempBaseUrl}
                    onChange={(e: any) => setTempBaseUrl(e.target.value)}
                    placeholder="http://localhost:11434/v1"
                  />
                </div>
              )}
              <div className="grid gap-2">
                <Label htmlFor="apikey">API Key {['ollama', 'lmstudio'].includes(tempProvider) && <span className="text-xs text-slate-400 font-normal">(Optional for Local)</span>}</Label>
                <Input
                  id="apikey"
                  type="password"
                  value={tempApiKey}
                  onChange={(e: any) => setTempApiKey(e.target.value)}
                  placeholder="Enter strictly confidential API key"
                />
              </div>

              {/* Connection Status Feedback */}
              {connectionStatus !== 'idle' && (
                <div className={"flex items-center gap-2 px-3 py-2 rounded-lg text-sm " + (connectionStatus === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800' : 'bg-red-50 text-red-700 border border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800')}>
                  {connectionStatus === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                  <span className="line-clamp-2">{connectionMessage}</span>
                </div>
              )}
            </div>
            <DialogFooter className="flex flex-col sm:flex-row gap-2">
              <Button
                variant="outline"
                onClick={handleTestConnection}
                disabled={isTesting}
                className="gap-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-900/30"
              >
                {isTesting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plug className="w-4 h-4" />}
                {isTesting ? 'Testing...' : 'Test Connection'}
              </Button>
              <div className="flex gap-2 ml-auto">
                <Button variant="ghost" onClick={handleCancelSettings}>
                  Cancel
                </Button>
                <Button onClick={handleSaveSettings} className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-md">
                  Save
                </Button>
              </div>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full p-4 lg:p-6 flex flex-col gap-6">

        {/* Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full h-[calc(100vh-140px)]">

          {/* Input Panel */}
          <Card className="lg:col-span-3 border-white/40 shadow-2xl shadow-indigo-100/40 dark:border-white/10 dark:shadow-none flex flex-col h-full bg-white/60 dark:bg-black/40 backdrop-blur-md rounded-2xl overflow-hidden">
            <CardHeader className="py-5 bg-white/40 dark:bg-white/5 border-b border-white/20 dark:border-white/5">
              <CardTitle className="text-lg font-bold tracking-tight">Requirements</CardTitle>
              <CardDescription className="text-slate-500 dark:text-slate-400">Paste PRD or unformatted features here.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-4">
              <Textarea
                value={requirements}
                onChange={(e: any) => setRequirements(e.target.value)}
                placeholder="e.g. As a user, I want to login with my email so I can..."
                className="flex-1 min-h-[300px] resize-none border-indigo-100/50 focus-visible:ring-purple-500 bg-white/80 dark:bg-black/20 dark:border-white/10 mb-4 rounded-xl shadow-inner text-base leading-relaxed"
              />
            </CardContent>
            <CardFooter className="border-t border-indigo-50/50 dark:border-white/5 p-4 flex-col gap-3 bg-white/40 dark:bg-black/20">
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !requirements.trim()}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all active:scale-[0.98] h-11 rounded-xl"
              >
                {isGenerating ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <SparklesIcon className="w-4 h-4 mr-2" />
                )}
                {isGenerating ? "Generating..." : "Generate Test Cases"}
              </Button>
            </CardFooter>
          </Card>

          {/* Output Panel (Tabular Preview) */}
          <Card className="lg:col-span-9 border-white/40 shadow-2xl shadow-indigo-100/40 dark:border-white/10 dark:shadow-none flex flex-col h-full bg-white/60 dark:bg-black/40 backdrop-blur-md rounded-2xl overflow-hidden">
            <CardHeader className="bg-white/40 dark:bg-white/5 border-b border-white/20 dark:border-white/5 py-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-lg font-bold tracking-tight">Generated JIRA Formatted Test Cases</CardTitle>
                  <CardDescription className="text-slate-500 dark:text-slate-400">Preview and edit inline before exporting to JIRA CSV or Excel.</CardDescription>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" size="sm" onClick={exportToJIRACsv} disabled={testCases.length === 0} className="flex-1 sm:flex-none border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:border-indigo-900 dark:text-indigo-300 dark:hover:bg-indigo-900/30 rounded-lg">
                    <Download className="w-4 h-4 mr-2" />
                    CSV (JIRA)
                  </Button>
                  <Button variant="default" size="sm" onClick={exportToExcel} disabled={testCases.length === 0} className="bg-emerald-600 hover:bg-emerald-700 text-white flex-1 sm:flex-none shadow-md shadow-emerald-500/20 rounded-lg">
                    <Download className="w-4 h-4 mr-2" />
                    Excel
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0 relative min-h-0 bg-white/50 dark:bg-black/50">
              {testCases.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-100 to-purple-100 dark:from-indigo-900/40 dark:to-purple-900/40 flex items-center justify-center text-indigo-500 dark:text-indigo-400 mb-6 shadow-inner">
                    {isGenerating ? <Loader2 className="w-8 h-8 animate-spin text-purple-600 dark:text-purple-400" /> : <RefreshCcw className="w-8 h-8 opacity-70" />}
                  </div>
                  <p className="text-slate-500 font-medium">
                    {isGenerating ? "Analyzing requirements and applying strict heuristics..." : "No test cases generated yet."}
                  </p>
                  {!isGenerating && (
                    <p className="text-sm text-slate-400 max-w-sm mt-2">
                      Enter your requirements on the left and hit generate to see comprehensive functional, non-functional, security, and performance schemas.
                    </p>
                  )}
                </div>
              ) : (
                <div className="h-full w-full relative flex flex-col">
                  {/* Outer div to bound the scrolling area exactly to the card content */}
                  <div className="absolute inset-0 overflow-auto custom-scrollbar">
                    <Table className="w-full relative min-w-[1400px]">
                      <TableHeader className="sticky top-0 z-20 bg-slate-100/95 dark:bg-slate-900/95 backdrop-blur-sm shadow-sm">
                        <TableRow className="border-b border-slate-200 dark:border-slate-700/50 hover:bg-transparent">
                          <TableHead className="w-[120px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs sticky left-0 z-20 bg-slate-100/95 dark:bg-slate-900/95">Issue Type</TableHead>
                          <TableHead className="w-[200px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Summary</TableHead>
                          <TableHead className="w-[300px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Description</TableHead>
                          <TableHead className="w-[200px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Preconditions</TableHead>
                          <TableHead className="w-[300px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Steps</TableHead>
                          <TableHead className="w-[200px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Expected Result</TableHead>
                          <TableHead className="w-[120px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Priority</TableHead>
                          <TableHead className="w-[150px] font-bold text-slate-800 dark:text-slate-200 tracking-wider uppercase text-xs">Labels</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {testCases.map((tc, idx) => (
                          <TableRow key={idx} className="hover:bg-indigo-50/50 dark:hover:bg-indigo-900/20 transition-colors group">
                            <TableCell className="font-medium align-top bg-white/50 dark:bg-black/20 group-hover:bg-indigo-50/80 dark:group-hover:bg-indigo-900/40 sticky left-0 z-10 border-r border-slate-100 dark:border-slate-800/50 transition-colors">
                              <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 shadow-sm dark:bg-blue-900/50 dark:text-blue-300">
                                {tc.issueType}
                              </span>
                            </TableCell>
                            <TableCell className="text-sm font-medium text-slate-700 dark:text-slate-200 align-top leading-relaxed">
                              {tc.summary}
                            </TableCell>
                            <TableCell className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 align-top whitespace-pre-wrap break-words">
                              {tc.description}
                            </TableCell>
                            <TableCell className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 align-top">
                              {tc.preconditions}
                            </TableCell>
                            <TableCell className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 align-top whitespace-pre-line break-words pl-6 relative">
                              {/* Add bullet points if steps are newline separated */}
                              <ul className="list-decimal list-outside m-0 p-0 pl-1 space-y-1">
                                {tc.steps.split(/<br>|\\n|\n/).filter(s => s.trim() !== '').map((step, i) => (
                                  <li key={i}>{step.replace(/^[0-9]+[\.\)]\s*/, '')}</li>
                                ))}
                              </ul>
                            </TableCell>
                            <TableCell className="text-sm leading-relaxed text-emerald-700 dark:text-emerald-400 font-medium align-top break-words bg-emerald-50/30 dark:bg-emerald-900/10">
                              {tc.expectedResult}
                            </TableCell>
                            <TableCell className="align-top">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider shadow-sm ${tc.priority.toLowerCase().includes('high') ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/50 dark:text-rose-300' : tc.priority.toLowerCase().includes('medium') ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
                                {tc.priority}
                              </span>
                            </TableCell>
                            <TableCell className="text-xs font-mono text-slate-500 bg-slate-50 dark:bg-slate-800/30 rounded px-2 py-1 align-top m-2 inline-block">
                              {tc.labels}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main >
    </div >
  );
}
