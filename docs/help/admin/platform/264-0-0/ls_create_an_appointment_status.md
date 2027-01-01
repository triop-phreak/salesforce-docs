---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bae421456482ecd7afda43fa306e7b4d1629c93c92dfa497536a41fd86d14e26
title: Create an Appointment Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_an_appointment_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_an_appointment_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef0be2287c428799c4b6d0474c499ae42b67f920359ce8d7f7316ffb814908a3
description: Create and map custom appointment statuses to appointment categories. You can create multiple appointment statuses with the same status category, but you can’t map multiple status categories to the same appointment status.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create an Appointment Status

Create and map custom appointment statuses to appointment categories. You can create multiple appointment statuses with the same status category, but you can’t map multiple status categories to the same appointment status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43994e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43994e66 ">To change picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43994e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for service appointments, go to **Fields & Relationships**.
2. Click **Status**.
3. In the Status Picklist Values section, click **New**.
4. Enter a label and an API name.
5. Select a status category.
6. If you want to make the status the default for the master picklist, select **Default**.
7. Save your changes.