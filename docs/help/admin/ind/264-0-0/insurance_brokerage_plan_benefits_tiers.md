---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d6737efe17551614d38b4d3b99e5091349efb59c6021725b91feb253a00d288
title: Update Tier Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_plan_benefits_tiers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_plan_benefits_tiers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8563540d1285eba208f24ac7f8a7e8f919a65669a2101f4acf707b1b64fe473
description: Update the tier structure for an existing benefit.
products:
  - Insurance
release: "264"
---
# Update Tier Structure

Update the tier structure for an existing benefit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118397e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118397e71 ">To update tier structure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118397e71 ">Insurance Policy Management User</td>

          </tr>
        </tbody>
      </table>

1. Go to the Insurance policy coverage record page and select the **Plan Benefits** tab.
2. Click the action dropdown and select **Edit Tier Structure**.
3. Select a new tier structure, and click Next.
    
    If you reduce the number of tiers, a warning message appears, stating that reducing the number of tiers will delete the benefits in the existing network tiers. For example, if the existing selection is 2 Tier and you select 1 Tier, the benefit information from 2 Tier is deleted. If the existing selection is 3 Tier and you select 1 Tier, the benefit information for 3 Tier and 2 Tier is deleted.
4. Review the warning message and click **Next**.
5. Review the warning message in the confirmation window and click **Save**.
6. If you’re increasing the number of tiers, enter all details related to the new tiers and save your changes.
    
    If your existing selection is 2 Tier and you select 4 Tier, you must add details for 3 tier and 4 Tier.