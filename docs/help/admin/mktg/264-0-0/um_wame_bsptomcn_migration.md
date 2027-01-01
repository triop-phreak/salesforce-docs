---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 000d45942f9d11f42c5b735b9910620b7e8f24fba05d699da61def635c7a1d9e
title: Migrate a WhatsApp Number from Another BSP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_wame_bsptomcn_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_wame_bsptomcn_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 409e340cfe72e068583df87053f2f478691eb14037531a8ac77a87a6722a742e
description: Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Migrate a WhatsApp Number from Another BSP

Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.

Before you migrate the WhatsApp number, review these requirements.

- You have access to the Meta Business Manager.
- The existing WhatsApp Business Account (WABA) is approved and has a valid payment method.
- Two-step verification is turned off for the phone number. An existing PIN requirement can block registration under the destination account.
- You can receive a verification code by text message or call on the phone number.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_important.png)

Important If you move fully to Salesforce, removing the current BSP as the partner stops every phone number in the WABA from working until you migrate it. Migrate all numbers in that WABA. You can't migrate only some numbers and leave the others with the BSP.

1. Remove the current BSP as the partner on the existing messaging account in Meta.
    
    If you're keeping your current BSP, skip this step.
    
    1. Log in to Meta Business Manager.
    2. In the menu, click **Settings**.
    3. Click **Messaging Account** and search for the messaging account.
    4. Click the **Partners** tab, and then click **Manage**.
    5. Click **Remove access**.
2. From Setup, in the Quick Find box, enter Your Numbers, and then select **Your Numbers**. To begin migrating your existing number, select **Create a WhatsApp Business Account**.
    1. Connect a Facebook business admin user.
    2. Start the migration from the Meta embedded sign-up flow.
    3. Enter the phone number to migrate, select text message or phone call as the verification method, and then click **Next**.
        
        If Meta sends a code, enter the six-digit code. If no field for the code appears, continue to the next step. In some migration scenarios, Meta skips code verification.
    4. Select your existing WhatsApp account. If you're using a WhatsApp account that you created while migrating another number from MCE, select that account.
    5. Review the assets that you're sharing with Salesforce and confirm.
    6. Back in Salesforce Setup, select the WhatsApp account and the migrated phone number.
3. Migrate the templates to the new messaging account.
    1. From Setup, in the Quick Find box, enter Your Numbers, and then select **Your Numbers**.
    2. Click the **Template Migration** tab, and then click **New Migration Job**.
    3. Enter the source WABA ID, and then click **Next**. The destination WABA ID is automatically filled.
    4. Review the details and confirm.
    5. In the **Template Migration Jobs** list, check the status column.
        
        The job takes up to 24 hours. When the status is **Successful**, your templates are ready.