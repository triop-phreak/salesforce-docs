---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c1b3071d4903b9b44de1e5ffb3ff4f45299fe390b3fc25813a82021afd23a4
title: Export Intent Data for Einstein Bots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_intent_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_intent_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b56ff6d8c838322670f4b90257122d8dec2b26dc7c94a0e451a11fb47d928dd
description: You can export bot intent data using the Data Loader and the Intent Utterance object.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Export Intent Data for Einstein Bots

You can export bot intent data using the Data Loader and the Intent Utterance object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88522e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88522e57 ">To build and manage Einstein Bots:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88522e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88522e57 ">To manage intent sets and bot training:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88522e57 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p>Modify Metadata</p>
              <p>OR</p>
              <p>Manage Bots</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Bots Training Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to the Data Loader, and click **Export**.
2. Click **Show all Salesforce Objects**, and select the Intent Utterance (MLIntentUtterance) object. Choose a target for extraction, and then click **Next**.
3. Select the fields you want to export. We recommend MLDomainName, MLIntentName, and Utterance. When you're ready, click **Finish**.