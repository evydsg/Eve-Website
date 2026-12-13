import { useState } from 'react';

const handle = '@eve.guenda';
const profileUrl = `https://www.tiktok.com/${handle}`;
const featuredVideoId = '7565625106928618808';
const featuredVideoUrl = `${profileUrl}/video/${featuredVideoId}`;
const featuredPlayerUrl = `https://www.tiktok.com/player/v1/${featuredVideoId}?autoplay=0`;

function Videos() {
  const [playerLoaded, setPlayerLoaded] = useState(false);

  return (
    <section className="videos" id="videos" data-theme="dark" aria-labelledby="tiktok-title">
      <div className="tiktok-card">
        <div className="tiktok-copy">
          <p className="tiktok-label">SHORT VIDEOS</p>
          <h2 className="tiktok-title" id="tiktok-title">Find me on TikTok</h2>
          <p className="tiktok-description">
            I share reflections on faith, everyday growth, and finding a little
            positivity along the way.
          </p>
          <div className="tiktok-actions">
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="tiktok-cta">
              Follow {handle}
            </a>
            <a
              href={featuredVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tiktok-video-link"
            >
              Watch directly on TikTok <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="tiktok-video-card">
          {playerLoaded ? (
            <iframe
              src={featuredPlayerUrl}
              title="Featured TikTok by Eve Guenda"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="tiktok-load"
              onClick={() => setPlayerLoaded(true)}
            >
              <span className="tiktok-play" aria-hidden="true">▶</span>
              <span>Load featured video</span>
              <span className="tiktok-video-note">Opens the TikTok player here</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default Videos;
