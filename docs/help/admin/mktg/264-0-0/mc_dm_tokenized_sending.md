---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24d9e20a579dea5b331ec2ffa9ee572f14051cbab8aa2431de43d7ea781e3b94
title: Use Distributed Marketing with Tokenized Sending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_tokenized_sending.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_tokenized_sending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 637a5a25786e8f6efabffe1abf9f01cea805c363ffb9ca18606252e55de317fb
description: Keep these considerations in mind when you use Distributed Marketing with Marketing Cloud Engagement accounts that use tokenized sending.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Use Distributed Marketing with Tokenized Sending

Keep these considerations in mind when you use Distributed Marketing with Marketing Cloud Engagement accounts that use tokenized sending.

General Considerations:

- The Distributed Marketing entry source data extensions and personalization data extensions can’t have encrypted fields. This setup is typical.
- Journeys must be configured to use tokenized email addresses and phone numbers. Review considerations for each supported channel for journey configuration changes.
- Sometimes users can't send to new or updated recipients immediately. Contacts, leads, and person accounts (recipients) must be synchronized into Marketing Cloud Engagement and exist on your token server before sending through Distributed Marketing. When using synchronized data extensions, Marketing Cloud Engagement polls objects on a configurable interval. This interval is the minimum amount of time a user must wait before sending through Distributed Marketing after adding a recipient. It's also the minimum wait time when updating the email address or mobile number of an existing recipient.

Email Considerations:

- Configure journeys to use the tokenized email address. The email address used for the recipient is the email address on the Marketing Cloud Engagement contact record. It's not the email address normally seen in the Distributed Marketing entry event data extension. When creating the journey’s event data extension, don’t include the email field. When configuring journey settings, set the Default Email Address to Use email attribute from Contacts, and select the appropriate field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If the email address stored in your CRM or Experience Cloud environment is the tokenized email address, you can configure journeys using the standard Distributed Marketing configuration.
- Configure a unique journey for each object type you support. When synchronizing CRM contacts, leads, or person accounts into Marketing Cloud Engagement, each is represented as a separate object in Marketing Cloud Engagement Contact Model. If your distributed marketing users send to more than one CRM object, you must configure a unique journey for each object type, where the Default Email Address is selected from the respective object.
- Ensure that the email address is in your token server. When sending in tokenized environments, Marketing Cloud Engagement doesn’t send to the plain text email address. It sends to the token, which is resolved at send time.

SMS Considerations:

- Configure journeys to use the correct mobile number. The mobile number used for the recipient is the mobile number on the contact record, not the mobile number normally used in the Distributed Marketing entry event data extension. When configuring journey settings, set the Default Mobile Number to Use mobile number attribute from Contacts, and select the appropriate field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If the mobile number stored in your CRM or Experience Cloud environment is the tokenized number, you can configure journeys using the standard Distributed Marketing configuration.
- Configure a unique journey for each object type you support. When synchronizing CRM contacts, leads, or person accounts into Marketing Cloud Engagement, each is represented as a separate object in Marketing Cloud Engagement Contact Model. If your distributed marketing users send to more than one CRM object, you must configure a unique journey for each object type, where the Default Mobile Number is selected from the respective object.
- Ensure that the mobile number is in your token server. Similar to an email address, Marketing Cloud Engagement sends to the tokenized number, not the plain-text number.
- Ensure that the tokenized mobile number and Contact Key are opted in before sending. In Distributed Marketing, the Contact Key is the Contact Id or Lead Id in CRM. The Contact Key is represented as the id in the event data extension. The id relates to the subscriber on the Subscriber Key.

#### See Also

- [Synchronized Data Sources in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_data_integration_for_your_account_with_synchronized_data_sources.htm&language=en_US)
- [Create a Mobile Opt-In Message in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_mobile_opt-in.htm&language=en_US)
- [Tokenized Sending](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_tokenized_sending1.htm&language=en_US)