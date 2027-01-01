---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 587fea0acbdf8e2bbe8f53785f6bd4483ba67ecd745c3a2e6a44b7268544ee94
title: Build Your Data 360 Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_services_programs_analytics_build_data_cloud_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_programs_analytics_build_data_cloud_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d309d6d11f2287b53d0c43b90359908ce37bb228a75e84a91a1dfa4b60acb563
description: Configure your Data 360 connection for Life Sciences Cloud. Data 360 is automatically provisioned in your Salesforce org.
products:
  - Life Sciences
release: "264"
---
# Build Your Data 360 Connection

Configure your Data 360 connection for Life Sciences Cloud. Data 360 is automatically provisioned in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197682e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197682e68 ">To access Data Cloud Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197682e68 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. To check if Data 360 is enabled on your Salesforce org, from Setup, in the Quick Find box enter Data Cloud Setup, and select **Data Cloud Setup Home**.
    
    If Data 360 is enabled, you can see details regarding your Data 360 instance on your home org along with your org’s details.
2. To enable data exchange between your org and Data 360, connect Data 360 to your Salesforce org.
    1. From Setup, in the Quick Find box, enter Salesforce CRM and select **Salesforce CRM**.
    2. Click **New**.
    3. Click **Connect to a Salesforce org**.
    4. After your org is connected, verify that the connection is visible and active.

#### See Also

- [_Salesforce Help_: Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&language=en_US)