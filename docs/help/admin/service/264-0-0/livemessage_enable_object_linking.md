---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e046e30268ecc7bc5f5fb5a36cd657d362039279296cdf75bb8296625247c31d
title: Track Messaging Users in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/livemessage_enable_object_linking.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.livemessage_enable_object_linking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 736c8a3e172ed4ab7f723c1b22cfe48b19cd7f9518194afb5f4feccca7582d39
description: When a customer messages your company, Salesforce creates a messaging user record for them. The messaging user record can include the customer’s name, phone number or Facebook name, and consent status. Messaging user records are required for your recipients, even if you’re sending messages to contacts, employees, or person accounts.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Track Messaging Users in Salesforce

When a customer messages your company, Salesforce creates a messaging user record for them. The messaging user record can include the customer’s name, phone number or Facebook name, and consent status. Messaging user records are required for your recipients, even if you’re sending messages to contacts, employees, or person accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="livemessage_enable_object_linking__d324e297"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="livemessage_enable_object_linking__d324e297" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced Web Chat v1, Enhanced Web Chat v2, Enhanced
              WhatsApp, Enhanced Facebook Messenger, Enhanced SMS, Enhanced Apple Messages for
              Business, Enhanced LINE, and Bring Your Own Channel</td>

          </tr>
        </tbody>
      </table>

A messaging user record is created for each channel the customer uses. For example, a single contact may be represented by two messaging user records: one for their Facebook Messenger interactions with your company, and one for their SMS interactions. By linking messaging user records to contacts or other Salesforce records, you can get a full picture of the customer’s interactions with your service team.

View the history of a messaging user’s exchanges with your company in the Messaging Sessions related list.

![Messaging Sessions related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/messaging/sessions_related_list.png)

- **[Create Messaging Users](https://help.salesforce.com/s/articleView?id=service.messaging_import_user_data.htm&release=264.0.0&type=5)**  
    Salesforce automatically creates messaging user records for customers when they message your business. However, you can also mass-create messaging user records for WhatsApp and SMS channels.
- **[Messaging User Fields](https://help.salesforce.com/s/articleView?id=service.livemessage_messaging_user_fields.htm&release=264.0.0&type=5)**  
    Messaging user records represent a link between a messaging channel and a user. The messaging user record includes details like the customer’s name, phone number or Facebook name, and consent status, and allows you to quickly review all messaging sessions that took place with the customer in a channel.