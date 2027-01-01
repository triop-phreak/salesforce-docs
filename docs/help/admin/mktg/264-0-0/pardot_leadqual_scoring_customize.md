---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11dc224124d8b0176784b92de8c7a21031080b1ec890066c5648ab3a9987f605
title: Customize Scoring Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_leadqual_scoring_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_leadqual_scoring_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f143a829f183765c627ed084e29d40100c4927fb69296fc8a9d21675093af8e9
description: The default scoring rules that come with Account Engagement are editable. Modify the rules to suit your business needs, based on your company’s definition of what a marketing qualified lead looks like.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Customize Scoring Rules

The default scoring rules that come with Account Engagement are editable. Modify the rules to suit your business needs, based on your company’s definition of what a marketing qualified lead looks like.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89922e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89922e41 ">To edit scoring rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89922e41 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

When you edit scoring rules, the system rescores all prospects based on all applicable prospect activity. Keep these considerations in mind when editing scoring rules.

- Rescoring causes prospects to resync with the CRM and can affect score-based automations.
- If you have an automation rule action that resets a prospect’s score, the system stores the value difference. When prospects are rescored after editing scoring rules, it’s possible for a prospect’s score to be negative.

1. Open the Scoring page.
    - In Account Engagement, select **Admin** and then **Scoring**.
    - In the Lightning app, select **Account Engagement Settings** and then **Automation Settings** | **Scoring**.
2. Click **Edit Scoring Rules**.
3. Select the rule you want to change, and enter a point value. To deduct points, use a negative number.
4. Save your changes.

Rescoring takes place in the background. You receive an email notification when the job is finished.