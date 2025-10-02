import React from 'react';

interface VideoPlayerProps {
  src: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div>
      <video controls src={src} style={{ width: '100%' }} />
    </div>
  );
};

export default VideoPlayer;