---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14868bf61e47ea6ec86c631b0b5aa5b4a0c5131f11c32f68efe6758f8f968c23
title: Answers Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/answers/apex-classes-answers.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-answers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f5efd0aed76cae1b370fa9b6ece42fe9ecf5299464811211741222c97eefc57
products:
  - Salesforce Platform
---

# Answers Class

Represents zone answers.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

Answers is a feature that enables users to ask questions and have zone members post replies. Members can then vote on the helpfulness of each reply, and the person who asked the question can mark one reply as the best answer.

For more information on answers, see “Answers Overview” in the Salesforce online help.

## Example

The following example finds questions in an internal zone that have similar titles as a new question:


```apex
public with sharing class FindSimilarQuestionController {

   public static void test() {
   // Instantiate a new question 
   Question question = new Question ();

   // Specify a title for the new question
   question.title = 'How much vacation time do full-time employees get?';

   // Specify the communityID (INTERNAL_COMMUNITY) in which to find similar questions. 
   Community community = [ SELECT Id FROM Community WHERE Name = 'INTERNAL_COMMUNITY'  WITH USER_MODE];

   question.communityId = community.id;

   ID[] results = Answers.findSimilar(question);
   }
}

```

The following example marks a reply as the best reply:


```apex
ID questionId = [SELECT Id FROM Question WHERE Title = 'Testing setBestReplyId' WITH USER_MODE LIMIT 1].Id;
ID replyID = [SELECT Id FROM Reply WHERE QuestionId = :questionId WITH USER_MODE LIMIT 1].Id;
Answers.setBestReply(questionId,replyId);

```

## Answers Methods

The following are methods for `Answers`. All methods are static.

-   **[findSimilar(yourQuestion)](#findsimilaryourquestion)**  


    Returns a list of similar questions based on the title of the specified question.

-   **[setBestReply(questionId, replyId)](#setbestreplyquestionid-replyid)**  


    Sets the specified reply for the specified question as the best reply. Because a question can have multiple replies, setting the best reply helps users quickly identify the reply that contains the most helpful information.


### findSimilar(yourQuestion)

Returns a list of similar questions based on the title of the specified question.

#### Signature

`public static ID[] findSimilar(Question yourQuestion)`



#### Parameters

-   **_yourQuestion_**:

    Type: Question


#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/references/id/apex-methods-system-id.md#id-class)[]

#### Usage

Each `findSimilar` call counts against the SOSL statements governor limit allowed for the process.

### setBestReply(questionId, replyId)

Sets the specified reply for the specified question as the best reply. Because a question can have multiple replies, setting the best reply helps users quickly identify the reply that contains the most helpful information.

#### Signature

`public static Void setBestReply(String questionId, String replyId)`



#### Parameters

-   **_questionId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

-   **_replyId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

