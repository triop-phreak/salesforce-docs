---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45527f4d3fd8e44440cb9a9c7ae6f3959e3e23e8bc9ea390b3501e67e59e4b6a
title: Configure Feedback Scorecards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_analytics_configure_scorecards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_configure_scorecards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b18f720b1936bec2df1fc8cc93e3e47079da0847231a093cc8c173d17226c34b
description: Configure feedback scorecards before you use them.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Configure Feedback Scorecards

Configure feedback scorecards before you use them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note Before you configure feedback scorecards for an object, make sure that the object records are associated with survey invitations using [SurveySubject](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_surveysubject.htm).

1. Go to an existing Lightning Experience page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_gear_icon.png), and then click **Edit Page**.
2. From the list of components, select **CRM Analytics Dashboard**.
3. From the Dashboard dropdown, select the scorecard you want to embed on the page.
4. Click **Filter String**.
5. In the text box, enter the filter string with survey name, question name, and other filters you want to add. Use the following syntax to enter the filter string:
    
    ```
    {"datasets":{"<dataset name>":[{"fields":["<field>"],"filter":{"operator":"<operator value>","values":["<context>"]}}], "<Dataset name>":[{"fields":["<field>"],"filter":{"operator":"<operator value>","values":["<Survey Name>"]}},{"fields":["<field>"],"filter":{"operator":"<operator value>","values":["<Question Name>"]}}]}}
    ```
6. Save your page.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

Here’s an example filter string for configuring a Case feedback scorecard.

```
{"datasets":{"<Case dataset>":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]}}], "<SurveyQuestionResponseWithDetails>":[{"fields":["SurveyVersion.Survey.Name"],"filter":{"operator":"in","values":["<Survey Name>"]}},{"fields":["Question.Name"],"filter":{"operator":"in","values":["<Question Name>"]}}]}}
```