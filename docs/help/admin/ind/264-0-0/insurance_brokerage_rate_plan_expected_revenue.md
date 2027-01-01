---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01be118c44b3d3380435a787489c41164b6b2a711be6337ae85130c595bbca52
title: Calculate and View Expected Revenue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_rate_plan_expected_revenue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_rate_plan_expected_revenue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84911910e7f76dd63516af59bc0cbbc5cb1291e7fcd17f84a882036351fa0c17
description: You can calculate and view expected revenue at rate plan, policy, and coverage levels.
products:
  - Insurance
release: "264"
---
# Calculate and View Expected Revenue

You can calculate and view expected revenue at rate plan, policy, and coverage levels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d320715e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320715e71 ">To use rate plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320715e71 ">Insurance Policy Management User</td>

          </tr>
        </tbody>
      </table>

For information on how the expected revenue is calculated, see [Expected Revenue](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_expected_revenue.htm).

For the expected revenue that’s calculated for the rate plan to roll up to policy, the Premium Frequency on the Insurance Policy record page must be selected with an appropriate value before creating a rate plan associated rate plan commission.

1. From an Insurance Rate Plan record, on the Insurance Rate Plan Commission related list, click **Assign New Commission**.
2. Select a commission type and then click **Next**.
    
    Based on the commission type you select, the corresponding fields appear.
    
    | commission Type | fields |
    | --- | --- |
    | Flat Premium Percentage | Premium Percent |
    | Flat Fee Percent | Fee Percent |
    | Flat Fee | Fee Amount |
    | Graded Premium Percentage | Amount Start Range, Amount End Range, Premium Percent |
    | Capitated Fee | Fee Amount |
    | Graded Volume | Number Start Range, Number End Range, Fee Amount |
3. Enter the required details in the corresponding fields for the commission type, and save your work.
    
    The Expected Revenue Amount field gets populated in the Details tab of the Insurance Rate Plan record. Also, the Expected Revenue Amount field gets populated in the associated Insurance Policy and Insurance Policy Coverage record.