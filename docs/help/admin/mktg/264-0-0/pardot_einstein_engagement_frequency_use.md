---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32491a4d94a4fdb5236c53270eb1faa51f92e713592c0aca039ceaad29f5c74a
title: Use Einstein Engagement Frequency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_engagement_frequency_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_engagement_frequency_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e07139f8c3123b31ace280690b2139da8f7c3e82d25a7ffbb4bac0a234d9f054
description: You can filter prospects by using the Einstein Engagement Frequency (EEF) status in segmentation rules, automation rules, and Engagement Studio. The field is saved as an Account Engagement default field.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Use Einstein Engagement Frequency

You can filter prospects by using the Einstein Engagement Frequency (EEF) status in segmentation rules, automation rules, and Engagement Studio. The field is saved as an Account Engagement default field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71006e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71006e75 ">To add an Einstein Engagement Frequency filter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71006e75 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

The Einstein Engagement Frequency field is stored as an Account Engagement default field, and is automatically added to the relevant locations when an admin enables the feature. You can sort or filter Prospect list views and create segmentation rules and automation rules.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_tip.png)

Tip To get the most from EEF, we recommend creating three dynamic lists based on prospects’ frequency status. You can review the list members, quickly see how any members are in each group, or use the lists as recipients or suppression lists.

To use the filter in Engagement Studio, create a rule step and follow steps 3 through 5.

1. Create or open a segmentation rule or automation rule.
2. Add a rule.
3. In the first dropdown, select **Prospect default field**.
4. In the next dropdown, select **Einstein Engagement Frequency**.
5. Select an operator, and then choose a status value.
    
    Options are undersaturated, on target, or oversaturated.
6. Save the rule.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example Gina wants to create a segmentation rule that removes prospects who already receive the right number of emails. She selects the Einstein Engagement Frequency field, chooses the “isn’t” operator, and selects the Saturated status. Now she feels more confident that she doesn’t send too many emails to prospects who aren’t likely to engage with them.

![Segmentation Rule criteria shows the Account Engagement default field, EEF field, and Saturated status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_eef_segmentation_rule.png)