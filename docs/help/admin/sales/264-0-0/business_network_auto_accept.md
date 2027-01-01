---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc4087d511ed4e1bbf26cd01db5687553e74acc34a57a76e2fbe7dff6184106f
title: Criteria for Automatically Accepting Related Records from a Connected Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/business_network_auto_accept.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.business_network_auto_accept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f951671ae4179484722fa60c594d934cafd6151b81a9ddbf81cb3923f0868ce7
description: With Salesforce to Salesforce, if you accept a parent record that’s forwarded from a connected organization, any related or child records sent with it are automatically accepted as long as certain criteria are met.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Criteria for Automatically Accepting Related Records from a Connected Organization

With Salesforce to Salesforce, if you accept a parent record that’s forwarded from a connected organization, any related or child records sent with it are automatically accepted as long as certain criteria are met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145433e81">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145433e81 ">To accept or reject records:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145433e81 ">Read and Edit on the record</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Salesforce to Salesforce is scheduled for retirement as of Spring ’27. See [Salesforce to Salesforce Retirement](https://help.salesforce.com/s/articleView?id=005103355&type=1&language=en_US).

Here’s the criteria for automatically accepting related or child records.

- The child’s object type is published to your connection and your connection is subscribed it.
- The parent record must already be accepted in the organization.
- The record must be related to the parent record.
- The related record cannot have two master records.
- The related record cannot have multiple relationships to the same parent object.
- The connection owner must be an active user.
- The owner of the parent record must be an active user.

Here’s criteria for attachments to be automatically accepted along with their parent.

- The Attachment object type is published to your connection and your connection is subscribed to the object.
- The parent record for the attachment is shared with the connection.
- The attachment is not marked “Private.”
- The Share With Connections option on the attachment is selected.
- The attachment is 20 MB or less.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important When related records are accepted automatically, there may be a slight delay before they are visible in the related list of the parent record. Additionally, when a related record is shared using the **Manage Connections** link in the related list of a parent record, there may be a slight delay before the Sent Connection Name displays.

If a related record does not meet the criteria for automatic acceptance, it will need to be manually accepted from its object tab. For example, an opportunity record will need to be accepted from the Opportunities tab. A child record that needs to be manually accepted will display with the parent record name so that it can be properly assigned.

#### See Also

- [Subscribe to Fields in Salesforce to Salesforce](https://help.salesforce.com/s/articleView?id=sales.business_network_subscribe_to_fields.htm&release=264.0.0&type=5 "When you accept an invitation from a business partner to join Salesforce to Salesforce, you can subscribe to fields that your business partner has published and map those fields to your fields. When your business partner updates the fields on a record that you’re sharing, the fields will be updated on the shared record in your organization.")
- [Forward Records to Another Salesforce Organization](https://help.salesforce.com/s/articleView?id=sales.business_network_assign_records.htm&release=264.0.0&type=5 "To share records with a connected organization using Salesforce to Salesforce, you forward them or assign them to a queue. You can forward the same records to multiple connected organizations.")