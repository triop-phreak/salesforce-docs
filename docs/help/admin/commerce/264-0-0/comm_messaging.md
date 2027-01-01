---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c25063647ec207deb0e9773583af49dabffef7de599682793c923f2dd180168
title: Manage Customer Messages for B2B Stores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_messaging.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_messaging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04c5ac42da2d99be4b0d3870ffcc6c6a553a9ad3db5404a245d6f753eed85ea6
description: Use the Commerce Messaging workspace to manage and tailor customer messages, such as order confirmations and welcome emails.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Manage Customer Messages for B2B Stores

Use the Commerce Messaging workspace to manage and tailor customer messages, such as order confirmations and welcome emails.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Commerce Messaging requires the CommerceMessagingAddOn license, which is packaged with Commerce Growth or Advanced editions. You'll need an enhanced CMS workspace, the refreshed Commerce app, and the Commerce Admin permission set. Sending the Abandoned Cart email to buyers requires Marketing Cloud and Data 360 and it uses Data 360 credits. To send the other emails, you need Data 360. For more information about credit usage, contact your account executive. If you’re using Marketing Cloud to send automated emails to your customers, assign the store to the same data space used by Marketing Cloud. See [Set Up Data 360 for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_important.png)

Important Through Customer's use of Commerce Messaging, Customer understands and agrees that Customer is solely responsible for obtaining all necessary rights, consents, and authorizations, and providing privacy notices, disclosures, notifications or other requirements in connection with its use of Commerce Messaging.

- **[Available Messages in Commerce Messaging](https://help.salesforce.com/s/articleView?id=commerce.comm_messaging_messages.htm&release=264.0.0&type=5)**  
    Message email templates and flows can be accessed and customized from the Messaging workspace.
- **[Set Up an Email Domain for Commerce Messaging](https://help.salesforce.com/s/articleView?id=commerce.comm_messaging_email_domain.htm&release=264.0.0&type=5)**  
    To use Commerce Messaging for your B2B Commerce stores, you must have a valid email address to indicate who the message is from. You can use the default address provided by Salesforce or create a from address using an authenticated store domain to provide a branded experience.
- **[Customize Messages in Commerce Messaging](https://help.salesforce.com/s/articleView?id=commerce.comm_messaging_template.htm&release=264.0.0&type=5)**  
    Use the provided message templates to customize your messages. You can also update the message templates with your store logo and colors.
- **[Enable a Message in Commerce Messaging](https://help.salesforce.com/s/articleView?id=commerce.comm_messaging_enable_message.htm&release=264.0.0&type=5)**  
    After you’ve customized your message template, enable the message to begin sending messages. When a message is enabled, a flow is created for that message and store. The flow waits for specific events, like the placement of an order, and triggers message sending using Marketing Cloud services.
- **[Create Localized Email Templates in Your Store](https://help.salesforce.com/s/articleView?id=commerce.comm_buyermessaging_createlocalizedtemplates.htm&release=264.0.0&type=5)**  
    You can send custom Welcome, Order Confirmation, and Abandoned Cart emails to your customers in any language supported by your B2B store. Create email templates in each language, and then customize the email flows to trigger sending localized emails based on the language the customer selects in the store.
- **[Troubleshoot Commerce Messaging](https://help.salesforce.com/s/articleView?id=commerce.comm_messaging_reinstall.htm&release=264.0.0&type=5)**  
    If you don’t see a message or can’t enable it in the Messaging workspace, try these troubleshooting steps.