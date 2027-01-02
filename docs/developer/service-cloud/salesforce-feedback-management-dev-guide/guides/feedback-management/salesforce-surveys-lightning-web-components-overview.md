---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51909a2333270a2a8b4c5c203b1ce993588fa1185422c72b589722e966f080ee
title: Lightning Web Components for Surveys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-feedback-management-dev-guide/guides/feedback-management/salesforce-surveys-lightning-web-components-overview.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-feedback-management-dev-guide/guide/salesforce-surveys-lightning-web-components-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76b43fc9d837050d4d5fc5b570521810d07999178df3337cde5694301e1bb153
products:
  - Feedback Management
---

# Lightning Web Components for Surveys

Lightning Web Components (LWCs) for Surveys provide a variety of question types that you can use in a survey.

|Required Editions|
|-----------------|
|Available in: **Developer**, **Enterprise**, and **Unlimited** Editions|

## LWCs for Surveys

Lightning Web Components—a Salesforce recommended framework—enable participants to respond to any type of Feedback Management survey. LWCs can be added to standard or custom lightning pages to show the survey to the participants and to enable the participants to submit their response.

Here’s the list of LWCs from the [package](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/Survey_Sample_App.zip) that show a specific question type in a survey.

|LWC Name|Description|
|--------|-----------|
|SurveyContainer|Interacts with the Apex class and shows the survey contents.|
|SurveyQuestion|Invokes the question-specific component.|
|surveyBooleanQuestion|Shows the boolean type of questions|
|surveyShortTextQuestion|Shows the short text type of questions.|
|surveySingleSelectQuestion|Shows the single selection type of questions.|
|surveyMultiSelectQuestion, surveyNpsQuestion, surveyRatingQuestion, and surveyFreeTextQuestion|Shows other supported question types, such as multi-select type of questions, Net Promoter Score (NPS) questions, rating questions, or free-text questions.|

**See Also**  


-   [*Lightning Web Components Developer Guide*: Configure a Component for Lightning App Builder](https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder.html)

