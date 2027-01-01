---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1de610c7009f2dcc3ba745d13cb5dfaa5582e0fdc23452b9a2cd6c4955542d8
title: Enable Einstein Service Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reply_recs_generative_ai_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reply_recs_generative_ai_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09bacefc7658b139d2747cb78b59918e1c72f07e9b6e094d367cc51711416c9b
description: To get started, turn on Service Replies.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Enable Einstein Service Replies

To get started, turn on Service Replies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19338e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19338e39 ">To activate an Einstein Reply Recommendations model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19338e39 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, search for and select **Einstein Reply Recommendations**.
2. Under Enable Service Replies, turn on **Service Replies**.
    
    ![Einstein Service Replies setup page with the feature enabled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/service_replies_enable.png)
    
    Service Replies uses a generic model that doesn’t require separate model training.

#### See Also

- [Ground Einstein Responses with Your Service Data](https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_grounding_setup.htm&release=264.0.0&type=5 "Use grounding to draft AI responses from a defined data source. Grounding indexes your objects and fields so that Einstein knows which information to base recommendations on. When you use grounding, your unique knowledge articles and case history add context and personalization to customer communications.")