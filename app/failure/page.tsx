"use client"

import { XCircle } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"

export default function FailurePage() {
  return (
    <div className="flex min-h-[calc(100vh-theme(spacing.16))] items-center justify-center bg-gray-100 dark:bg-gray-950 p-4">
      <Card className="w-full max-w-md text-center min-h-[400px] flex flex-col justify-start pt-16">
        <CardHeader>
          <XCircle className="mx-auto h-20 w-20 text-red-500" />
          <CardTitle className="text-3xl font-bold text-red-600 dark:text-red-400 mt-6">Thanh toán thất bại!</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400"></CardDescription>
        </CardHeader>
        <CardContent></CardContent>
      </Card>
    </div>
  )
}
