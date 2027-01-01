---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcbf5cb7fdb42042de0c2141cac7a6d12f0febbef288f413ca4d649da5fde7fd
title: "Example: Roll Up Financial Accounts of a Household"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rollup_definitions_rollup_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867eb8a6b31e20beb91dfc60893b3b7f3255e91171d5d2c4eb5aa36ce035acd5
description: Create a record rollup definition that rolls up the financial accounts of all the members of a household.
products:
  - Financial Services
release: "264"
---
# Example: Roll Up Financial Accounts of a Household

Create a record rollup definition that rolls up the financial accounts of all the members of a household.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93909e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">To create and activate a record rollup definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">
              <p>Record Aggregation Access</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">To sync record rollup definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">To create a schedule-triggered flow and run a record rollup definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">To customize a Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p>Modify All Data
                permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio
                Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">To view the rolled up records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93909e69 ">
              <p>Record Aggregation Access permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help:_ Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Salesforce Help:_ Data Processing Engine Nodes](https://help.salesforce.com/s/articleView?id=ind.dpe_nodes.htm&type=5&language=en_US)

## Get Started with Rolling Up Financial Accounts of Adams’ Household

Assign users the necessary permission sets and object permissions. Create a record rollup definition and activate it. Sync record rollup definition details with Data Processing Engine. Create a schedule-triggered flow for the record rollup definition and run the flow. The flow executes the Data Processing Engine definition associated with the record rollup definition.

1. [Assign permission sets for record rollup definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "Assign permission sets to set up and manage record rollup definitions.").
2. [Enable Data Pipelines](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "To create and manage record rollup definitions, enable Data Pipelines in Setup.").
3. [Create a record rollup definition and sync the definition details](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "Create a record rollup definition to roll up the financial accounts of all the members of a household. Activate the definition, and sync the definition details to generate a Data Processing Engine definition.").
4. [Sync record rollup definition details](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "Sync the record rollup definition details to generate a Data Processing Engine definition.").
5. [Periodically run record rollup definitions by using schedule-triggered flows](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "After you activate and sync record rollup definitions, you must run the Data Processing Engine associated with active record rollup definitions to get the aggregated records. To account for any recent updates, create schedule-triggered flows and periodically run the active record rollup definitions.").
6. [Customize Lightning Pages to view record rollup results](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "To show record rollup results in a clear and organized format, add the ShowRecordRollupResults component to the rollup target object’s record details page.").
7. [View record rollup results](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rollup_definitions_rollup_example.htm&release=264.0.0&type=5 "View record rollup results in a clear and organized format on the household record details page.").

## Assign Permission Sets for Record Rollup Definitions

Assign permission sets to set up and manage record rollup definitions.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user’s name.
3. Under Permission Set Assignments, click **Edit Assignments**.
4. Based on the user persona, add these permission sets: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th style="vertical-align:bottom;text-align:left;" id="d93909e390-option">USER PERSONA</th>

              <th style="vertical-align:bottom;text-align:left;" id="d93909e390-desc">PERMISSION SET</th>
            </tr></thead>
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d93909e390-option" id="d93909e403">Admin</th>

              <td style="vertical-align:top;" headers="d93909e390-desc d93909e403">
                <p>Financial Services Cloud Extension OR FSC Sales</p>
                <p>AND</p>
                <p>OmniStudio Admin</p>
                <p>AND</p>
                <p>Data Pipelines Base User</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d93909e390-option" id="d93909e427">Financial Advisors or Relationship Managers</th>

              <td style="vertical-align:top;" headers="d93909e390-desc d93909e427">
                <p>Financial Services Cloud Extension OR FSC Sales</p>
                <p>AND</p>
                <p>OmniStudio User</p>
              </td>

            </tr>
          </tbody></table>
5. Save your changes.

## Enable Data Pipelines

To create and manage record rollup definitions, enable Data Pipelines in Setup.

1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**. To find Data Pipelines in Setup, the Data Pipelines Base User permission set must be assigned to you.
2. Enable **Data Pipelines**.

## Create a Record Rollup Definition and Sync the Definition Details

Create a record rollup definition to roll up the financial accounts of all the members of a household. Activate the definition, and sync the definition details to generate a Data Processing Engine definition.

1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
2. To create a record rollup definition, click **New Rollup Definition**.
3. Enter these details, and click **Next**.
    1. Name: Financial Information for a Household
    2. Description: Roll up the financial accounts of all the members of a household.
    3. Rollup Source Object: Financial Account
    4. Rollup Target Object: Party Relationship Group
4. To add the Account Contact Relation object and relevant join fields, click **![add an object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollup_definitions/add_object.png)**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The Party Relationship Group object isn’t directly linked to the Financial Account object. To establish a link between the Party Relationship Group and the Financial Account, add the Account Contact Relation object.
5. For each object, specify the join fields to join records with the previous and next objects as listed in this table, save the changes and activate the definition.

    
| Object | Next Object | Join Field with Next Object | Previous Object | Join Field with Previous Object |
| --- | --- | --- | --- | --- |
| Party Relationship Group (Rollup Target Object) | Account Contact Relation | AccountId | NA | NA |
| Account Contact Relation | Contact | ContactId | Party Relationship Group | AccountId |
| Contact | Financial Account Party | AccountId | Account Contact Relation | ContactId |
| Financial Account Party | Financial Account | FinancialAccountId | Contact | AccountId |
| Financial Account (Rollup Source Object | NA | NA | Financial Account Party | Id |

## Sync Record Rollup Definition Details

Sync the record rollup definition details to generate a Data Processing Engine definition.

1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
2. Click **Sync Rollup Definitions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note When you sync the details for the first time, a new Data Processing Engine definition is created. Any subsequent sync operation updates the same Data Processing Engine definition.

## Periodically Run Record Rollup Definitions by Using Schedule-Triggered Flows

After you activate and sync record rollup definitions, you must run the Data Processing Engine associated with active record rollup definitions to get the aggregated records. To account for any recent updates, create schedule-triggered flows and periodically run the active record rollup definitions.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, and click **Next**.
4. Select **Schedule-Triggered Flow**.
5. Set a schedule so that the Data Processing Engine associated with active record rollup definitions runs according to the specified schedule.
6. Drag and drop an action element and connect it to the flow.
7. In the Filter By section, select **Type**.
8. Select **Core Action**.
9. Search for and select the **Run Record Aggregation Batch Processing Definition** action.
10. Specify a label and API Name.
11. Specify the rollup definition ID that you created earlier as the execution reference ID. To get the rollup definition ID:
    1. From Setup, in the Quick Find box, enter Rollup Definitions, and then select **Record Rollup Definitions**.
    2. Click the record rollup definition that you created earlier.
    3. Copy the rollupDefinitionId from the URL and enter it as the execution reference ID.
12. Click **Done**.

## Customize Lightning Pages to View Record Rollup Results

To show record rollup results in a clear and organized format, add the ShowRecordRollupResults component to the rollup target object’s record details page.

1. From the App Launcher, select **Party Relationship Groups** or **Accounts**.
2. Click the household record that you associated the aggregated financial account records with.
3. Click **Edit Page**.
4. In the Related tab section, drag the Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
5. In the Properties pane, select these values:
    - Flexcard Name: ShowRecordRollupResults
    - Record Aggregation Definition Name: Select the record rollup definition that you created earlier.
6. Save your changes.
7. If your page is new, activate the page.

## View Record Rollup Results

View record rollup results in a clear and organized format on the household record details page.

1. From the App Launcher, select **Party Relationship Groups** or **Accounts**.
2. Click the relevant household record.
3. To view the record rollup results in a clear and organized format, click the relevant tab.