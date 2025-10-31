import { _simpleArticlePrototype } from '../Article.js'

const DiscussionForumPosting = {
  ..._simpleArticlePrototype('DiscussionForumPosting'),
  description: 'A posting to a discussion forum.'
}

export {
  DiscussionForumPosting
}

export default { DiscussionForumPosting }
