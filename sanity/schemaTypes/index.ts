import { type SchemaTypeDefinition } from 'sanity'
import {studentType} from './studentType'
import {moduleType} from './moduleType'
import {instructorType} from './instructorType'
import {blockContent} from './blockContent'
import {courseType} from './courseType'
import {categoryType} from './categoryType'
import {lessonType} from './lessonType'
import {lessonCompletionType} from './lessonCompletionType'
import {enrollmentType} from './enrollmentType'
export const schema: { types: SchemaTypeDefinition[] } = {
  types: [studentType, moduleType, instructorType, blockContent, courseType, categoryType, lessonType, lessonCompletionType, enrollmentType],
}
