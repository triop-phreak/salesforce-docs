---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53b56e3043fd09bff9238518f9008c0905073a36013f772f459529361bc5ad92
title: Deploy Financial Services Cloud Data Streams for Standard Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_deploy_data_streams_core.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_deploy_data_streams_core.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9904b2ed4fdc0c61c2b8b5e3a3afcb1968931dff9e0ef2a04222db3441c0b349
description: Create a data stream to connect your Salesforce org to Data 360.
products:
  - Financial Services
release: "264"
---
# Deploy Financial Services Cloud Data Streams for Standard Objects

Create a data stream to connect your Salesforce org to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251914e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251914e75 ">To set up <samp class="parmname">Data 360</samp> for <span>Financial Services Cloud</span> standard
              objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251914e75 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click the **Data Streams** tab.
2. Click **New**.
3. Select **Salesforce CRM**, then click **Next**.
4. In Salesforce Org, select **Salesforce.com**.
5. In the Custom Data Bundles, select **Financial\_Services\_Cloud\_Objects\_Data\_Bundle** and **Salesforce\_Objects\_Related\_FSC\_Data\_Bundle**.
6. Click **Next**.
7. Select a data space.
    
    By default, all fields from a data kit are deployed. A data kit requires fields with mappings, formula fields, and their source fields to be deployed. To deploy the data kit successfully, add fields to your org.
8. Click **Next**.
9. In the **Name** column, update the name of each data stream to the Stream Name in the table.
10. Click **Deploy**.

  
| Stream Name | Stream Source Object Name | Category |
| --- | --- | --- |
| Account Data Stream | Account | Other |
| Banker Data Stream | Banker | Other |
| Branch Unit Data Stream | BranchUnit | Other |
| Branch Unit Related Record Data Stream | BranchUnitRelatedRecord | Other |
| Card Data Stream | Card | Other |
| Case Data Stream | Case | Other |
| Contact Data Stream | Contact | Other |
| Coverage Type Data Stream | CoverageType | Other |
| Financial Account Address Data Stream | FinancialAccountAddress | Other |
| Financial Account Balance Data Stream | FinancialAccountBalance | Other |
| Financial Account Data Stream | FinancialAccount | Other |
| Financial Account Party Data Stream | FinancialAccountParty | Other |
| Financial Goal Data Stream | FinancialGoal | Other |
| Financial Goal Party Data Stream | FinancialGoalParty | Other |
| Financial Plan Data Stream | FinancialPlan | Other |
| Financial Portfolio Data Stream | FinAssetPortofiloTgtAlloc | Other |
| Insurance Policy Data Stream | InsurancePolicy | Other |
| Party Expense Data Stream | PartyIncome | Other |
| Party Financial Asset Data Stream | PartyFinancialAsset | Other |
| Party Financial Liability Data Stream | PartyFinancialLiability | Other |
| Party Income Data Stream | PartyExpense | Other |
| Person Life Event Data Stream | PersonLifeEvent | Other |
| Producer Data Stream | Producer | Other |
| Record Alert Data Stream | RecordAlert | Other |
| Topic Data Stream | Topic | Other |