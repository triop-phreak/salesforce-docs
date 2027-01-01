---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c1c647d24e40bd75e4bb75023a2e852e90ce5f586168abd9f35640a32cd8fac
title: Subscribe to Objects with Salesforce to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_subscribe_to_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7889b86a0dd058371913d945d5bc53f26fd44d825a21d99eb5574fa46709eede
description: When you are connected to a business partner using Salesforce to Salesforce, you can subscribe to objects that your business partner has published. When you subscribe to an object, you map it to an object in your organization. Standard objects must map to standard objects in your organization, but you can map custom objects to any custom object. For example, if your business partner has published a custom object named Prospects, you can map that to a custom object named Client.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Subscribe to Objects with Salesforce to Salesforce

When you are connected to a business partner using Salesforce to Salesforce, you can subscribe to objects that your business partner has published. When you subscribe to an object, you map it to an object in your organization. Standard objects must map to standard objects in your organization, but you can map custom objects to any custom object. For example, if your business partner has published a custom object named Prospects, you can map that to a custom object named Client.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82775e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82775e81 ">To subscribe to published objects :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82775e81 ">Manage Connections</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

1. Click the **Connections** tab.
2. Select the connection to modify.
3. In the Subscribed Objects related list, click **Subscribe/Unsubscribe**.
4. To subscribe to an object, select the object from your organization that you want mapped to it. If you don’t want to subscribe to an object, select \--None--. Only objects that the connected organization has published will appear in the list.
5. Select Auto-Accept for an object if you want to automatically accept that object’s records when forwarded by your connected organization. This option only appears after you select a mapping. This option isn’t available for:
    
    - Child objects (Opportunity products, tasks, and public case comments are automatically accepted when the parent record is accepted. Notes and attachments are automatically accepted if marked public and the Share With Connections option is selected.)
    - Objects that have one or more master objects, such as custom junction objects or detail objects in a master-detail relationship.
6. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your business partner stops publishing an object to which you are subscribed, you are automatically unsubscribed from that object.

Once you have subscribed to an object, you can [map published fields](https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_fields.htm&release=264.0.0&type=5 "When you accept an invitation from a business partner to join Salesforce to Salesforce, you can subscribe to fields that your business partner has published and map those fields to your fields. When your business partner updates the fields on a record that you’re sharing, the fields will be updated on the shared record in your organization.") on that object to fields on your object. For example, you can map the Description field on leads to a custom field on leads called Partner Description. This would allow you to use your own field to describe the lead for users within your organization rather than using the description provided by your business partner.

These other considerations also apply.

- If you choose to auto-accept leads or cases, any active assignment rules in your organization run when a record is automatically accepted.
- In order to automatically accept a record shared by your connection, the connection owner for that record must be an active user.