---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5932e793900b1051e8562e6867cdaba6f97de473cd5804a82ae2998f2891e67e
title: Set Up Trade Promotion Effectiveness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_tpe_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_tpe_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85fc761dfc8859c005a3c73ce04128c0b60e369d46d65e047d540d5229b5fee1
description: All actions required to set up TPE dashboards are executed from a guided setup in TPM.
products:
  - Consumer Goods
release: "264"
---
# Set Up Trade Promotion Effectiveness

All actions required to set up TPE dashboards are executed from a guided setup in TPM.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22560e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22560e63 ">To setup Trade Promotion Effectiveness and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22560e63 ">CRM Analytics Admin Plus, Trade Promotion Effectiveness Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Feature Settings**.
2. Under Consumer Goods Cloud, go to the **TPE Dashboard Configuration** section.
3. Under Permission Set for TPE, click **Assign TPE Permission Set** and assign the RI for CG Admin permission set to the admin who sets up and configures TPE dashboards.
4. If your Salesforce org isn’t yet enabled for CRM Analytics, under Enable CRM Analytics, click **Set Up**.
    
    The setup wizard creates an app in CRM Analytics for Consumer Goods and enables Analytics in your Salesforce org.
5. Click **Assign CGCloud Analytics User Permission Set** and assign the RI for CG User permission set to an integration user who uploads the datasets in CRM Analytics.
6. Under Configure and Install TPE, click **Select Promotion Dataset** and select a dataset that has details of promotion based on sales, spending, and revenue.
    
    To view and select a promotion dataset in the guided setup, save it with the prefix TPE\_Promo\_ in CRM Analytics.
7. Click **Select Promotion Tactic Dataset** and select a dataset that has details of tactics used in promotions based on spend types.
    
    To view and select the dataset in the guided setup, save it with the prefix TPE\_PrTactic\_ in CRM Analytics. Match the name after the prefix with other related datasets. For example, if your promotion dataset is TPE\_Promo\_Sample01, name this dataset TPE\_PrTactic\_Sample01.
8. Click **Select Account Plan Dataset** and select the dataset that has the details of the account and product volume, revenue, and spend.
    
    To view and select the dataset in the guided setup, save it with the prefix TPE\_AccPlan\_ in CRM Analytics. Match the name after the prefix with other related datasets. For example, if your promotion dataset is TPE\_Promo\_Sample01, name this dataset TPE\_AccPlan\_Sample01.
9. Click **Select Exported Measure Codes Dataset** to select the dataset that has the list of all KPIs from the Promotion, Promotion Tactic, and Account Plan datasets.
    
    To view and select the dataset in the guided setup, save it with the prefix TPE\_KPIList\_ in CRM Analytics.
10. To install the application with the selected datasets, click **Install**.
11. Under User Permission Set for TPE, click **Assign TPE User Permission Set** and assign the RI for CG User permission set to a user to access and view TPE dashboards.

To see your data in the dashboards after you install Trade Promotion Effectiveness, schedule your app to refresh.