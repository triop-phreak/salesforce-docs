---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c5dc36f38a0effe85961e1a4ce1284a15bd48df771c44a16f71e4d5006e58d2
title: Assign Salesforce Maps Routes to Non-User Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_routes_nonuser.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_routes_nonuser.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e9e93c922f780d8e2f61adea46d5ec5620340e3994343a0537f8dbef087cd8e
description: Extend desktop route management beyond individual user assignments by assigning routes to non-user objects, such as vehicles or trucks.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Assign Salesforce Maps Routes to Non-User Objects

Extend desktop route management beyond individual user assignments by assigning routes to non-user objects, such as vehicles or trucks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9490e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9490e80 ">To configure route objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9490e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Open the Maps Route object.
3. On the **Fields & Relationships** tab, create a Lookup field to the object that you want to assign routes to (for example, Vehicle).
4. Save the field.
5. Open Salesforce Maps.
6. On the **Routes** tab, click **New** and create a route.
7. In the search box, search for and select the non-user object.
8. Select the date that the route is scheduled for, and then click **Save**.