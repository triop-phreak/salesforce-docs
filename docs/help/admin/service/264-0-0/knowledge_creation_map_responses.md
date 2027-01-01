---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09ee2da8abf2d5e8dd066e890da9d41aa2e721a101e2e2b4c61ea49e4785b00d
title: Map Einstein Knowledge Creation Responses to Knowledge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_creation_map_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_creation_map_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4a39087d77739e6367da5f324601f2afbe78c049035fa0632ad6a33280f6c07
description: Map AI-generated responses to your Knowledge record type fields.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Map Einstein Knowledge Creation Responses to Knowledge Fields

Map AI-generated responses to your Knowledge record type fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74736e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74736e57 ">For admins to configure article creation: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74736e57 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Knowledge User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If you set up Knowledge Creation with prompt templates, skip this step. Map responses to Knowledge fields only when you use Knowledge Creation without prompt templates.

1. To add or edit fields, from Map Responses to Knowledge Fields, on the Knowledge Creation setup page, select **Edit**.
2. To add and map fields, click **Add Field**. Select the Knowledge field and map it to a corresponding response.
    
    ![Mapping Knowledge Fields to Einstein Responses with the Response Name dropdown menu highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/knowledge_creation/knowledge_creation_map.png)
    
    To remove fields, click **Delete**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)
    
    Important When you map your Knowledge fields, all Text Area Type and String Type fields — excluding LargeLanguageModel, Title, and URL Name — across Knowledge record types are available as long as you have access. If the user generating a knowledge article doesn’t have access to a field you've mapped, it isn’t populated when they generate a knowledge article.
3. Save your changes.

To improve Einstein’s responses with information from your case fields, set up Service AI Grounding for cases. To include case comments and emails for grounding with Knowledge Creation, they must be selected during grounding set up.

#### See Also

- [Knowledge Fields for Einstein Knowledge Creation](https://help.salesforce.com/s/articleView?id=service.knowledge_creation_learn_knowledge_fields.htm&release=264.0.0&type=5 "Learn how field mapping and response types affect your article drafts.")
- [Einstein Knowledge Creation Response Glossary](https://help.salesforce.com/s/articleView?id=service.knowledge_creation_glossary.htm&release=264.0.0&type=5 "Get an overview of each mapping option for knowledge article creation.")
- [Ground Einstein Responses with Your Service Data](https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_grounding_setup.htm&release=264.0.0&type=5 "Use grounding to draft AI responses from a defined data source. Grounding indexes your objects and fields so that Einstein knows which information to base recommendations on. When you use grounding, your unique knowledge articles and case history add context and personalization to customer communications.")