---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efecb4f6af754adae03d82d2911782eaf9cc579758697f479c275701d46979e6
title: Create a Data 360 Salesforce Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/create_a_data_360_salesforce_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.create_a_data_360_salesforce_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21ce76f7613e21dcc5df90fa8932fe3f988d53d52eca8dc91fd75f8cbe16d858
description: Connect Data 360 to your org to establish a secure data pipeline that unifies customer service history with real-time product activity for a complete view of the customer.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create a Data 360 Salesforce Connection

Connect Data 360 to your org to establish a secure data pipeline that unifies customer service history with real-time product activity for a complete view of the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108709e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">To access Data 360 Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">System admin profile OR Data 360 Architect permission set </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">To manage Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">Data 360 Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">To manage Service Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">Service Cloud User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">To create and manage Agentforce Service agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108709e79 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
              site OR View Setup and Configuration AND be a member of the site AND have appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US&amp;type=5" target="_blank">role-based site access</a></td>

          </tr>
        </tbody>
      </table>

Make sure that you have Data 360 Architect and Service Cloud Admin permissions.

Proactive Service requires a link between Data 360 and Service Cloud to unify customer data. This connection triggers the system to monitor service history and product signals to identify customers who need assistance before they log a case.

1. From the App Launcher, find and select **Data Cloud**.
2. In Data Cloud, click the gear icon and then select **Data Cloud Setup**.
3. In the Quick Find box, find and select **Salesforce CRM**.
4. Click **New**.
5. Select **Connect to a Salesforce org**.
6. Authenticate the connection and select **Allow** when prompted.

#### See Also

- [Salesforce CRM Connector.](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&language=en_US)