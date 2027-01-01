---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16ddd91b893f501b0ab6f2c95399c5aeab51ba3a9447774bf1ca13e650078431
title: Configure History Tracking for Account Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_configure_history_tracking_for_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_configure_history_tracking_for_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14faa9961897ac4e0f6afde9670aa2d10ab34cf51c0263b8c7b9b1ddbaf12747
description: Account Summarization informs sales reps of the latest changes in a provider account since their last interaction. Choose which fields to include in the information summary.
products:
  - Life Sciences
release: "264"
---
# Configure History Tracking for Account Summarization

Account Summarization informs sales reps of the latest changes in a provider account since their last interaction. Choose which fields to include in the information summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45144e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45144e60 ">To enable history-tracking for fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45144e60 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can’t enable history tracking for the formula, text area, and derived fields.

1. In the management settings for the object that you want to monitor, go to Fields & Relationships.
2. Click **Set History Tracking**.
3. Select fields for which you want to view both past and new values.
4. Select fields for which you want to monitor only the most recent value.
5. Save your changes.