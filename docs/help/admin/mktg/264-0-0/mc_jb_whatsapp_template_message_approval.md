---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b95f3db44e9342e93f630c7ee6e95286d78039c2eac6709a44b6623e1136a15
title: Create a WhatsApp Template Message for Approval in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_template_message_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_template_message_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed535a1c21bc7626ae1274c7daa6d7620803bd7803d2ea6619d578f55dc822b7
description: Create templates for your transactional messages. Before you start sending, WhatsApp must approve your template message. While waiting for approval, you can send session messages.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a WhatsApp Template Message for Approval in Marketing Cloud Engagement

Create templates for your transactional messages. Before you start sending, WhatsApp must approve your template message. While waiting for approval, you can send session messages.

- **[Create a WhatsApp Template Message (Meta)](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_template_message_approval.htm&release=264.0.0&type=5)**  
    Create templates for your transactional messages to use with your active WhatsApp Business accounts. Marketing Cloud Engagement supports text, image, and button message types.
- **[Create a WhatsApp Template Message (Sinch)](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_template_message_approval.htm&release=264.0.0&type=5)**  
    After your channel is approved, you can start creating templates for WhatsApp transactional messages.

## Create a WhatsApp Template Message (Meta)

Create templates for your transactional messages to use with your active WhatsApp Business accounts. Marketing Cloud Engagement supports text, image, and button message types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note You must get opt-in consent from your intended recipients before you send a template message. For opt-in best practices, see [Get Opt-In for WhatsApp](https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in/) (Meta).

After a template is approved, you can edit it one time every 24 hours.

1. From the dropdown list for your active WhatsApp Business account, select **Message Templates**.
    
    ![In the WhatsApp app, in the dropdown list for an active WhatsApp Business Account, the Message Templates option is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_whatsapp_message_template.png)
    
    1. If prompted, log in to the Facebook account associated with your business.
2. Select **Create Template**.
3. Choose a template category, and name your template.
4. Select a language, and click **Continue**.
5. Enter the message body.
    
    If you include a URL in your template message, ensure that the URL has a valid landing page and belongs to your business. A template with an invalid URL is rejected.
6. (Optional) Add a header, footer, and buttons.
    1. To add a media file to the header, select **Media** from the dropdown.
    2. Click **Add Sample**, and upload a JPG, PNG, PDF, or MP4 file from your computer.
        
        You can add only images, videos, and documents to a template message. Audio files aren’t supported.
    3. Click **Done**.
7. Submit your template request, and confirm your selected language.

You can view the status of your submitted template on the Message Templates.

## Create a WhatsApp Template Message (Sinch)

After your channel is approved, you can start creating templates for WhatsApp transactional messages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note After a template is approved, you can’t edit it. Instead, submit a new template message for approval. You can share an approved template across WhatsApp channels but not across business units.

1. From the AppExchange dropdown, select **Chat Messaging Setup**.
2. In the left navigation, click **Message Templates**.
3. Click **New Template**.
4. Select a registered account.
5. Name your template.
6. Select a template category from the dropdown.
7. Select the language from the dropdown.
8. Complete the Message Content section.
    
    If you include a URL in your template message, ensure that your URL has a valid landing page and belongs to your business. Templates with invalid URLs are rejected.
    
    1. Add an optional header.
    2. Complete the Message Body section.
    3. Add an optional footer.
    4. Add optional buttons.
9. Click **Submit Request**.

You can view the status of your submitted template in the Message Templates screen.