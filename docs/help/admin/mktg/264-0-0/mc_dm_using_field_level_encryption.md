---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc889704d249fc4a51ee5192c4e619fd60de433470c5c00e0aeff189af881162
title: Use Distributed Marketing with Field Level Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_using_field_level_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_using_field_level_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70471f9a6b89a8ba5c2e4c3488a31ea292906978d7c109728d764e2d95582952
description: Keep these considerations and limitations in mind when you use Distributed Marketing with Marketing Cloud Engagement accounts that use Field Level Encryption.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Use Distributed Marketing with Field Level Encryption

Keep these considerations and limitations in mind when you use Distributed Marketing with Marketing Cloud Engagement accounts that use Field Level Encryption.

General Considerations:

- The Distributed Marketing entry source data extensions and personalization data extensions can’t have encrypted fields.
- Journeys must be configured to use encrypted email addresses and phone numbers. Review considerations for each supported channel for journey configuration changes.
- A value must exist for email addresses and phone numbers in CRM. This value is included in the Distributed Marketing injection payload (API). If the event data extension is configured without the fields (see channel considerations), this value isn’t stored in Marketing Cloud Engagement by Distributed Marketing. Also, this value can be encrypted.
- Recipients including Contacts, Leads, and Person Accounts must be synchronized into Marketing Cloud Engagement before sending through Distributed Marketing. When using synchronized data extensions, Marketing Cloud Engagement polls objects on a configurable interval. This interval is the minimum amount of time a user must wait before sending through Distributed Marketing after adding a recipient. It's also the minimum wait time when updating the email address or mobile number of an existing recipient.

Email Considerations:

- Configure journeys to use the encrypted email address. The email address used for the recipient is the email address on the Marketing Cloud Engagement contact record, not the email address normally seen in the Distributed Marketing entry event data extension. When creating the journey’s event data extension, don't include the email field. When configuring journey settings, set the Default Email Address to Use email attribute from Contacts, and select the appropriate field.
- Configure a unique journey for each object type you support. When synchronizing CRM Contacts, Leads, or Person Accounts into Marketing Cloud Engagement, each is represented as a separate object in Marketing Cloud Engagement Contact Model. If your distributed marketing users send to more than one CRM object, you must configure a unique journey for each object type, where the Default Email Address is selected from the respective object.

SMS Considerations:

- Configure journeys to use the correct mobile number. The mobile number used for the recipient is the mobile number on the contact record, not the mobile number normally used in the Distributed Marketing entry event data extension. When configuring journey settings, set the Default Mobile Number to Use mobile number attribute from Contacts, and select the appropriate field.
- Configure a unique journey for each object type you support. When synchronizing CRM contacts, leads, or person accounts into Marketing Cloud Engagement, each is represented as a separate object in Marketing Cloud Engagement Contact Model. If your Distributed Marketing users send to more than one CRM object, you must configure a unique journey for each object type, where the Default Mobile Number is selected from the respective object.
- Ensure that the tokenized mobile number and Contact Key are opted in before sending through Distributed Marketing. In Distributed Marketing, the Contact Key is the Contact Id or Lead Id in CRM. The Contact Key is represented as the id in the event data extension. The id relates to the subscriber on the Subscriber Key.