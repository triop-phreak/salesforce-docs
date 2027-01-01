---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d780933b0e1b2f0849c7b349558320005aa6ea2de0ffd5c2d9da4716516e498
title: Create Service Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_create_service_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_create_service_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cdc24ea051ddbb8379a88a3c5e66ea48697226bfeb40f4f8b919d0eed8fcbca
description: Organize your workforce by creating service territories from Salesforce Go.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create Service Territories

Organize your workforce by creating service territories from Salesforce Go.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8514e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8514e64 ">To create service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8514e64 ">Workforce Scheduling Admin</td>

          </tr>
        </tbody>
      </table>

For field use cases, tailor these territories to represent geographic regions—such as cities, counties, or neighborhoods—or functional areas such as field inspections, depending on your business needs. For on-site use cases, the territory's address is your branch's location. For utility customers, service territories can include specific business units such as Gas or Electric. If you plan to build out a hierarchy of service territories, create the highest-level territories first.

1. From Salesforce Go, search for and select **Workforce Scheduling Data & Permissions**.
2. Click **Create Service Territories** and then **New Service Territory**.
3. Enter the details that identify the service territory.
    
    - Name: the name of the service territory.
    - Active: whether the territory is available for scheduling. This checkbox is selected by default.
    - For on-site branches: In the address section, enter the branch's location.
    - Operating Hours: search for and select the operating hours for this service territory.
4. Save your changes.