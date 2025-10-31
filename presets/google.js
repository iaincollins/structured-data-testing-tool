import { WebPage } from './google/schemas/CreativeWork/WebPage.js'
import { ClaimReview } from './google/schemas/ClaimReview.js'
import { Organization } from './google/schemas/Organization.js'

// Article schemas
import { Article } from './google/schemas/CreativeWork/Article.js'
import { NewsArticle, AnalysisNewsArticle, AskPublicNewsArticle, BackgroundNewsArticle, OpinionNewsArticle, ReportageNewsArticle, ReviewNewsArticle } from './google/schemas/CreativeWork/Article/NewsArticle.js'
import { AdvertiserContentArticle } from './google/schemas/CreativeWork/Article/AdvertiserContentArticle.js'
import { Report } from './google/schemas/CreativeWork/Article/Report.js'
import { TechArticle, APIReference } from './google/schemas/CreativeWork/Article/TechArticle.js'
import { SatiricalArticle } from './google/schemas/CreativeWork/Article/SatiricalArticle.js'
import { ScholarlyArticle, MedicalScholarlyArticle } from './google/schemas/CreativeWork/Article/ScholarlyArticle.js'

// SocialMediaPosting schemas
import { SocialMediaPosting } from './google/schemas/CreativeWork/SocialMediaPosting/SocialMediaPosting.js'
import { BlogPosting } from './google/schemas/CreativeWork/SocialMediaPosting/BlogPosting.js'
import { LiveBlogPosting } from './google/schemas/CreativeWork/SocialMediaPosting/BlogPosting/LiveBlogPosting.js'
import { DiscussionForumPosting } from './google/schemas/CreativeWork/SocialMediaPosting/DiscussionForumPosting.js'

const Google = {
  name: 'Google',
  description: 'Check for common markup used by Google',
  url: 'https://developers.google.com/search/docs/guides/intro-structured-data',
  presets: [
    WebPage,
    ClaimReview,
    Organization,
    // Article schemas
    Article,
    NewsArticle,
    AnalysisNewsArticle,
    AskPublicNewsArticle,
    BackgroundNewsArticle,
    OpinionNewsArticle,
    ReportageNewsArticle,
    ReviewNewsArticle,
    AdvertiserContentArticle,
    Report,
    TechArticle,
    APIReference,
    SatiricalArticle,
    ScholarlyArticle,
    MedicalScholarlyArticle,
    // SocialMediaPosting schemas
    SocialMediaPosting,
    BlogPosting,
    LiveBlogPosting,
    DiscussionForumPosting
  ]
}

export {
  Google
}

export default { Google }