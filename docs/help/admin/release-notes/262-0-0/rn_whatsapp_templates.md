---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6acad04d9cca3cf95b02003c734ebf7c5885f67696ff1a8c7cd5c6f580732af
title: Streamline the Management of WhatsApp Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_whatsapp_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_whatsapp_templates.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79810ff738e54a237c07e62ffeb91f194d719d46db0fa68852f278dc5525ed6c
description: Build and manage Utility and Marketing WhatsApp templates directly in Salesforce. You can now create, edit, submit for approval, publish, and delete these template types in Messaging Component Builder. By managing WhatsApp templates directly in Salesforce, you save time and minimize synchronization issues with your WhatsApp Business Account (WABA). Previously, you had to create the WhatsApp templates and manage them in your WhatsApp Business account, and then import them into Salesforce.
products:
  - Cross Cloud
release: "262"
---
# Streamline the Management of WhatsApp Templates

Build and manage Utility and Marketing WhatsApp templates directly in Salesforce. You can now create, edit, submit for approval, publish, and delete these template types in Messaging Component Builder. By managing WhatsApp templates directly in Salesforce, you save time and minimize synchronization issues with your WhatsApp Business Account (WABA). Previously, you had to create the WhatsApp templates and manage them in your WhatsApp Business account, and then import them into Salesforce.

**Where:** This change applies to enhanced WhatsApp channels. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**How:** First, make sure that the org where you create the template has a unique WhatsApp Business Account (WABA) associated with it. A sandbox org and production org should each be associated with separate WABAs, for example. This ensures that Meta knows where to send the approved template.

To create a new template, in the Messaging Component Builder, apply the External Template format to a Notification messaging component. To submit it to Meta for approval, activate the template.

![Component Builder with the External Template format selected and rich content displayed in the Template Preview panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/messaging_component_whatsapp_template_preview.png)

#### See Also

- [_Salesforce Help:_ WhatsApp Templates](https://help.salesforce.com/s/articleView?id=service.messaging_whatsapp_templates_2.htm&language=en_US)