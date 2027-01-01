---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d6d03648a3cf166f81514c1eb9076a8bd1b40a93d5b478167db204b265c231
title: Create Party Role Relationships for Rebate Program Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_partyrolerelationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_partyrolerelationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 400d1f2cb553b2ca9541ce9ad9f6ffa7c8c92502bad8bc09535ae7a2746cd5fa
description: Define the relationship of two accounts or two contacts that are related to each other by using Party Role Relationship records. Some relationships can be reciprocal, such as the parent-child relationship between a distributor and their regional subsidiary. Some relationships can be linear, such as the relationship between two regional dealers that are subsidiaries of the same ship-to account.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Party Role Relationships for Rebate Program Members

Define the relationship of two accounts or two contacts that are related to each other by using Party Role Relationship records. Some relationships can be reciprocal, such as the parent-child relationship between a distributor and their regional subsidiary. Some relationships can be linear, such as the relationship between two regional dealers that are subsidiaries of the same ship-to account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Ship and Debit Process Management enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4533e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4533e66 ">Create account account relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4533e66 ">Ship and Debit Process Management Admin permission set </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Party Role Relationships**.
2. Click **New**.
3. For Role Name, enter the primary role in the relationship.
4. For Related Role Name, enter the secondary role in the relationship.
5. For Relationship Object Name, select either Account Account Relationship or Contact Contact Relationship.
6. If the relationship isn’t reciprocal, or if one reciprocal role was already created with this selection, select **Create Inverse Role Automatically**.
7. For Related Inverse Record, select the reciprocal role record if you already created it.
8. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

A manufacturer wants to model the relationship between a distributor and their regional subsidiaries and the relationship between the regional subsidiaries. Here are the key details of the records.

- Record 1: Distributor to Distributor Regional Subsidiary Relationship
    - Role Name: Distributor
    - Related Role Name: Distributor Regional Subsidiary
    - Relationship Object Name: Account Account Relationship
    - Create Inverse Role Automatically: True
- Record 2: Distributor Regional Subsidiary to Distributor Regional Subsidiary
    - Role Name: Distributor Regional Subsidiary
    - Related Role Name: Distributor
    - Relationship Object Name: Account Account Relationship
    - Related Inverse Record: Distributor-Distributor Regional Subsidiary-AAR (Record 1)
- Record 3: Distributor Regional Subsidiary to Distributor Regional Subsidiary Relationship
    - Role Name: Distributor Regional Subsidiary
    - Related Role Name: Distributor Regional Subsidiary
    - Relationship Object Name: Account Account Relationship