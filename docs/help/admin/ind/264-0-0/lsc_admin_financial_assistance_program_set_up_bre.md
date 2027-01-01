---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fdd33437a2b85f5714e44486beaeffcfb29e191020e747244c6ca984ead48e2
title: Set Up the Business Rules Engine for Financial Assistance Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_set_up_bre.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_set_up_bre.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b379b9f24a1d834ee6aa982ff00d9bae13c4c878358cab4960a12988dbd70096
description: Set up the Business Rules Engine (BRE) to create complex lookups and calculations in Financial Assistance Programs. Before setting up BRE, provide the BRE Rule Engine Runtime permissions to your users. The BRE configurations include creating lookup tables and expression sets for financial assistance program eligibility and financial assistance program recommendation.
products:
  - Life Sciences
release: "264"
---
# Set Up the Business Rules Engine for Financial Assistance Programs

Set up the Business Rules Engine (BRE) to create complex lookups and calculations in Financial Assistance Programs. Before setting up BRE, provide the BRE Rule Engine Runtime permissions to your users. The BRE configurations include creating lookup tables and expression sets for financial assistance program eligibility and financial assistance program recommendation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30112e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30112e66 ">To set up the Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30112e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p>Health Cloud
                Starter permission set OR Health Cloud Foundation permission
                set</p>
              <p>AND</p>
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p>OmniStudio
                User permission set</p>
              <p>AND</p>
              <p>Rule Engine Designer permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Rule Engine Runtime permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Traihead_: Get to Know Business Rules Engine](https://trailhead.salesforce.com/content/learn/modules/business-rules-engine/get-to-know-business-rules-engine.htm)
- [_Salesforce Help_: Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US)

## Create the Financial Assistance Program Eligibility Lookup Table

Create a lookup table for Financial Assistance Program Eligibility.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Table**, and then click **Next**.
4. Select **Create Decision Table**, and click **Next**.
5. In the **Name** field, enter Financial Assistance Program Eligibility.
    
    The API name is populated automatically.
6. Enter a description.
7. In the **Application Usage** field, select **Default**.
8. In the **Decision Table Type** field, select **Low Volume**.
9. Select the **LifeSciencesPSP\_ProgramEligibility** template, and then click **Save & Next.**
10. In the **Preview & Save** page, click **Finish**. The Financial Assistance Program Eligibility lookup table appears.
11. Click **Activate**.

## Create the Financial Assistance Program Recommendation Lookup Table

Create a lookup table for Financial Assistance Program Recommendation.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**.
3. Select **Decision Table**, and then click **Next**.
4. Select **Create Decision Table**, and click **Next**.
5. In the **Name** field, enter Financial Assistance Program Recommendation.
    
    The API name is populated automatically.
6. Enter a description.
7. In the **Application Usage** field, select **Default**.
8. In the **Decision Table Type** field, select **Low Volume**.
9. Select the **LifeSciencesPSP\_ProgramRecommendation** template, and then click **Save & Next.**
10. In the **Preview & Save** page, click **Finish**. The Financial Assistance Program Recommendation lookup table appears.
11. Click **Activate**.

## Verify the Status of the Lookup Tables

After you create and activate the lookup tables, verify that their status is active.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click the lookup table, and review the status in the **Status** field.

## Create an Expression Set for Financial Assistance Program Eligibility Rules

Create an expression set for calculating the Financial Assistance Program Eligibility Rules.

1. From the App Launcher, find and select **Expression Set Templates**.
2. In the **Expression set Templates** page, click **Financial Assistance Program Eligibility Rules**.
3. In the Financial Assistance Program Eligibility Rules Expression Set page, click **Save As**, and then select **New Expression Set**.
4. In the New Expression Set window that appears, verify the name and the description for the expression set, and click **Save**.
    
    The expression set’s first version is also created by default and opens in a new browser tab. The version inherits the template’s components, such as resources and steps.
5. To open the Expression Set Properties page, click the gear button.
6. In the Expression Set Properties page, enter 1 in the **Rank** field.
7. Save and activate the expression set.

## Create an Expression Set for Financial Assistance Program Recommendation Rules

Create an expression set for calculating the Financial Assistance Program Recommendation Rules.

1. From the App Launcher, find and select **Expression Set Templates**.
2. In the Expression set Templates page, click **Financial Assistance Program Recommendation Rules**.
3. In the Financial Assistance Program Recommendation Rules Expression Set page, click **Save As**, and then select **New Expression Set**.
4. In the New Expression Set window that appears, verify the name and the description for the expression set, and click **Save**.
    
    The expression set’s first version is also created by default and opens in a new browser tab. The version inherits the template’s components, such as resources and steps.
5. To open the Expression Set Properties page, click the gear button.
6. In the Expression Set Properties page, enter 1 in the **Rank** field.
7. Save and activate the expression set.

## Verify the Expression Sets for Financial Assistance Program Recommendation Rules

After you activate the expression set for Financial Assistance Program Recommendation Rules, verify that the expression set has been created.

1. From the App Launcher, find and select **Expression Sets**.
2. Verify that the expression set you created appears in the Expression Sets list.