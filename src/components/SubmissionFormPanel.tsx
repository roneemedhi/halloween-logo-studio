import { useRef } from 'react';
import { Link2, Type, ImagePlus, FileText, X, CheckCircle2 } from 'lucide-react';
import type { SubmissionForm } from '@/types';

const MAX_DESC = 500;

interface Props {
  form: SubmissionForm;
  onChange: (patch: Partial<SubmissionForm>) => void;
}

function isValidUrl(v: string) {
  if (!v.trim()) return true;
  try {
    new URL(v);
    return true;
  } catch {
    return false;
  }
}

export default function SubmissionFormPanel({ form, onChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const urlValid = isValidUrl(form.projectUrl);
  const descLen = form.description.length;
  const overLimit = descLen > MAX_DESC;

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange({ coverImageName: file.name, coverImagePreview: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="panel flex flex-col gap-5 p-5 sm:p-6">
      <div>
        <h2 className="font-display text-lg font-bold text-white">Official Submission Form</h2>
        <p className="text-xs text-gray-500">All fields are auto-saved to local storage.</p>
      </div>

      {/* Project Title */}
      <div>
        <label className="label-base" htmlFor="title">
          <span className="inline-flex items-center gap-1.5">
            <Type className="h-3.5 w-3.5" /> Project Title
          </span>
        </label>
        <input
          id="title"
          className="input-base"
          value={form.projectTitle}
          onChange={(e) => onChange({ projectTitle: e.target.value })}
          placeholder="Handshake Logo Takeover: ..."
        />
      </div>

      {/* Project URL */}
      <div>
        <label className="label-base" htmlFor="url">
          <span className="inline-flex items-center gap-1.5">
            <Link2 className="h-3.5 w-3.5" /> Project Link / URL
          </span>
        </label>
        <input
          id="url"
          className={`input-base ${!urlValid ? 'border-red-500/50 focus:border-red-500/60 focus:ring-red-500/30' : ''}`}
          value={form.projectUrl}
          onChange={(e) => onChange({ projectUrl: e.target.value })}
          placeholder="https://handshake.example.com/my-submission"
          type="url"
        />
        {!urlValid && (
          <p className="mt-1 text-[11px] text-red-400">Enter a valid URL including https://</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="label-base" htmlFor="desc">
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" /> Interactive Description
          </span>
        </label>
        <textarea
          id="desc"
          className={`input-base min-h-[120px] resize-y ${overLimit ? 'border-red-500/50 focus:border-red-500/60 focus:ring-red-500/30' : ''}`}
          value={form.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Detail the design principles and rationale behind your submission..."
          maxLength={MAX_DESC + 50}
        />
        <div className="mt-1 flex items-center justify-between text-[11px]">
          <span className="text-gray-500">Max 500 characters</span>
          <span className={`font-mono font-medium ${overLimit ? 'text-red-400' : descLen > MAX_DESC * 0.9 ? 'text-spook-amber' : 'text-gray-400'}`}>
            {descLen} / {MAX_DESC}
          </span>
        </div>
      </div>

      {/* Cover image */}
      <div>
        <label className="label-base">Project Cover Image</label>
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            onFile(e.dataTransfer.files?.[0]);
          }}
          onClick={() => fileRef.current?.click()}
          className="group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-ink-900/60 px-4 py-6 text-center transition-colors hover:border-neon-500/50 hover:bg-ink-700/50"
        >
          {form.coverImagePreview ? (
            <div className="flex w-full items-center gap-3">
              <img
                src={form.coverImagePreview}
                alt="cover preview"
                className="h-16 w-16 rounded-lg border border-white/10 object-cover"
              />
              <div className="flex-1 text-left">
                <p className="truncate text-sm text-gray-200">{form.coverImageName}</p>
                <p className="text-[11px] text-spook-green">Loaded · click to replace</p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onChange({ coverImageName: null, coverImagePreview: null });
                }}
                className="btn-ghost !px-2 !py-1.5"
                aria-label="Remove cover image"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-neon-500/15 text-neon-300 transition-transform group-hover:scale-110">
                <ImagePlus className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium text-gray-300">Drag & drop or click to upload</p>
              <p className="text-[11px] text-gray-500">PNG / JPG · 1200×630 recommended · max 5MB</p>
            </>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0] ?? undefined)}
          />
        </div>
        {form.coverImagePreview && (
          <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-spook-green">
            <CheckCircle2 className="h-3.5 w-3.5" /> Cover image attached
          </p>
        )}
      </div>
    </div>
  );
}
