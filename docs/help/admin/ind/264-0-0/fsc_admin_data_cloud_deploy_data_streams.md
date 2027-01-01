---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 845c6b9c25508cbdf692bb0f59b24195894137b6eb13a06f20f31887d22e10fa
title: Deploy Financial Services Cloud Data Streams (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_deploy_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_deploy_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4aa2f9e0596dfc87b7cbcd97b1ebadd67b5094d0777c3984fc762fe2a6e4992
description: Create a data stream to connect your Salesforce org to Data 360.
products:
  - Financial Services
release: "264"
---
# Deploy Financial Services Cloud Data Streams (Managed Package)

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247983e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247983e73 ">To use <span>Data 360</span> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247983e73 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. In Data 360, click the **Data Streams** tab.
2. Click **New**.
3. Select **Salesforce CRM**, then click **Next**.
4. In Salesforce Org, select **Salesforce.com**.
5. In the Custom Data Bundles, select **Financial\_Services\_Cloud\_Data\_Bundle\_Part1**.
6. Click **Next**.
7. Select a data space.
    
    By default, all fields from a data kit are deployed. A data kit requires fields with mappings, formula fields, and their source fields to be deployed. To deploy the data kit successfully, add fields to your org.
    
    Financial Account and Financial Account Role have the same name on the next screen. Note the sequence that the two Data Lake Objects display in this list.
8. Click **Next**.
9. In the **Name** column, update the name of each data stream to the Stream Name in the table.
10. Click **Deploy**.
11. Complete the steps to **Financial\_Services\_Cloud\_Data\_Bundle\_Part2**.

  
| Stream Name | Stream Source Object Name | Category |
| --- | --- | --- |
| Account Data Stream | Account | Profile |
| Alert Data Stream | Alert | Profile |
| Assets and Liabilities Data Stream | AssetsAndLiabilities | Profile |
| Card Data Stream | Card | Profile |
| Contact Data Stream | Contact | Profile |
| Financial Account Data Stream | FinancialAccount | Profile |
| Financial Account Role Data Stream | FinancialAccountRole | Profile |
| Financial Account Transaction Data Stream | FinancialAccountTransaction | Profile |
| Financial Goal Data Stream | FinancialGoal | Profile |
| Financial Goal Party Data Stream | FinancialGoalParty | Profile |
| Financial Holding Data Stream | FinancialHolding | Profile |
| Financial Plan Data Stream | FinancialPlan | Profile |
| Lead Data Stream | Lead | Profile |
| Insurance Policy Data Stream | InsurancePolicy | Profile |
| Party Expense Data Stream | PartyIncome | Profile |
| Party Income Data Stream | PartyExpense | Profile |
| Person Life Event Data Stream | PersonLifeEvent | Profile |
| Producer Data Stream | Producer | Profile |
| Securities Data Stream | Securities | Profile |
| Topic Data Stream | Topic | Profile |

#### See Also

- [Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&type=5&language=en_US)
- [Deploy a Data Stream from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_install_package_kit.htm&type=5&language=en_US)
- [Edit a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_stream.htm&type=5&language=en_US)