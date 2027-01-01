---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f8c0b6cb3900244bba3a40cbdb31a7c05512056f295c07a02be4cfd0ee108ed
title: Modify Topic_Config Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_topic_cnfg_ip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_topic_cnfg_ip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc469b859ae849eb46a9da98e6f2263215d643ed57195c3ea9760bfb270d9e17
description: The Get Topic Config agent action retrieves the prebuilt data configuration for a specific subagent. The agent action uses the Topic_Config Integration Procedure (IP) which provides the subagent's data configuration as a customizable JSON output. However, the output response JSON configuration differs for both Financial Services Standard objects and Financial Services Cloud Managed Package objects in the integration procedure.
products:
  - Financial Services
release: "264"
---
# Modify Topic\_Config Integration Procedure

The Get Topic Config agent action retrieves the prebuilt data configuration for a specific subagent. The agent action uses the Topic\_Config Integration Procedure (IP) which provides the subagent's data configuration as a customizable JSON output. However, the output response JSON configuration differs for both Financial Services Standard objects and Financial Services Cloud Managed Package objects in the integration procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143433e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143433e71 ">To modify Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143433e71 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

Let’s take an example:

- Objective: Your bank does not offer automotive loans or other loan services, so you want to remove loan-related accounts from the Financial Accounts list for the Financial Account Statement subagent so that reps can only select relevant accounts.
- Prebuilt configuration: This is the prebuilt data JSON for Financial Account Statement subagent in the Set Values Action element within the Topic\_Config IP. If you’re using the FSC Standard objects, the Set Values Action elements are visible under the CoreConfig node within the IP. If you're using the FSC Managed Package objects, the Set Values Action elements are visible under the PackageConfig node.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143433e115">Core Config</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143433e118">Package Config</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Core Config" class="slds-cell-wrap" style="vertical-align:top;" headers="d143433e115 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>JSON
{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"],
    "Types": [
      "Savings",
      "Checkings",
      "Automotive Loan",
      "Loan"
    ]
  },
  "FinancialAccountAddressConfig": {
    "AddressTypes": ["Statement Address"],
    "Roles": ["Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
                </td>

                <td data-label="Package Config" class="slds-cell-wrap" style="vertical-align:top;" headers="d143433e118 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>JSON
{
  "FinancialAccountConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"],
        "Types": [
      "Savings Account",
      "Checking Account",
      "Auto Loan",
      "Loan Account",
      "Mortgage"
    ]
  },
  "FinancialAccountAddressConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
- Modified JSON: Edit the value field in the Element Value Map for Set Values Action element to remove “Automotive Loan” and "Loan" from the “Types” parameter of CoreConfig. If you have PackageConfig, in the “Types” parameter, remove "Auto Loan", "Loan Account", and "Mortgage" values.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143433e157">Core Config</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143433e160">Package Config</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Core Config" class="slds-cell-wrap" style="vertical-align:top;" headers="d143433e157 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>JSON
{
  "FinancialAccountConfig": {
    "Roles": ["Owner"],
    "isHeldAway": ["false"],
    "Types": [
      "Savings",
      "Checkings",
    ]
  },
  "FinancialAccountAddressConfig": {
    "AddressTypes": ["Statement Address"],
    "Roles": ["Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
                </td>

                <td data-label="Package Config" class="slds-cell-wrap" style="vertical-align:top;" headers="d143433e160 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>JSON
{
  "FinancialAccountConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "isHeldAway": ["false"],
        "Types": [
      "Savings Account",
      "Checking Account",
    ]
  },
  "FinancialAccountAddressConfig": {
    "Roles": ["Primary Owner", "Joint Owner"],
    "IncludeAllAddress": true
  }
}
</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
- Result: Only savings accounts and checking accounts are visible in the Financial Accounts list for service reps to select from.

1. From the Integration Procedure list view page, select and open the Topic\_Config IP that you want to integrate with your agent.
2. Create a new version.
3. If you’ve enabled [Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_financial_account_management.htm&language=en_US), then navigate to CoreConfig node.
4. If you've installed the Financial Services Cloud Managed package and want to use financial account and related objects from the managed package, then navigate to PackageConfig node.
5. Click **FinancialAccountStatement** Set Values Action element.
6. In the Element Value Map, go to the **Value** field and modify the data configuration JSON values.
7. Click **Save**.
8. Activate the Integration Procedure.

When creating a case for request statement copies using Agentforce, reps can only see the customer's Savings accounts and Checking accounts in the Financial Accounts list.