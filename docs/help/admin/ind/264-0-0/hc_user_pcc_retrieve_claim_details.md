---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a685d39a3a51ec9d6f4b264b896913c6fd787846d53ec8ba04646008cbaebb9
title: Retrieve and Review Claim Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_pcc_retrieve_claim_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_pcc_retrieve_claim_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f2b1bdfc2039f27be4b411523e8b724295c380707f7aa8920ff9af7341cd1d2
description: Resolve claim queries faster by quickly gathering and viewing claim details and summaries with Agentforce.
products:
  - Health
release: "264"
---
# Retrieve and Review Claim Details

Resolve claim queries faster by quickly gathering and viewing claim details and summaries with Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184683e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184683e71 ">To retrieve and view claim details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184683e71 ">
              <p>Manage Contact Center for Health Cloud</p>
              <p>AND</p>
              <p>Use Contact Center AI
                Assistant Agent</p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Foundation</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

1. Open the Agentforce panel and select the agent for Contact Center if it isn't selected by default.
2. To get claims data, type a message in the chat asking the agent to retrieve the data for a specific claim or member. Include the claim or member ID in your request. You can also include specific details such as the date of service, provider details, and service details.