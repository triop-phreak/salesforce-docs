---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60840dc8e403ea0c7e280d7815881d8450d293c20a986f8be517ae7397eceb6f
title: Ground with Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/einstein_generative_ai_ground_knowledge.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_ground_knowledge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 378fc732838012a3c9a1551f60f9ee5134ce12bc0d165cb3c270793a4da8c6e5
description: Select the title, summary, and additional Knowledge fields for Einstein to ground on. Einstein uses information from your selected knowledge fields to draft personalized responses.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Ground with Knowledge

Select the title, summary, and additional Knowledge fields for Einstein to ground on. Einstein uses information from your selected knowledge fields to draft personalized responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. In Service AI Grounding Setup, under the Knowledge tab, select **Edit**.
2. Under Required Fields, select **Title Field** and **Summary Field**. The title and summary fields are required for grounding on the Knowledge Article object. You can choose the default Title field or a custom title field.
    
    ![Knowledge grounding activated](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_grounding/egr_knowledge_mapping.png)
    
    For example, you can replace the default Title field with a custom field labeled Header. Or, if you don’t want to limit yourself to a certain record type, choose widely used fields in the required section, and then add specific record-type fields in the additional fields selection.
3. Under Additional Fields, select any other fields you want Einstein to consider for grounding. Additional fields can’t repeat as required fields.
4. Click **Save**.
5. Activate grounding for your Knowledge records.
    
    ![Grounding with knowledge toggled into the Active state](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_grounding/egr_activate_knowledge.png)

Einstein begins indexing your published Knowledge Articles. Indexing can take several hours depending on the size of your Knowledge base. Indexing for new articles occurs once every 24 hours.

Incorporate knowledge from third-party systems such as SharePoint, Confluence, Google Drive, and websites within Salesforce, with unified knowledge. See [Unify Knowledge from Various Sources (Beta)](https://help.salesforce.com/s/articleView?id=service.knowledge_uk_about.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important

- Field level security limits the grounded responses that users can see. Users only see grounded responses for fields that they can access.
- Users only see grounded responses for Knowledge Article Versions that they can access.
- Encrypted fields aren’t supported for grounding. Einstein can’t ground on or make predictions for encrypted fields.
- Service AI Grounding only supports String and Text Area type fields.

#### See Also

- [_Trailhead_: Set Up A Simple Knowledge base](https://trailhead.salesforce.com/content/learn/modules/lightning-knowledge-basics/set-up-a-simple-knowledge-base)