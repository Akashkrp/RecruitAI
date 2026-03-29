import * as React from 'react'
import { Button } from "@/components/common/Button"
import { Badge } from "@/components/common/Badge"
import { Avatar } from "@/components/common/Avatar"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/common/Card"
import { Input } from "@/components/common/Input"
import { Textarea } from "@/components/common/Textarea"
import { ProgressBar } from "@/components/common/ProgressBar"
import { Skeleton } from "@/components/common/Skeleton"
import { PageHeader } from "@/components/common/PageHeader"

export function ComponentPlayground() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8 md:p-12 lg:max-w-7xl mx-auto space-y-16">
      
      <PageHeader 
        title="Design System Foundation" 
        subtitle="Isolated playground for testing and verifying all common UI components before composing pages."
        label="DEV ENVIRONMENT"
      />

      {/* Buttons */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Buttons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button variant="primary">Primary Button</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost Button</Button>
          <Button variant="danger">Danger Action</Button>
          <Button variant="success">Success Action</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </section>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Badges</h2>
        <div className="flex flex-wrap gap-4">
          <Badge variant="slate">Slate Badge</Badge>
          <Badge variant="blue">New Candidate</Badge>
          <Badge variant="green">Hired</Badge>
          <Badge variant="amber">Interviewing</Badge>
          <Badge variant="red">Rejected</Badge>
        </div>
      </section>

      {/* Avatars */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Avatars</h2>
        <div className="flex flex-wrap gap-6 items-end">
          <Avatar fallback="SM" size="sm" />
          <Avatar fallback="JD" size="default" />
          <Avatar fallback="AW" size="lg" />
          <Avatar src="https://github.com/shadcn.png" fallback="CN" size="lg" />
        </div>
      </section>

      {/* Form Controls */}
      <section className="space-y-4 max-w-md">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Forms</h2>
        <div className="space-y-4">
          <Input placeholder="Candidate Name..." />
          <Input placeholder="Disabled Input" disabled />
          <Textarea placeholder="Add interview notes here..." />
        </div>
      </section>

      {/* Progress & Feedback */}
      <section className="space-y-4 max-w-md">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Progress & Loading</h2>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm font-medium mb-2">
              <span>Match Score</span>
              <span>85%</span>
            </div>
            <ProgressBar value={85} />
          </div>
          <div>
            <div className="flex justify-between text-sm font-medium mb-2">
              <span>Interview Stage</span>
              <span>30%</span>
            </div>
            <ProgressBar value={30} indicatorClassName="bg-amber-500" />
          </div>
          <div className="space-y-2 mt-8">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Cards</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Standard Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500 text-sm">Cards provide flexible containers for complex UI groupings like candidate profiles or specific application settings.</p>
            </CardContent>
          </Card>
        </div>
      </section>

    </div>
  )
}
