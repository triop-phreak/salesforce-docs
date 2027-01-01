---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec1d74a6b14ee10fde4e703cac9df7025cc746e54b19d971b478c2b75cc7bd0e
title: Map a Sales Organization to User (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_map_sales_org_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_map_sales_org_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3723862864685bc6f60aa0294caf364efddffe514f6e2487bda3188162205cbe
description: Assign users to a sales org so that users can use Consumer Goods Cloud. You can assign a user to multiple sales orgs. A user can actively work in only one session of the default sales org and can work only with the data of the default sales org consistently. For example, a user who’s assigned to a sales org and is setting up a new activity can assign the accounts, products, and questions related to that particular sales org only.
products:
  - Consumer Goods
release: "264"
---
# Map a Sales Organization to User (Enhanced Model)

Assign users to a sales org so that users can use Consumer Goods Cloud. You can assign a user to multiple sales orgs. A user can actively work in only one session of the default sales org and can work only with the data of the default sales org consistently. For example, a user who’s assigned to a sales org and is setting up a new activity can assign the accounts, products, and questions related to that particular sales org only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From the App Launcher, find and select **Sales Organization**.
2. Select a sales org.
3. In the User related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38146e98">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38146e101">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d38146e98 d38146e101 ">Information</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">Sales Organization</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">Name of a sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">User</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">Name of a user.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d38146e98 d38146e101 ">Default Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">Default Visit Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">Default visit template showed when a user creates a visit on a mobile device. If
                  this field is empty, then the value defined in the System Settings is considered.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">Default Customer</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">Default customer showed when a user creats a visit on a mobile device. If this field
                  is empty, then the customer must be selected manually</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d38146e98 d38146e101 ">User Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">Work Begins</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">Start of work time in hh:mm time format. The start time of the job is applicable in
                  Visit Planning using Trip List and Multiple Visits. If this field is empty, then the value
                  defined in the System Settings is considered. If the value is not defined in the system
                  settings, then 9 is considered as the start time.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">Work Ends</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">End of work time in hh:mm time format. The end time of the job is applicable in
                  Visit Planning using Trip List and Multiple Visits.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e98 ">Works on Sunday / Monday / Tuesday/ Wednesday / Thursday / Friday / Saturday</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d38146e101 ">Indicates whether a user works on a day of the week.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.