---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15bd50957dadc25ad7f17c430f68b4cc8c9856283600bd583a7b9ccc87d6d1f8
title: Set Up a Route Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_setup_route_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_setup_route_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7e32170eb264dc16bfa385db1aa7e52bd63fb4ba07aa2f60843555757609d67
description: Use route templates to set up route types for various markets, and assign tour templates and visit types. Create various reusable routes by using route templates and in turn, create van-sales tours from the routes for warehouse drivers.
products:
  - Consumer Goods
release: "264"
---
# Set Up a Route Template (Enhanced Model)

Use route templates to set up route types for various markets, and assign tour templates and visit types. Create various reusable routes by using route templates and in turn, create van-sales tours from the routes for warehouse drivers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12803e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12803e64 ">To create or modify a route template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12803e64 ">Direct Store Delivery for Consumer Goods Offline Mobile App</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note You can't use an inactive route template to create routes.

1. From the App Launcher, find and select **Route Templates**.
2. Click **New**.
3. Enter the route template name, description, and sales org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note You can’t edit a sales org after you create the route template.
4. To associate a route template with a tour template and visit template, select the relevant tour and visit templates.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note To delete a route template, use the Delete button on the Details page. You can’t delete a route template if an active route is referencing the route template.