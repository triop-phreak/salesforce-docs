---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e894f657cf499c16563f6af271ac841a6cb328baf07f2392487f9bbd9be1c815
title: Migrate a WhatsApp Number from MCE to Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_wame_mcetomcn_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_wame_mcetomcn_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81277ad3a2fb4c4f61a93911566db1d68d86202d4b3814aa2246826bf5d28499
description: Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Migrate a WhatsApp Number from MCE to Unified WhatsApp

Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.

Before you migrate the WhatsApp number, review these requirements.

- You have access to the Meta Business Manager.
- The existing WhatsApp Business Account (WABA) is approved and has a valid payment method.
- You can connect numbers to the same WABA only if they belong to the same MCE business unit.
- You can receive a verification code by text message or call on the phone number.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_important.png)

Important Removing Salesforce as the partner stops every phone number in the WhatsApp Business Account (WABA) from working until you migrate it. Migrate all numbers tied to the messaging account (MA) and WABA to Unified WhatsApp. Numbers that you don't migrate stop working.

1. Remove Salesforce as the partner on the existing messaging account in Meta.
    1. Log in to Meta Business Manager.
    2. In the menu, click **Settings**.
    3. Click **Messaging Account** and search for the messaging account.
    4. Click the **Partners** tab, and then click **Manage**.
    5. Click **Remove access**.
        
        The **Partners** tab no longer lists any partners for the messaging account.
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
4. Sync Marketing Cloud Engagement with Meta.
    1. In Marketing Cloud Engagement, go to **Mobile Studio** > **WhatsApp**.
    2. Find your account name. From the dropdown menu, select **Sync with Meta**.
    3. Wait for the number to show a status of DELETED. Marketing Cloud Engagement removes the number from the table when the sync finishes.
        
        Wait until Marketing Cloud Engagement removes the number from the table before you continue. If the number is still in the table after 1 hour, select **Sync with Meta** again.
5. Connect the number to the Marketing Cloud Engagement.
    1. Click the migrated number in the **Messaging Platform Key** column.
    2. Go to the **Consent** tab and configure the consent keywords.
    3. Click **English**, and then configure the opt-in keywords and the opt-in confirmation message. To configure opt-in and opt-out keywords and messages for another language, click **Add Language**.
    4. Go to the **Details** tab, and then click **Configure for Marketing Cloud Engagement Messages**.
    5. Select the enterprise ID and the same business unit that you used before the migration.
    6. Click **Activate**.