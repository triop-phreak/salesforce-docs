---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db9c327665c43e31f08bde71f199e527d17f2841d936362cb0a6fbe7cc7259bc
title: Create a Report on Usage by User ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_report_userid.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_userid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2f644626adb3b9a61daf10c587dbd00c45023eae7e392ec325072f6289a4af3
description: Build a Data 360 report that uses the User ID field to see which individual users are driving Agentforce credit consumption in your org. Because you build this report directly on the TenantEnrichedUsageEvent data lake object (DLO), you don't incur costs.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Create a Report on Usage by User ID

Build a Data 360 report that uses the User ID field to see which individual users are driving Agentforce credit consumption in your org. Because you build this report directly on the TenantEnrichedUsageEvent data lake object (DLO), you don't incur costs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3910e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3910e39 ">To create a Data 360 report</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3910e39 ">“Create and Customize Reports”</td>

          </tr>
        </tbody>
      </table>

See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") to make sure that you have all the required permissions to access Digital Wallet, access Data 360 objects, and create this report.

Before you begin, be sure that the TenantEnrichedUsageEvent DLO is added to a data space.

The User ID field in the TenantEnrichedUsageEvent DLO contains the 18-character, 005-prefix Salesforce user ID of the person who performed the action. With this field populated, you can group and filter your reports directly by user, so you can see exactly which individuals are driving credit consumption. This field is restricted to Employee Users using an Agentforce Employee Agent, meaning it only populates for authenticated internal employees interacting with internal-facing agents. It doesn’t capture user identifiers for external customers, guest users, automation/agentic users, or participants using public-facing Service Agents.

User ID is populated for Employee Agent events only, specifically:

 
| Usage Type | Description |
| --- | --- |
| Agentforce\_StandardAction | Standard actions executed by Employee agents |
| Agentforce\_CustomAction | Custom actions executed by Employee agents |

1. From the App Launcher, select **Data Cloud**.
2. Go to Reports, then click **New Report**.
3. In the category panel on the left, select **Data Cloud**.
4. Select the TenantEnrichedUsageEvent DLO, then click **Start Report**.
5. For Group Rows, select **User ID**.
6. For Columns, select the following:
    - Usage Type Developer Name — which credit type was consumed.
    - Resource ID or API Name — which resource was triggered by the user.
    - Units Consumed — the number of credits.
7. Click **Run**, then save the report.

The User ID field contains the 18-character, 005-prefix Salesforce user record ID. To see more details about the user in your report, such as first name, last name, username, department, cost center, or country, bring the standard User object into Data Cloud using the CRM connector, then join it to the Digital Wallet TenantEnrichedUsageEvent DLO on the User ID field. This method is likely to incur costs.

Then you can build reports such as these:

- Consumption by user name
- Consumption by team or department
- Consumption by region or country
- Any other grouping driven by fields on the User object

#### See Also

- [_Salesforce Help_: Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&language=en_US)
- [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.")