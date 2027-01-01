---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca6d9a851fdf155fff45f9257bc5c2dbc66a4af6566d58310e69f44b62ba5a6d
title: Connect Your Public Sector and Data 360 Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_connect_data_cloud_pss_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_connect_data_cloud_pss_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a07bd628a57e875ba2c1c66566c5f14caf54c540acf2a8cd92ebb8f4da2a0144
description: After you set up a Data 360 org, connect Data 360 to your Salesforce org that has the Public Sector data.
products:
  - Public Sector
release: "264"
---
# Connect Your Public Sector and Data 360 Orgs

After you set up a Data 360 org, connect Data 360 to your Salesforce org that has the Public Sector data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35678e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35678e60 ">To connect Public Sector and Data 360 orgs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35678e60 ">
              <p>Salesforce org with Public Sector data: Data Cloud Salesforce Connector
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data 360 org: Data Cloud Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Log in to the Data 360 org.
2. From Setup, in the Quick Find box, enter Data Cloud Setup, and then select **Data Cloud Setup Home**.
3. In the Set Up Data Cloud section, for Connect Another Salesforce Org, click **Connect an Org**.
4. Click **New**.
5. Click **Connect to a Salesforce Org**, and click **Next**.
6. Enter a connection alias, and click **Proceed**.
7. Log in to the Salesforce org with your Salesforce admin user credentials.

Your Salesforce org is now connected to Data 360 as a data source.

#### See Also

- [Set Up a Salesforce Connection in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US)