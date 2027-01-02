---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fde7cd46d73e02879230fe081d96a9cd8f9057ca3d7900af7f118d858aa0091f
title: QuestionAndAnswers Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-questionandanswers-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-questionandanswers-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ede76c2f4e0a28911c5f5906d1f3fa788e4499db9f8a3e05987fe00a24b71325
products:
  - Salesforce Platform
---

# QuestionAndAnswers Class

Access question and answers suggestions.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

-   **[QuestionAndAnswers Methods](#questionandanswers-methods)**  


    These methods are for `QuestionAndAnswers`. All methods are static.


## QuestionAndAnswers Methods

These methods are for `QuestionAndAnswers`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[getSuggestions(communityId, q, subjectId, includeArticles, maxResults)](#getsuggestionscommunityid-q-subjectid-includearticles-maxresults)**  


    Get question and answers suggestions.

-   **[setTestGetSuggestions(communityId, q, subjectId, includeArticles, maxResults, result)](#settestgetsuggestionscommunityid-q-subjectid-includearticles-maxresults-result)**  


    Register a `ConnectApi.QuestionAndAnswersSuggestions` object to be returned when `getSuggestions` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[updateQuestionAndAnswers(communityId, feedElementId, questionAndAnswersCapability)](#updatequestionandanswerscommunityid-feedelementid-questionandanswerscapability)**  


    Choose or change the best answer for a question.


### `getSuggestions(communityId, q, subjectId, includeArticles, maxResults)`

Get question and answers suggestions.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.QuestionAndAnswersSuggestions getSuggestions(String communityId, String q, String subjectId, Boolean includeArticles, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _subjectId_

    - : Type: String

      Specify a subject ID to search only questions on that object. If the ID is a topic or a user, the ID is ignored.

- _includeArticles_

    - : Type: Boolean

      Specify `true` to include knowledge articles in the search results. To return only questions, specify `false`.

- _maxResults_

    - : Type: Integer

      The maximum number of results to return for each type of item. Possible values are 1–10. The default value is 5.

#### Return Value

Type: [`ConnectApi.QuestionAndAnswersSuggestions`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-question-and-answer-suggestion-collection.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetSuggestions(communityId, q, subjectId, includeArticles, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-questionandanswers-static-methods.md#settestgetsuggestionscommunityid-q-subjectid-includearticles-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetSuggestions(communityId, q, subjectId, includeArticles, maxResults, result)`

Register a `ConnectApi.QuestionAndAnswersSuggestions` object to be returned when `getSuggestions` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

32.0

#### Signature

`public static Void setTestGetSuggestions(String communityId, String q, String subjectId, Boolean includeArticles, Integer maxResults, ConnectApi.QuestionAndAnswersSuggestions result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _subjectId_

    - : Type: String

      Specify a subject ID to search only questions on that object. If the ID is a topic or a user, the ID is ignored.

- _includeArticles_

    - : Type: Boolean

      Specify `true` to include knowledge articles in the search results. To return only questions, specify `false`.

- _maxResults_

    - : Type: Integer

      The maximum number of results to return for each type of item. Possible values are 1–10. The default value is 5.

- _result_

    - : Type: [`ConnectApi.QuestionAndAnswersSuggestions`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-question-and-answer-suggestion-collection.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getSuggestions(communityId, q, subjectId, includeArticles, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-questionandanswers-static-methods.md#getsuggestionscommunityid-q-subjectid-includearticles-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateQuestionAndAnswers(communityId, feedElementId, questionAndAnswersCapability)`

Choose or change the best answer for a question.

#### API Version

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.QuestionAndAnswersCapability updateQuestionAndAnswers(String communityId, String feedElementId, ConnectApi.QuestionAndAnswersCapabilityInput questionAndAnswersCapability)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _feedElementId_

    - : Type: String

      ID of the feed element.

- _questionAndAnswersCapability_

    - : Type: [`ConnectApi.QuestionAndAnswersCapabilityInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-question-and-answers-capability.md#connectapiquestionandanswerscapabilityinput)

      Specify the best answer (comment ID) for the question.

#### Return Value

Type: [`ConnectApi.QuestionAndAnswersCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-question-and-answers-capability.md#connectapiquestionandanswerscapability)

If the feed element doesn’t support this capability, the return value is [`ConnectApi.NotFoundException`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-exceptions.md#connectapi-exceptions).

#### Example


```apex
ConnectApi.QuestionAndAnswersCapabilityInput qaInput = new ConnectApi.QuestionAndAnswersCapabilityInput();
qaInput.bestAnswerId = '0D7D00000000lMAKAY';

ConnectApi.QuestionAndAnswersCapability qa = ConnectApi.QuestionAndAnswers.updateQuestionAndAnswers(null, '0D5D0000000XZjJ', qaInput);
```

