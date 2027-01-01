---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2233027c920e97c912f7ad1480f2038f80756669fa2bae577afcd300bfc5fa8
title: Set Up Data 360 for Communications Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_settings_before_using_data_cloud_for_communications_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_settings_before_using_data_cloud_for_communications_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 436d8df4d285ef789d6bb42ef587ad79fb4bde66e9137caecf7a798084d102d1
description: Before you use the Communications Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Communications Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.
products:
  - Communications
release: "264"
---
# Set Up Data 360 for Communications Cloud

Before you use the Communications Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Communications Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Developer**, and **Unlimited** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112736e95">REQUIRED USER PERMISSIONS</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d112736e98">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="REQUIRED USER PERMISSIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d112736e95 ">To use <samp class="parmname">Data 360</samp> for Communications Cloud:</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d112736e98 ">
                <p>Salesforce org: Communications Cloud Admin</p>
                <p>AND</p>
                <p style="margin-bottom:0;"><samp class="parmname">Data 360</samp> org: Data Cloud Admin OR Data Cloud User</p>
              </td>

            </tr>
          </tbody>
        </table>

1. Review and complete all these steps in the Salesforce Data 360 documentation:
    
    - [Plan your Data 360 Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US).
    - [Create Data 360 Users and Assign Permissions](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US).
    - [Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
    - [Set Up the Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).
2. Verify the SSOT package version.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the Salesforce Standard Data Model SSOT is version 1.46 or later.
        
        If the version is earlier than 1.46, contact your Salesforce account representative.
3. Set up object and field permissions.
    1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data 360.
    2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    3. Find and select **Data 360 Salesforce Connector Integration**.
    4. Click **System Permissions**.
    5. Click **Edit**.
    6. Find and select the required Communications Cloud system permissions.
        
        You must enable the system permissions that allow access on all objects used for calculated insights and data streams.
    7. Save your changes.
    8. Click **Permission Set Overview**.
    9. Click **Object Settings**.
    10. Click the name of the object for which you want to give access.
    11. Click **Edit**.
    12. In Object Permissions, enable **Read** and **View All Records** permissions.
    13. In Field Permissions, enable **Read Access** for each field.
    14. Save your changes.
    15. Complete these steps for all Communications Cloud objects and objects that are used in the predefined data streams and calculated insights.

## Ingestion of External Communications Data Into Data 360

To ingest communications into Data 360, connect your external data source to Data 360. For example, you can bring in metadata from your network communications data providers to service usage and track service performance.

Various prebuilt connectors bring in external data into Data 360. The type of the connector depends on the data source. Review Data 360 documentation and complete the steps to set up and ingest data for transactions.

- [Ingestion API](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm&language=en_US&type=5)
- [Data Source Configuration in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5&language=en_US)
- [Connect and Ingest Data in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&type=5&language=en_US)
- [MuleSoft Anypoint Connector for Salesforce Data 360](https://help.salesforce.com/s/articleView?id=sf.c360_a_mulesoft.htm&language=en_US&type=5)