---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3965cc2e9f056414ca179e7f82b26c71973edcb0ca053f5837f0c676303d138
title: Configure Preferences for Insurance Policy Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_policy_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_policy_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051e781b76ebbfcccd385367b4056f0ddab6611b54f26ef8512f674791df1c7f
description: Configure the fields and context definition for the policy lifecycle process.
products:
  - Insurance
release: "264"
---
# Configure Preferences for Insurance Policy Lifecycle

Configure the fields and context definition for the policy lifecycle process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217000e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217000e69 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217000e69 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

See [context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US) and [context](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&type=5&language=en_US) mapping for more information on how to create and map context defintiion.

1. In Setup, find and select **Brokerage**. Select **Policy Management**, and then select **Policy Lifecycle**.
2. In the Insurance Policy Lifecycle Configuration section, click the action menu for the policy action you want to update and select **Edit**.
3. Update the fields to show on the insurance policy page and select the context definition for each action.
    
    Ensure that the context definition is active when using the custom context definition and also add the context definition developer name.
4. Save your changes.