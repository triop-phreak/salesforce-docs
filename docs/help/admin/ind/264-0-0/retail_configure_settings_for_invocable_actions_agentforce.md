---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8368df4b2956ac303bdf346e7992f107ef75c3b51038f5c4b86493e3cb0df558
title: Configure Retail Execution Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_configure_settings_for_invocable_actions_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_configure_settings_for_invocable_actions_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42934f85a90d737051db73f9f53ed461cc46198d7987e438e1918361322a0d93
description: Configure the custom system settings for Apex variables in the out-of-the-box Apex classes shipped with the Consumer Goods Cloud managed package. These settings determine the number of records fetched from the objects and are used by the prompts in the Agent. Perform this task only if you want to modify the default configurations for the variables in the invocable actions.
products:
  - Consumer Goods
release: "264"
---
# Configure Retail Execution Invocable Actions

Configure the custom system settings for Apex variables in the out-of-the-box Apex classes shipped with the Consumer Goods Cloud managed package. These settings determine the number of records fetched from the objects and are used by the prompts in the Agent. Perform this task only if you want to modify the default configurations for the variables in the invocable actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92124e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e68 ">To save changes to Apex classes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e68 ">
              <p>Author Apex</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">CGCloud Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To configure the Apex class settings:

1. In Setup,find and select **Custom Settings**.
2. Find System Setting, and then click **Manage**.
3. Select the system setting you want to modify and click **Edit**.
    
    If you are upgrading to Consumer Goods Cloud Summer ’25 managed package and are unable to view the listed system settings, make sure you've sequentially uploaded the System\_Setting\_-\_NEW\_250.csv and System Setting - NEW 254.csv static resource files during the upgrade process. See [Additional Steps to Upgrade Managed Packages to Summer ’24](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_250.htm&type=5&language=en_US) and [Additional Steps to Upgrade Managed Packages to Spring ’25](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_254.htm&type=5&language=en_US).
4. Modify the Value field of the setting, depending on the amount of data to be summarized.
5. Save your changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92124e175">Apex Class or Invocable Action Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92124e178">Apex Class Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92124e181">System Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92124e184">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92124e187">Default Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Apex Class or Invocable Action Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d92124e175 ">GenAIAccountSummarizationOrderData</td>

            <td data-label="Apex Class Label" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d92124e178 ">Get Order Data</td>

            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Account_Summarization_Orders</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the number of recent orders to consider for account
              summarization.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Orders_Days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the days of past orders used to compute the order compliance data in
              the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="Apex Class or Invocable Action Name" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d92124e175 ">GenAIAccountSummaryComplianceData</td>

            <td data-label="Apex Class Label" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d92124e178 ">Get Compliance Data</td>

            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Account_Summarization_Visits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the number of recent visits to consider for account
              summarization.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Visits_Months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the months of past visits used to compute the visit compliance data
              in the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_CustomerTasks_Months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">
              <p>Specifies the months to compute the customer tasks compliance data in account
                summary. </p>
              <p style="margin-bottom:0;">Example: The due date is n months before or after today’s date, or the
                creation date is n months before today’s date.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="Apex Class or Invocable Action Name" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d92124e175 ">GenAIAccountSummaryPerformanceData</td>

            <td data-label="Apex Class Label" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d92124e178 ">Get Performance Data</td>

            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Orders_Months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the months of past orders used to compute the order performance data
              in the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Percent_Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the percentage of highest- and lowest-performing products to compute
              the order performance data in the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">20</td>

          </tr>
          <tr class="">
            <td data-label="Apex Class or Invocable Action Name" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d92124e175 ">GenAIAccountSummaryHealthAssessmentData</td>

            <td data-label="Apex Class Label" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d92124e178 ">Get Health Assessment Data</td>

            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Account_Summarization_Visits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the number of recent visits to consider for account
              summarization.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Visits_Months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the months of past visits used to compute the visit compliance data
              in the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_CustomerTasks_Months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">
              <p>Specifies the months to compute the customer tasks compliance data in account
                summary. </p>
              <p style="margin-bottom:0;">Example: The due date is n months before or after today’s date, or the
                creation date is n months before today’s date.</p>
            </td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Orders_Months</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the months of past orders used to compute the order performance data
              in the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">5</td>

          </tr>
          <tr class="">
            <td data-label="System Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e181 ">Acct_Sum_Percent_Products</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e184 ">Specifies the percentage of highest-and lowest-performing products to compute
              the order performance data in the account summary.</td>

            <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d92124e187 ">20</td>

          </tr>
        </tbody>
      </table>