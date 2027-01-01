---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a311de0700ec2eb3da5161eaf29a46d011585e0f05d1ac9bd7ae05a865ea8aa
title: Create a Custom Object to Store Predictive Maintenance Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_connected_vehicle_predictive_maintenance_custom_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_predictive_maintenance_custom_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02b3c667e1932616985e4571a454c4fe5cac5d3258f2c081f042deedbc1f71b0
description: Create a custom object in Automotive Cloud that stores key information related to a diagnostic code and its related information, such as the estimated time required for repair, maximum and minimum cost of repair, and the type of issue. When Qualcomm Car to Cloud shares event data, Mulesoft uses the information in this custom object to share details about an estimated repair with the customer.
products:
  - Automotive
release: "264"
---
# Create a Custom Object to Store Predictive Maintenance Information

Create a custom object in Automotive Cloud that stores key information related to a diagnostic code and its related information, such as the estimated time required for repair, maximum and minimum cost of repair, and the type of issue. When Qualcomm Car to Cloud shares event data, Mulesoft uses the information in this custom object to share details about an estimated repair with the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18417e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18417e63 ">To create custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18417e63 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

1. In Object Manager, click **Create | Custom Object**.
    1. For Label, enter DTC Mapping.
    2. For Object Name, enter DTCMapping.
    3. Fill out other details as required.
    4. Save your changes.
2. Click **Fields & Relationships**.
3. Click **New**.
    1. Create a Text type field.
    2. For Label, enter Name.
    3. Save your changes.
4. Click **Fields & Relationships**.
5. Click **New**.
    1. Create a Text type field.
    2. For Label, enter Description.
    3. Save your changes.
6. Click **Fields & Relationships**.
7. Click New.
    1. Create a Currency type field.
    2. For Label, enter Maximum Repair Cost.
    3. Save your changes.
8. Click **Fields & Relationships**.
9. Click **New**.
    1. Create a Currency type field.
    2. For Label, enter Minimum Repair Cost.
    3. Save your changes.
10. Click **Fields & Relationships**.
11. Click **New**.
    1. Create a Number type field.
    2. For Label, enter Estimated Time In Days.
    3. Save your changes.