---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5a47f6547cfea9a1402b324123112a57c00df8427cad00c9ac42dde612bbe23
title: Set Up Milestone Plans for Amendments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_milestone_plans_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_milestone_plans_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ae4508a018d128f8c8fbebfa12df5867b5e9192b570279134b11e98fd59760f
description: Create or link billing milestone plans to amendment billing schedules and recalculate milestone dates and amounts from the amendment start date.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Milestone Plans for Amendments

Create or link billing milestone plans to amendment billing schedules and recalculate milestone dates and amounts from the amendment start date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166286e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166286e74 ">To enable milestone plans for amendments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166286e74 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
2. Turn on **Support Milestone Plans for Amended Billing Schedules**.

After you enable this setting, Billing creates or links a billing milestone plan to the amendment billing schedule and recalculates milestone dates and amounts from the amendment start date. For more information about how milestone plans behave during amendments, renewals, and cancellations, see [Milestone Billing for Amended, Renewed, and Canceled Assets](https://help.salesforce.com/s/articleView?id=ind.billing_milestone_amended_renewed_canceled_assets.htm&release=264.0.0&type=5 "Handle milestone plans during amendments, renewals, and cancellations to ensure accurate billing. By default, milestone-based billing doesn’t create new milestone plans or plan items for amend or renew orders. When the Support Milestone Plans for Amended Billing Schedules setting is enabled, Billing creates or links a milestone plan to the amendment schedule and recalculates milestone dates and amounts from the amendment start date.").