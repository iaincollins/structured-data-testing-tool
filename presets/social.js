import { Facebook } from './facebook.js'
import { Twitter } from './twitter.js'

// This is a simple preset, that shows how to combine two separate presets
const SocialMedia = {
  name: 'SocialMedia',
  description: 'Suggested markup for integration with social media sites',
  presets: [
    Facebook,
    Twitter
  ]
}

export {
  SocialMedia
}

export default { SocialMedia }