---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b07f0d3735ae20cd7f9c26197cece19a11097067b9996ea8121a26ba2157a24a
title: Configure Opt-Out Keywords in Messaging Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_opt_out_keywords.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_opt_out_keywords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fda4833b130021bbd9a84a839a6e0d476994b68564ba48dc6fafe0f387307ff9
description: By default, enhanced chat channels include the words cancel, stopall, stop, unsubscribe, end, and quit as opt-out keywords. When a shopper sends one of these single-word responses, the agent ends the session and updates the shopper’s opt-out settings. If the shopper starts a new session and sends a message, the agent treats it as a new opt-in.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Opt-Out Keywords in Messaging Channels

By default, enhanced chat channels include the words cancel, stopall, stop, unsubscribe, end, and quit as opt-out keywords. When a shopper sends one of these single-word responses, the agent ends the session and updates the shopper’s opt-out settings. If the shopper starts a new session and sends a message, the agent treats it as a new opt-in.

When these words appear inside a sentence, such as “I want to cancel my order,” they don’t trigger the automated opt-out process.

To deliver the shopper experience you want, modify these keywords.

1. From Setup, in the Quick Find box, enter and select **Messaging Settings**.
2. Click the name of your enhanced chat channel.
3. In **Messaging Consent Settings**, click the dropdown menu at the end of the row, and select **Edit Language**.
    
    ![Message consent settings for a language](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_message_consent_settings.png)
4. In **Opt-Out Keywords**, add, edit, or remove keywords.
5. Review the **Opt-Out Confirmation** message, which privacy regulations require.
6. Save your changes.
    
    ![Opt-out keywords field in consent settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_opt_out_keywords.png)
7. Repeat these steps for each language you support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The keywords Revoke and Opt Out are included by default in enhanced chat channel settings. However, they aren’t visible, so you can’t edit them in the messaging consent settings.

#### See Also

- [Customize the Messaging Opt-In and Opt-Out Experience](https://help.salesforce.com/s/articleView?id=service.messaging_consent_status.htm&type=5&language=en_US)