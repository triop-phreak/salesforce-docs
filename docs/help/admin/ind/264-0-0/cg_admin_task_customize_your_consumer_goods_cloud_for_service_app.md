---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e1036a9f9d4dc5ab781f2100ecbdb1e9d8c938334ee180184a814fbc2a768b1
title: Customize Your Consumer Goods Cloud for Service App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_task_customize_your_consumer_goods_cloud_for_service_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_task_customize_your_consumer_goods_cloud_for_service_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41a2f05a32f5563cd42bcccb96b0d6c261f86914906ddc9a8cdbc1818ce31ccd
description: Use Lightning App Builder to configure and customize the Consumer Goods Cloud for Service app to suit your business needs. You can show or hide the tabs, and edit the fields that a service agent can view on this app.
products:
  - Consumer Goods
release: "264"
---
# Customize Your Consumer Goods Cloud for Service App

Use Lightning App Builder to configure and customize the Consumer Goods Cloud for Service app to suit your business needs. You can show or hide the tabs, and edit the fields that a service agent can view on this app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud for Service and Consumer Goods Cloud for Sales and Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46858e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e63 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46858e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter App Manager, and then select **App Manager**.
2. Click the dropdown next to the console app that you created, and then click **Edit**.
3. To show the Details tab on the app, select **Show Details Tab**.
4. To customize the Account object fields on the Details tab, enter the field names by using the predefined JSON format in the Custom JSON for Identification field. 
    
    For example, to add the Name, OwnerId, and ParentId fields to the Identification section, update the fields in the JSON format:
    
    `{ "fields": [ { "fieldApiName": "Name" }, { "fieldApiName": "OwnerId" }, { "fieldApiName": "ParentId" } ]}`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Exclude the namespace prefix when you add fields to the design attributes.
5. To show the Advanced Orders tab on the app, select **Show Advanced Orders Tab**.
6. To customize the Advanced Orders object fields on the Advanced Orders tab, enter comma-separated field name values in the Enter Order Fields field.
    
    For example, to show Order ID, Order Template, and Phase details on the Advanced Orders tab, enter
    
    Order\_Id\_\_c,Responsible\_\_c,Order\_Template\_\_c,Order\_Date\_\_c
    
    .
7. Save your changes.