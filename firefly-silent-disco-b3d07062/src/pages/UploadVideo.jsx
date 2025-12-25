import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Upload, CheckCircle, Loader2 } from 'lucide-react';

export default function UploadVideo() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadSuccess(false);

    try {
      // Upload the video file
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setVideoUrl(file_url);

      // Check if settings record exists
      const settings = await base44.entities.Settings.list();
      
      if (settings.length > 0) {
        // Update existing settings
        await base44.entities.Settings.update(settings[0].id, {
          hero_video_url: file_url
        });
      } else {
        // Create new settings record
        await base44.entities.Settings.create({
          setting_key: 'hero_video',
          hero_video_url: file_url
        });
      }

      setUploadSuccess(true);
    } catch (error) {
      alert('Upload failed: ' + error.message);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-white mb-4">
            Upload Hero Video
          </h1>
          <p className="text-slate-400">
            Upload a video file to replace the YouTube background in the hero section
          </p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12">
          {!uploadSuccess ? (
            <div className="space-y-6">
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-xl p-12 cursor-pointer hover:border-amber-500 transition-colors">
                <input
                  type="file"
                  accept="video/*,image/gif"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                  className="hidden"
                />
                {isUploading ? (
                  <Loader2 className="w-12 h-12 text-amber-400 animate-spin mb-4" />
                ) : (
                  <Upload className="w-12 h-12 text-slate-400 mb-4" />
                )}
                <p className="text-white font-light mb-2">
                  {isUploading ? 'Uploading...' : 'Click to upload video or GIF'}
                </p>
                <p className="text-slate-500 text-sm">
                  MP4, MOV, GIF, or any video format
                </p>
              </label>
            </div>
          ) : (
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
              <h3 className="text-2xl font-light text-white mb-4">
                Video Uploaded Successfully!
              </h3>
              <p className="text-slate-400 mb-6">
                The hero section will now use your uploaded video
              </p>
              <Button
                onClick={() => setUploadSuccess(false)}
                variant="outline"
                className="border-slate-700 text-white hover:border-amber-500"
              >
                Upload Another Video
              </Button>
            </div>
          )}
        </div>

        {videoUrl && (
          <div className="mt-6 text-center">
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-400 hover:text-amber-300 text-sm"
            >
              View uploaded video
            </a>
          </div>
        )}
      </div>
    </div>
  );
}