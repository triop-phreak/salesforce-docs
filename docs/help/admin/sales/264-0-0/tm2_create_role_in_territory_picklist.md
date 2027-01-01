---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b626981c4b329333ce21e5c12dc4d07cd337a06594030631f1c5e92c144ae9d6
title: Define a Picklist for Territory User Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_create_role_in_territory_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_create_role_in_territory_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88f10362e045238c1edc8b9ac2fa7abc253d8ae8287606ec96a2e174a0b76dd5
description: Specify which roles apply to users assigned to territories. Roles appear in the Role in Territory picklist for territory models in Active and Planning states.
products:
  - Sales Cloud
release: "264"
---
# Define a Picklist for Territory User Roles

Specify which roles apply to users assigned to territories. Roles appear in the Role in Territory picklist for territory models in Active and Planning states.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Developer</strong> and <strong>Performance</strong> Editions and in
                <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71530e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71530e75 ">To define picklists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71530e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for user territory associations, go to the fields area.
2. Click **Role in Territory**, and then click **New**.
3. Enter your picklist values and click **Save**.
    
    The values you entered are now available for selection from the Role in Territory picklist on the territory’s Users Assigned edit page.
    
    Keep in mind that those values aren’t available for translations, because Translation Workbench doesn’t support translating picklist values and fields in user territory associations.