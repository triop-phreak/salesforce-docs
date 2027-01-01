---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff6dc8ef23bc986ab0020c56c717b547712f6a3bf1b9e1f2054c365000307958
title: Transactional Reconciliation in User-Initiated Sends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_transactional_reconciliation_user_initiated_sends.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_transactional_reconciliation_user_initiated_sends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2941461765228ece89b96421924e04d2555f8a34bbfe9f9db9081b0499c7c42
description: Transactional Reconciliation helps you track the final delivery status of each transactional email sent through a user-initiated send. When enabled, Marketing Cloud Engagement monitors messages and assigns a final disposition (Sent or Not Sent) based on delivery signals during the expiration window.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Transactional Reconciliation in User-Initiated Sends

Transactional Reconciliation helps you track the final delivery status of each transactional email sent through a user-initiated send. When enabled, Marketing Cloud Engagement monitors messages and assigns a final disposition (Sent or Not Sent) based on delivery signals during the expiration window.

To use Transactional Reconciliation, your send must reference a data extension created from the `Sendable_Reconcilable_Data_Extension` template. This template includes the reconciliation fields needed for message tracking.

For more information see, [How Transactional Reconciliation Works](https://help.salesforce.com/s/articleView?id=mktg.mc_es_configure_transactional_reconciliation_email.htm&type=5&language=en_US) and [Create a Sendable Data Extension for Transactional Reconciliation.](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sendable_data_extension_transactional_reconciliation.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note You can use Transactional Reconciliation only for transactional sends, and not for commercial or promotional email classifications.

1. In Email Studio, go to **Interactions** > **User-Initiated Emails**.
2. Open an existing send or create one.
3. On the **Properties** page, under **Send Management**, make sure that **Send Classification** is Transactional.
4. Under **Recipients**, click **Edit Recipients**, add the sendable reconcilable data extension you created to the **Targeted** list, and save the changes.
5. You can now see the **Transactional Reconciliation** section in your **Properties** page.
6. Select the **Reconcilable** checkbox.
7. Specify the **Reconciliation Expiration Time** in hours and save your changes.
8. Before you send your email, you can use the **Test Send** to review the reconciliation settings. You can find the reconciliation settings under **Send Properties**.