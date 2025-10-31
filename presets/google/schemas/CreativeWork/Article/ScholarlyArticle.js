import { _simpleArticlePrototype } from '../Article.js'

const ScholarlyArticle = {
  ..._simpleArticlePrototype('ScholarlyArticle'),
  description: 'A scholarly article.'
}

const MedicalScholarlyArticle = {
  ..._simpleArticlePrototype('MedicalScholarlyArticle'),
  description: 'A scholarly article in the medical domain.'
}

export {
  ScholarlyArticle,
  MedicalScholarlyArticle
}

export default {
  ScholarlyArticle,
  MedicalScholarlyArticle
}
