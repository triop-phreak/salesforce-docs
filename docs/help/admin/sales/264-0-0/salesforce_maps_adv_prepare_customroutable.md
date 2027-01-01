---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c322e3eef4755c89332ce0ef46f62f3bb7975fd3140f8c7e438e54bcb54af83
title: Create a Custom Routable Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_prepare_customroutable.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_customroutable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1077a327ac4684ba28186dc88cad14a13777c7fc01b9bfee42650ed6d12456e
description: "Salesforce Maps Advanced comes with the following standard routable objects: accounts, cases, contacts, leads, and opportunities. If you want to use a different object containing location data for your customers, create a custom routable object."
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create a Custom Routable Object

Salesforce Maps Advanced comes with the following standard routable objects: accounts, cases, contacts, leads, and opportunities. If you want to use a different object containing location data for your customers, create a custom routable object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18744e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18744e60 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18744e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

After you create your custom object in Object Manager, create a lookup relationship between your object and the Maps Advanced Route Waypoint object.

1. From Setup, in the Quick Find box, enter Object, and then select **Object Manager**.
2. Select the **Maps Advanced Route Waypoint** object.
3. Select **Fields & Relationships**, and then click **New**.
4. On the New Custom Field page, under Data Type, select **Lookup Relationship** and click **Next**.
5. From the Related To list, select your custom object, and click **Next**.
6. On the New Relationship page, specify the field label and field name, and then click **Next**.
    
    You use Consumer Goods, and your custom routable object is RetailStore. The field label is RW\_RetailStore, and the field name is RW\_RetailStore\_\_C.
7. Configure optional field-level security and other settings for the custom object, and then click **Save**.

#### See Also

- [_Salesforce Help_: Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_parent.htm&type=5&language=en_US)