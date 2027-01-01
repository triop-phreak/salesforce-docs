---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d8ade06dbdbf21b489c2c9eba0588b35d1d4e7d16dfda86fa26e1cb9fe8773f
title: Create the Integration Procedure with the Email Action (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_the_integration_procedure_with_the_email_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_with_the_email_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21eb76749e2d94e3653d63e532702f0ea422ab97e4a0b8bfa6de2c5ae37afa2f
description: For the managed package runtime, after you create the email template and select the recipient, you can create an Integration Procedure that sends an email to a Contact.
products:
  - Omnistudio
release: "264"
---
# Create the Integration Procedure with the Email Action (Managed Package)

For the managed package runtime, after you create the email template and select the recipient, you can create an Integration Procedure that sends an email to a Contact.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Integration Procedures tab and click **New**.
2. Provide an **Integration Procedure Name**, a **Type**, and a **SubType**, and click **Save**.
3. Drag an Email Action component into the Structure panel.
4. Make sure the **Use Template** box is checked.
5. Copy the Email Template Id into the **Select Email Template** field.
6. A drop-down list appears with an item that looks like this: **Simple\_Email\_Template\_1580943234381**. Select the list item. The list item replaces the Id in the field.
7. In the **Email Target Object Id** field, type %contact%.
8. Check the **Save As Activity** box.

What’s next: [Test the Integration Procedure with the Email Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_test_the_integration_procedure_with_the_email_action.htm&release=264.0.0&type=5 "For the managed package runtime, after you have created the Integration Procedure with the Email Action, your final task is to test it.").