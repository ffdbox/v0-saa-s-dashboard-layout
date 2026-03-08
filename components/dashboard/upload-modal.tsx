"use client"

import { useState, useCallback } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { 
  Upload, 
  X, 
  FileText, 
  Image, 
  Video, 
  CheckCircle2,
  Cloud
} from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface UploadedFile {
  id: string
  name: string
  size: string
  type: "image" | "video" | "document"
  progress: number
  status: "uploading" | "complete" | "error"
}

const mockFiles: UploadedFile[] = [
  { id: "1", name: "presentation.pdf", size: "2.4 MB", type: "document", progress: 100, status: "complete" },
  { id: "2", name: "hero-image.png", size: "4.8 MB", type: "image", progress: 75, status: "uploading" },
  { id: "3", name: "demo-video.mp4", size: "128 MB", type: "video", progress: 30, status: "uploading" },
]

const typeIcons = {
  image: Image,
  video: Video,
  document: FileText,
}

export function UploadModal({ open, onOpenChange }: UploadModalProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [files, setFiles] = useState<UploadedFile[]>(mockFiles)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    // Handle file drop
  }, [])

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-card-foreground">Upload Assets</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Drag and drop files or click to browse. Supports images, videos, and documents.
          </DialogDescription>
        </DialogHeader>

        {/* Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors",
            isDragging
              ? "border-primary bg-primary/5"
              : "border-border hover:border-muted-foreground/50"
          )}
        >
          <div className="flex size-12 items-center justify-center rounded-full bg-secondary">
            <Cloud className="size-6 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-card-foreground">
            Drop files here or click to browse
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            PNG, JPG, GIF, MP4, PDF up to 100MB
          </p>
          <Input
            type="file"
            multiple
            className="hidden"
            id="file-upload"
            accept="image/*,video/*,.pdf"
          />
          <Button
            variant="outline"
            className="mt-4 border-border"
            onClick={() => document.getElementById("file-upload")?.click()}
          >
            <Upload className="mr-2 size-4" />
            Browse Files
          </Button>
        </div>

        {/* Upload Queue */}
        {files.length > 0 && (
          <div className="mt-4 space-y-3">
            <p className="text-sm font-medium text-card-foreground">Uploading {files.length} files</p>
            <div className="max-h-48 space-y-2 overflow-y-auto">
              {files.map((file) => {
                const Icon = typeIcons[file.type]
                return (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 rounded-md border border-border bg-secondary/50 p-3"
                  >
                    <div className="flex size-9 items-center justify-center rounded bg-secondary">
                      <Icon className="size-4 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-medium text-card-foreground">
                          {file.name}
                        </p>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {file.size}
                        </span>
                      </div>
                      {file.status === "uploading" && (
                        <Progress value={file.progress} className="mt-2 h-1" />
                      )}
                      {file.status === "complete" && (
                        <div className="mt-1 flex items-center gap-1 text-xs text-chart-2">
                          <CheckCircle2 className="size-3" />
                          Complete
                        </div>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => removeFile(file.id)}
                      className="shrink-0 text-muted-foreground hover:text-card-foreground"
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="border-border">
            Cancel
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Upload All
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
