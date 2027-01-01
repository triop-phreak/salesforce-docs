---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b49f5da9f43b27a61cd1475d5ed03bfb9773ce2a53bd4666a16a97dd7c1e28d5
title: Share Your Intent Model Externally (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_external_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_external_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab539566d5cdcc7f61ae4c09b764a972732c6c56e40b5df17d5b4c1b5732375e
description: You can easily share your intent model with external Einstein.ai orgs. Use shared models to classify intent on other external datasets.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Share Your Intent Model Externally (Beta)

You can easily share your intent model with external Einstein.ai orgs. Use shared models to classify intent on other external datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57332e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57332e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57332e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
        </tbody>
      </table>

To share your intent model with another org, you need the destination Einstein.ai org ID. Models can only be shared with external Einstein.ai orgs and must have an org ID obtained through signup at [Einstein Platform Services](https://api.einstein.ai/signup). To move an intent model from sandbox to production, move the intent data by using an intent set, and then rebuild the model in the destination org. Learn more at [Import Intent Data to an Einstein Intent Set](https://help.salesforce.com/s/articleView?id=service.bots_service_intent_import_set.htm&release=264.0.0&type=5 "You can use Einstein Intent Sets to move utterances and entities between Salesforce orgs.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Any use of this beta feature is subject to the Beta Services terms at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements.jsp).

To share with an external org:

1. In the Bot Builder menu, click **Model Management**.
2. Click the **Model Sharing** tab.
3. Enter a valid Einstein.ai Org ID that you want to share the model to (the destination ID) and click **Share Model**.
    
    ![To share your intent model, enter a destination Einstein.ai org ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_model_sharing.png)

To remove sharing, select the shared model and click **Stop Sharing**.