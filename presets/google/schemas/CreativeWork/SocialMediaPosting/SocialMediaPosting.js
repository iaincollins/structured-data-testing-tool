import { _simpleArticlePrototype } from '../Article.js'

const SocialMediaPosting = {
  ..._simpleArticlePrototype('SocialMediaPosting'),
  description: 'A post to a social media platform, including blog posts, tweets, Facebook posts, etc.'
}

export {
  SocialMediaPosting
}

export default { SocialMediaPosting }
