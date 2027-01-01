---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30451fb6cedb89555ee3967c085cd920df97e9b162e175365969bbb3801d577f
title: Enable Rating Waterfall Persistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_enable_rating_waterfall_persistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_enable_rating_waterfall_persistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1a7e8fed40a959e313243e600089790cb7a7426365d7badbe5e981ea45c6da
description: Waterfall persistence stores the rating logs in a structured manner within the Salesforce database. Rating waterfall logs capture the sequence of rating decisions applied during execution for efficient tracking and retrieval of rating information.
products:
  - Revenue Cloud
release: "264"
---
# Enable Rating Waterfall Persistence

Waterfall persistence stores the rating logs in a structured manner within the Salesforce database. Rating waterfall logs capture the sequence of rating decisions applied during execution for efficient tracking and retrieval of rating information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210210e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210210e75 ">To turn on rating waterfall persistence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210210e75 ">Rate Management Admin</td>

          </tr>
        </tbody>
      </table>

If you turn on the rating waterfall without enabling waterfall persistence, keep these things in mind:

- The active session or API responses shows the rating logic. However, after the transaction is finalized, the steps behind rating disappear. If your user disputes a charge three months later, you can only see the final price because the step-by-step logs aren’t available.
- Rating waterfall persistence stores detailed rating execution logs for every transaction. Over time, this increasing data storage usage can have a minor impact on overall system performance, especially in high-volume environments. If you process numerous transactions and don’t require historical step-level traceability for audits or dispute resolution, keep persistence turned off to avoid unnecessary storage pile up.

1. From Setup, in the Quick Find box, enter Usage Management, and then select **Rate Management Setup**.
2. Turn on Rating Waterfall Persistence.

#### See Also

- [_Revenue Cloud Developer Guide_: Line Item Waterfall Response](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_responses_rating_line_item_waterfall_response.htm)