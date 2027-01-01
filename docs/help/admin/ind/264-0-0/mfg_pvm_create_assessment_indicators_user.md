---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b73fc82a8acccdff09413cdf781b10f0ca89ab08ae05499e9474e2b063802bc
title: Create Assessment Indicators for Distributor Visit Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_create_assessment_indicators_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_assessment_indicators_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f30580599cb9ea0eab2447674e088dcbdb450e96058840c4f9bbd3001d2d264
description: Define assessment indicator definitions to specify the parameters to measure a distributor’s performance or compliance. These records are used to define metrics for specific task contexts.
products:
  - Manufacturing
release: "264"
---
# Create Assessment Indicators for Distributor Visit Tasks

Define assessment indicator definitions to specify the parameters to measure a distributor’s performance or compliance. These records are used to define metrics for specific task contexts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29623e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29623e66 ">To create assessment indicator definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29623e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Assessment Indicator Definition</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

For example, a sales manager can create a numeric assessment indicator called Number of Sales Agreements to Renew, and instruct the field rep to confirm the number with the distributor during a visit. Or, the manager can create a date-time indicator called Warranty Expiration Date and use it for visits to distributors who have active warranties.

1. From the App Launcher, find and select **Assessment Indicator Definitions**, and then click **New**.
2. Enter the name and description for the indicator.
3. Select an indicator field type.
    - Number
    - Boolean
    - Percentage
    - Date Time
    - Text
    - Decimal
4. Click **Save**.
    
    ![An assessment indicator definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_assessment_indicator_definition.png)