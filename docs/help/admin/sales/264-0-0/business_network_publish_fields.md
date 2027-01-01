---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6e317c09a75e0b8c827c5518fc7d69994c1eb9a24136112b4143bbd107678dd
title: Publish Fields in Salesforce to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_publish_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_publish_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326c8f7e109d0b8e20407c9bf7e9febc1b7523b8af4bdf4e0ee5873418a796fb
description: Once you publish an object, you can select which individual fields on that object are published. For standard objects that are published, a default set of fields is automatically published.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Publish Fields in Salesforce to Salesforce

Once you publish an object, you can select which individual fields on that object are published. For standard objects that are published, a default set of fields is automatically published.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81166e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81166e81 ">To publish fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81166e81 ">Manage Connections</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

1. Click the **Connections** tab.
2. Select a connection. You select publication options by connection.
3. In the Published Objects related list, click **Edit** next to the published object.
4. Select the fields you want to publish to your business partner. Deselect fields you no longer want to publish.
    
    You cannot publish fields that you do not have permission to edit. Changes to fields may not show up in the subscribing connection for up to 15 minutes while Salesforce refreshes the cache. This cache enables us to support larger transaction volumes and reduce the number of API calls that count against your organization's limits. You cannot publish rich text area (RTA) fields. Geolocation fields and latitude and longitude on standard addresses aren’t supported in Salesforce to Salesforce. By default, the following fields are published.
    
    - Account: Account Name, and, if you are using person accounts, Last Name
    - Attachment: Body, Content Type, File Name
    - Case: Subject
    - Case Comment: Body and Published
    - Contact: Last Name
    - Custom Object: Name
    - Lead: Last Name and Company
    - Opportunity: Name, Closed Date, and Stage
    - Product: Product Name
    - Task: Subject
    - Opportunity Product: Quantity, Sales Price
    
    Salesforce to Salesforce displays the API label for each field.
5. Click **Save**.

When you update the published fields for a connection, Salesforce sends an email notification to the connected organization. You can customize this email by editing the Update Connection communication template.

Your business partner is automatically unsubscribed to fields when you stop publishing a field, delete a custom field to which your business partner is subscribed, change the type of a field to which your business partner is subscribed, and change the size or precision of a long text area, text, percent, number, or currency field.

#### See Also

- [Subscribe to Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_fields.htm&release=264.0.0&type=5 "When you accept an invitation from a business partner to join Salesforce to Salesforce, you can subscribe to fields that your business partner has published and map those fields to your fields. When your business partner updates the fields on a record that you’re sharing, the fields will be updated on the shared record in your organization.")