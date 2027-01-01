---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d46d4ff8a3fd2c468663f881af8ef0549945ac5d6887d763bd2c191b1d2d9bb4
title: Prepare for Activity Plan Adjustments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_plans_prepare_adjustments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_prepare_adjustments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c80a3b4cb48340f343a4d0d33626c01cb380ef5a4954a0d5e69d19126dd9a528
description: Help users request for activity plan adjustments by setting up the relevant records and picklist values for creating adjustments. Configure a quick action button to create activity plan adjustments requests.
products:
  - Life Sciences
release: "264"
---
# Prepare for Activity Plan Adjustments

Help users request for activity plan adjustments by setting up the relevant records and picklist values for creating adjustments. Configure a quick action button to create activity plan adjustments requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256102e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256102e68 ">To set up data for activity plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256102e68 ">Life Science Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256102e68 ">To create actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256102e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Make sure you set up data for activity plans.
    1. Create Provider Activity Measure Type records.
    2. Create custom picklist values for Provider Activity Plan Adjustment’s Adjustment Reason field.
2. Create a quick action button for adjusting activity plans.
    1. For Action Name, select **Activity Plan Adjustment Request**.
    2. For Location, select **Search**.
    3. Assign the quick action to the profiles of your choice.
    4. Select **Account** as the associated object (SObject).
    5. Save your changes.
3. To show the quick action button on the highlights panel of the account’s record page, add the quick action to the page layout.

#### See Also

- [_Salesforce Help_: Adjust the Goals for Your Activity Plans](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_plans_adjust_goals.htm&release=264.0.0&type=5 "Prepare for unexpected changes and real-world challenges in reaching your activity goals. Modify the goal measures for existing activity types, set goal measures for additional activity types, and remove accounts from activity plans, based on your requirements.")