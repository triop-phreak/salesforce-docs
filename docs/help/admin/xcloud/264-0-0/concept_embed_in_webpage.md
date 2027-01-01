---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a4dea3bff5ac4cf819d959f47045a32b8be11bbefb2c195df926da324f312d7
title: Share Surveys Through Chat or a Web Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_embed_in_webpage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_embed_in_webpage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72c4465063e9d9ea0f8d630c6ad2fac5c561523c60adc53991f2b16669104124
description: To share your survey through a chat session or within a web page, specify the domains that you trust to serve your surveys. Then, to embed the survey on a web page so that site visitors can respond to it, use an inline frame (iframe).
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Share Surveys Through Chat or a Web Page

To share your survey through a chat session or within a web page, specify the domains that you trust to serve your surveys. Then, to embed the survey on a web page so that site visitors can respond to it, use an inline frame (iframe).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note

- With the Feedback Management - Starter license, you can include survey only on Experience Cloud sites.
- With the Feedback Management - Growth license, you can include surveys on Experience Cloud sites and external websites.

Before you include a survey on a web page, protect your users from clickjack attacks. Specify the domains that you trust to serve your surveys in an iframe. Include the domains with chat windows where you want to share your survey link and any external web pages that can serve your survey.

To embed a survey on a web page, generate a survey invitation, and add this iframe tag in the web page’s HTML code: `<iframe src="https://help.salesforce.com/s/embed_the_survey_invitation_url"></iframe>`.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example An example of the survey invitation link with the iframe tag is `<iframe" src="https://samplesurveyinvitation.com/inviationID=testinvitation&surveyname=caseresolved&UUID=d817cb13-ec01-4987-a1b9-9bc76709f9d2"></iframe>`.