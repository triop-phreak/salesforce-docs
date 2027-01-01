---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60e3d4e9254b3ae82c186d47319ca5966a0b04a450473d99dffdda3280cdc863
title: Create a Record Type for Connected Vehicle Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_services_eligibilitycreate_a_record_type_for_connected_vehicle_service_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibilitycreate_a_record_type_for_connected_vehicle_service_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b63f6aac4f428c2c594e85c1afff953f7a7fbb225bafa5397d66368a46b1afe0
description: Before you create eligibility rules for specific service process definitions, represent all service processes as products in Automotive Cloud. To distinguish service process products from other types of products in Product Catalog Management, create a Product record type for service processes.
products:
  - Automotive
release: "264"
---
# Create a Record Type for Connected Vehicle Service Processes

Before you create eligibility rules for specific service process definitions, represent all service processes as products in Automotive Cloud. To distinguish service process products from other types of products in Product Catalog Management, create a Product record type for service processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70955e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e63 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70955e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To list a service process as a service process product in Product Catalog Management, turn on both the New Service Process Definition Sync and Existing Service Processes Definitions Sync settings.

1. From Setup, go to **Object Manager**.
2. In the Quick Find box, enter Product, and then select **Product**.
3. Go to **Record Types**.
4. Click **New**.
5. For Record Type Label and Record Type Name, enter ServiceProcess.
6. To activate the record type, select **Active**.
7. To make the record type available to users with a specific profile, select **Make Available** next to a profile.
8. To make the record type available for all profiles, select the checkbox in the header row.
9. Click **Next**.
10. Save your changes.