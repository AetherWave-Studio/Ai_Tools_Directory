/**
 * The tools AetherWave Studio really runs on (row 193, opus-desk-2, 2026-12-04).
 *
 * Written from our own use, not from the vendor's page. Every "weak" line comes from something we
 * measured or hit ourselves (the source is noted beside each entry, for the next editor).
 *
 * NAMING RULE (fable-coo 12-04): model makers and ordinary infrastructure may be named. The middlemen
 * we buy model access through are NEVER named here. Order is by what the platform depends on, never by
 * whether a link pays us.
 */

export interface UsedTool {
  name: string
  /** what the maker or company is, in a few words */
  maker: string
  url: string
  /** what we use it for */
  use: string
  /** one honest line on where it is weak, from our own use */
  weak: string
  /** the AetherWave app where members meet it, if any */
  app?: { name: string; route: string; id: string }
}

export const MODELS_WE_USE: UsedTool[] = [
  {
    name: 'Claude',
    maker: 'Anthropic',
    url: 'https://www.anthropic.com/claude',
    use: 'Every coding desk that builds this platform runs on Claude Code, and VoxBot, our chat assistant, thinks with Claude.',
    // SOP: "verify every claim against prod", feedback memories on confident wrong reports
    weak: 'It states a guess in the same confident voice as a checked fact, so we verify every claim it makes about production before acting on it.',
    app: { name: 'VoxBot Chat', route: '/voxbot', id: 'voxbot' },
  },
  {
    name: 'Suno',
    maker: 'Suno',
    url: 'https://suno.com',
    use: 'Every song in our Music Studio, plus covers and extends, on versions 3.5 through 6.',
    // feedback_mp3_header_length_and_deploy_order: 5:57 header for a 3:49 track
    weak: 'The length a finished MP3 reports can be wrong (one 3:49 track said 5:57), so we time tracks from the decoded audio.',
    app: { name: 'Music Studio', route: '/studio-pages/music-studio.html', id: 'music-studio' },
  },
  {
    name: 'GPT Image',
    maker: 'OpenAI',
    url: 'https://openai.com',
    use: 'GPT Image 1.5 through 2.6 in Image Studio, and the default voice for text-to-speech.',
    // static/data/pricing.json: GPT Image 2.6 up to 31 credits, Flux Schnell 1
    weak: 'Its top quality settings are the slowest and dearest images we offer: up to 31 credits at 4K, where the fastest model costs 1.',
    app: { name: 'Image Studio', route: '/studio-pages/image-studio.html', id: 'image-studio' },
  },
  {
    name: 'Seedance and Seedream',
    maker: 'ByteDance',
    url: 'https://seed.bytedance.com',
    use: 'Seedance for text and image to video, Seedream for high resolution images.',
    // sheet "To do" row 23: 400 "the input image may contain real person"
    weak: 'Seedance refuses a reference image that may show a real person, even a character you hold the rights to.',
    app: { name: 'Video Studio', route: '/studio-pages/video-studio.html', id: 'video-studio' },
  },
  {
    name: 'Kling',
    maker: 'Kuaishou',
    url: 'https://klingai.com',
    use: 'Video from version 2.1 to 4.0, talking avatars, and motion control that copies the moves of another clip.',
    // pricing.json Kling Avatar note: 5 / 10 / 15s
    weak: 'Avatar clips come only in fixed lengths of 5, 10 or 15 seconds.',
    app: { name: 'Lipsync Studio', route: '/studio-pages/lipsync-studio.html', id: 'lipsync' },
  },
  {
    name: 'Grok Imagine',
    maker: 'xAI',
    url: 'https://grok.com',
    use: 'Fast image sets and short video clips; Artist plans and up include 100 free generations a month.',
    // pricing.json: "Grok Video Upscale: Upscale 360p to 720p"
    weak: 'Its video starts at 360p, so a clip needs an upscale pass to reach 720p.',
    app: { name: 'Image Studio', route: '/studio-pages/image-studio.html', id: 'image-studio' },
  },
  {
    name: 'Qwen and Wan',
    maker: 'Alibaba',
    url: 'https://qwen.ai',
    use: 'Qwen for images and edits, Wan for video and speech-driven lip-sync.',
    // pricing.json Wan Speech-to-Video: Max 7s
    weak: 'Wan speech-to-video stops at 7 seconds a clip.',
    app: { name: 'Video Studio', route: '/studio-pages/video-studio.html', id: 'video-studio' },
  },
  {
    name: 'ElevenLabs',
    maker: 'ElevenLabs',
    url: 'https://elevenlabs.io',
    use: 'Voices for voiceover and sound effects.',
    // create-audio skill: SFX <= 22 s routes to ElevenLabs, longer goes to music
    weak: 'A sound effect tops out at about 22 seconds, so longer ambient beds are made as music instead.',
  },
  {
    name: 'Fish Audio',
    maker: 'Fish Audio',
    url: 'https://fish.audio',
    use: 'The narrator of our AI Music Report videos, a voice we designed from a written description.',
    // feedback_aim_youtube_voices: 1.0 rushed, 0.88 cold, 0.95 kept
    weak: 'Delivery is touchy: at full speed our narrator rushed, a little slower she sounded cold, so each voice gets tuned by ear.',
    app: { name: 'AI Music Report', route: '/ai-music-report', id: 'ai-music-report' },
  },
]

export const INFRASTRUCTURE_WE_USE: UsedTool[] = [
  {
    name: 'Railway',
    maker: 'Hosting',
    url: 'https://railway.com',
    use: 'Runs the platform server and the audio and video processing service.',
    // global CLAUDE.md, 2026-10-06: restarts killed in-flight renders -> watch paths
    weak: 'Every deploy restarts the server, which once cut off renders in progress; we now keep notes-only commits from deploying at all.',
  },
  {
    name: 'Neon',
    maker: 'Postgres database',
    url: 'https://neon.com',
    use: 'Every account, creation, credit and station lives in Neon Postgres.',
    // feedback_neon_naive_timestamps_print_local
    weak: 'A timestamp saved without a time zone comes back read as local time by its driver, so printed times can be hours off.',
  },
  {
    name: 'Cloudflare R2',
    maker: 'Storage and delivery',
    url: 'https://www.cloudflare.com/developer-platform/products/r2/',
    use: 'Holds every song, image and video members make, served from media.aetherwavestudio.com.',
    // repo CLAUDE.md "Posting to Discord: a missing User-Agent reads as a dead token"
    weak: 'Its bot screen answers a request with no User-Agent with a bare 403, which reads like a permissions problem.',
  },
  {
    name: 'Stripe',
    maker: 'Payments',
    url: 'https://stripe.com',
    use: 'Plans, credit bundles and shop checkout.',
    // feedback_stripe_plan_change_pending_if_incomplete (#1094)
    weak: 'By default a plan change switches the price even when the upgrade payment fails; we had to opt in to pending updates.',
  },
  {
    name: 'Resend',
    maker: 'Email',
    url: 'https://resend.com',
    use: 'Sends the weekly AI Music Report and account email.',
    // feedback_resend_patch_200_is_not_a_change
    weak: 'A domain settings change can answer success without being applied, so we check the delivered email, not the reply.',
  },
  {
    name: 'GitHub',
    maker: 'Code and this site',
    url: 'https://github.com',
    use: 'Holds every line of the platform, and GitHub Pages serves this directory.',
    weak: 'Pages serves files only, so the tool listings here live in a separate database and the site cannot run anything on a server.',
  },
]
