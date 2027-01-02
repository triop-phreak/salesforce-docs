---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: daaad6bb9677330f79a00ac3d1ba8a2e77b3da9b9e7711ff76f76467d0619fdb
title: Salesforce Surveys Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/salesforce-surveys-objects-overview.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/salesforce-surveys-objects-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b41230f0f1cef8404917b956f7ec7db1a11738fa92e2b32bf6c2fd561851203c
products:
  - Feedback Management
---

# Salesforce Surveys Standard Objects

Salesforce Feedback Management (SFM) provides you access to a suite of standard objects that you can find in Setup and as tabs in Salesforce. Use the standard objects to work with the core Surveys features.

SFM is available in both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience.

SFM is available in Enterprise, Unlimited, and Developer editions.

Here’s a list of standard objects available with SFM.

-   [Survey](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_survey.htm)

    Represents a survey.

-   [SurveyEmailBranding](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyemailbranding.htm)

    Represents the configuration settings for invitation emails sent to survey participants for a particular survey.

-   [SurveyEngagementContext](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyengagementcontext.htm)

    Represents the context based on which a survey invitation was sent or a survey response was received. This object is available in API version 49.0 and later.

-   [SurveyInvitation](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyinvitation.htm)

    Represents the invitation sent to a participant to complete the survey.

-   [SurveyPage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveypage.htm)

    Represents a page, such as the title page or a question page, in a survey.

-   [SurveyQuestion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestion.htm)

    Represents a question in a survey.

-   [SurveyQuestionChoice](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestionchoice.htm)

    Represents an answer choice that a participant can select for a survey question.

-   [SurveyQuestionResponse](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestionresponse.htm)

    Represents a participant’s answer to a specific question.

-   [SurveyQuestionScore](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyquestionscore.htm)

    Represents the aggregate of responses for the following question types: date, multiple choice, picklist, radio, ranking, rating, scoring, slider, and [Net Promoter Score® (NPS®)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/product-specific-terms/net-promoter-and-nps.pdf).

-   [SurveyResponse](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyresponse.htm)

    Represents information about a participant’s response to a survey, such as the status of the response, the participant’s location, and when the survey was completed.

-   [SurveySubject](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveysubject.htm)

    Represents a relationship between a survey and another object, such as an account or a case.

-   [SurveyVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyversion.htm)

    Represents a version of a survey.

-   [SurveyVersionAddlInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveyversionaddlinfo.htm)

    Represents additional information about a survey version. This information defines the default settings of a survey version. This object is available in API version 49.0 and later.


