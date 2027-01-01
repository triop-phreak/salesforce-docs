---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca4ac74490b04d1f45b041919221ed8f44cf28093062832594419041c8493ba5
title: Set Up Your WhatsApp Account in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_whatsapp_set_up_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43bf7ca3a4569a84421497e1978c426881f77fafee4908968ec4a5a7ffc0e814
description: To send WhatsApp messages, you need a WhatsApp Business account. In Journey Builder, your WhatsApp display name and phone number are referred to as a channel. When you send a message from your business channel, customers see the display name and number.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up Your WhatsApp Account in Marketing Cloud Engagement

To send WhatsApp messages, you need a WhatsApp Business account. In Journey Builder, your WhatsApp display name and phone number are referred to as a channel. When you send a message from your business channel, customers see the display name and number.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note WhatsApp channels in Marketing Cloud Engagement and WhatsApp channels in Service Cloud require separate WhatsApp business accounts (WABA). For help with setting up a Service Cloud WhatsApp channel, see [Create a WhatsApp Channel in Service Cloud](https://help.salesforce.com/s/articleView?id=service.messaging_set_up_whatsapp.htm&language=en_US).

- **[Create a WhatsApp Business Account and Channels (Meta)](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5)**  
    WhatsApp-First Business Messaging uses Meta’s embedded sign-up to add accounts.
- **[Create Your WhatsApp Business Account (Sinch)](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5)**  
    WhatsApp Chat Messaging uses Facebook Business Manager to verify your account.
- **[Create Your WhatsApp Channels (Sinch)](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5)**  
    After your WhatsApp Business account is approved, you see your account in the Onboarded Accounts section. Now, you’re ready to create your WhatsApp channels.
- **[How WhatsApp Account Model Evolution (WAME) Affects Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5)**  
    Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.

## Create a WhatsApp Business Account and Channels (Meta)

WhatsApp-First Business Messaging uses Meta’s embedded sign-up to add accounts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

Important The phone number used to send WhatsApp messages can’t be associated with an existing personal or business WhatsApp account.

To set up your WhatsApp Business account and channel requires access to the Facebook account associated with your business.

Before adding an account, make sure that your Marketing Cloud Engagement session is active.

1. In the app switcher, from the Mobile Studio dropdown list, select **WhatsApp**.
2. Click **Add Account**.
3. In the Facebook window, log in to the Facebook account associated with your business.
4. Allow your Salesforce WhatsApp Business account to access your Facebook account information by clicking **Continue**.
5. To register and connect your WhatsApp Business account to Salesforce.com, click **Get Started**.
6. To share account and billing permissions, click **Continue**.
7. Create a Meta Business account, or select an existing one.
    
    Your Meta Business account must align with your channel name. For example, if you have a Meta Business account named NTO Taiwan, you can’t create a channel named NTO HK or NTO Singapore. Use a more generic name, such as NTO, and then you can create all types of channel names with that ID.
    
    1. To create an account, select **Create new Meta Business Account**, and click **Continue**.
    2. Enter your legal business name, phone number, website URL, and email address.
        
        Your business phone number can differ from the number that you use to send WhatsApp messages from.
8. Click **Continue**.
9. Select **Create new WhatsApp Business Account**.
    
    Each business unit requires a new WhatsApp Business Account. Business units can’t share a WhatsApp Business Account.
10. Enter a name for your WhatsApp Business account, and select a time zone.
    
    The time zone is used for billing and analytics.
11. Click **Continue**. Your information is verified, and your account is set up.
12. Click **Continue to Step 2**.
13. Enter the WhatsApp display name for your business, and click **Continue**.
    
    When choosing a display name, follow Meta’s [About WhatsApp Business display name guidelines](https://www.facebook.com/business/help/338047025165344#display-name-guidelines).
14. Choose a category for your business. Optionally, provide a business description.
15. Click **Continue to Step 3**.
16. Enter the phone number to use to send WhatsApp messages.
    
    The phone number can’t be associated with an existing personal or business WhatsApp account.
17. Choose a verification method, and click **Send Code**.
18. Within 10 minutes, enter the verification code, and click **Verify**.
19. To complete registration, click **OK**.
    
    After setup, your WhatsApp Business account appears in the list of connected accounts as pending. It can take up to 48 hours for Meta to approve an account.

## Create Your WhatsApp Business Account (Sinch)

WhatsApp Chat Messaging uses Facebook Business Manager to verify your account.

1. From the AppExchange dropdown, select **Chat Messaging Setup**.
2. In the left navigation, click **Accounts**.
    
    This screen lists your provisioned and pending accounts. This screen is empty the first time you see it.
3. Click **New Account**.
4. Enter your account name.
5. Enter the legal name of your company.
6. Enter your Facebook Business Manager ID.
    
    Your Facebook Business Manager ID must align with your channel names. For example, if you have a Facebook Business Manager named NTO Taiwan, you can’t create channels named NTO HK or NTO Singapore. Using a more generic name, such as NTO, lets you use all types of channel names with that ID.
7. Click **Submit**.
8. The system sends a verification notification to Facebook Business Manager. To validate your account, click this message in **Facebook Business Settings** | **Requests**.
9. Verify your account in Facebook Business Manager.
    
    A [Facebook Business Manager ID](https://www.facebook.com/business/help/1710077379203657?id=180505742745347) is required. If you have a Business Manager account, in the Facebook Business Manager Console, go to **Business Settings** | **Business Info** to locate your ID.
    
    1. Click **Business Settings** | **Security Center** | **Start Verification**.
    
    If you haven’t properly validated your account, the Start Verification button is disabled.

Next, [create your WhatsApp channels](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5 "To send WhatsApp messages, you need a WhatsApp Business account. In Journey Builder, your WhatsApp display name and phone number are referred to as a channel. When you send a message from your business channel, customers see the display name and number.").

## Create Your WhatsApp Channels (Sinch)

After your WhatsApp Business account is approved, you see your account in the Onboarded Accounts section. Now, you’re ready to create your WhatsApp channels.

1. From the AppExchange dropdown, select **Chat Messaging Setup**.
2. In the left navigation, click **Channels**.
    
    This screen lists your provisioned and pending accounts. This screen is empty the first time you see it.
3. Click **New Channel**.
4. Add details for your channel.
    1. Name: Maximum of 64 characters
        
        If you want to change your channel name after initial creation, contact support@sinch.com to request a change.
    2. Logo: Maximum of 5 MB, 640x640 pixels PNG or JPG
    3. Description: Maximum of 256 characters
    4. Phone number associated with your WhatsApp business account
        
        You can use your own phone number for the channel if it’s not associated with another WhatsApp account. Or, you can have Sinch supply a phone number. Sinch number provisioning varies by country and is subject to change. See the table in this topic for details.
    5. Address: Maximum of 256 characters
    6. About: Maximum of 256 characters
    7. Email: Maximum of 128 characters
    8. Vertical: Maximum of 128 characters
    9. Website: Maximum of two websites, 256 characters each
5. Within 10 minutes, enter the two-factor authentication that you received via text or call.
6. Click **Submit Request**.

If your country isn’t listed, contact your account executive.

Sinch Phone Number Provisioning  
| Country | Sinch Number Provisioning |
| --- | --- |
| Australia | Yes |
| Brazil | Yes |
| Canada | Yes |
| Colombia | No |
| France | Yes |
| Hong Kong | Yes |
| India | No |
| Indonesia | No |
| Israel | Yes |
| Italy | Yes |
| Lithuania | Yes |
| Malaysia | No |
| Mexico | Yes |
| Peru | Yes |
| Philippines | No |
| Poland | Yes |
| Portugal | Yes |
| Russia | Yes |
| Singapore | Yes |
| Spain | Yes |
| Sweden | Yes |
| Taiwan | No |
| Thailand | Yes |
| United Kingdom | Yes |
| United States | Yes |

After your channel is approved, you can create [template](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_personalize_template_messages.htm&release=264.0.0&type=5 "After your template message is approved, you can personalize your messages using Content Builder.") or [session](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_default_session_messages.htm&release=264.0.0&type=5 "Create a default Session message to respond to your users. As a best practice, send users messages with support contact details.") messages.

## How WhatsApp Account Model Evolution (WAME) Affects Marketing Cloud

Meta's WhatsApp Account Model Evolution (WAME) separates business phone numbers from partner-specific templates and billing. A WhatsApp Account holds the phone number, and each partner has a Messaging Account for its templates and billing. This structure supports sharing one phone number across multiple providers, with each provider billed separately.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing Cloud Engagement</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">Enterprise</strong>&nbsp;and&nbsp;<strong class="uicontrol">Unlimited</strong> Editions for Marketing Cloud Engagement</td></tr></tbody></table>

Meta migrates your existing accounts automatically. If Salesforce is the only provider on your phone number, you don't have to act. Your WhatsApp messaging in Marketing Cloud Engagement (MCE) and Unified WhatsApp keep working with no reconfiguration, and WAME adds no new SKU or add-on license.

Some setups require action. To find out whether WAME affects you, check your setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12428e882">SETUP</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12428e885">WHAT TO DO</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="SETUP" class="slds-cell-wrap" style="vertical-align:top;" headers="d12428e882 ">Salesforce is the only provider on your phone number</td>

              <td data-label="WHAT TO DO" class="slds-cell-wrap" style="vertical-align:top;" headers="d12428e885 "> Nothing. Meta migrates your account automatically.</td>

            </tr>
            <tr class="">
              <td data-label="SETUP" class="slds-cell-wrap" style="vertical-align:top;" headers="d12428e882 ">You're moving a phone number from MCE to Unified WhatsApp</td>

              <td data-label="WHAT TO DO" class="slds-cell-wrap" style="vertical-align:top;" headers="d12428e885 ">This migration requires a manual workaround. See <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&amp;release=264.0.0&amp;type=5" title="Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.">Migrate a WhatsApp Number from MCE to Unified WhatsApp</a></td>

            </tr>
            <tr class="">
              <td data-label="SETUP" class="slds-cell-wrap" style="vertical-align:top;" headers="d12428e882 ">You share a phone number with another provider</td>

              <td data-label="WHAT TO DO" class="slds-cell-wrap" style="vertical-align:top;" headers="d12428e885 ">
                <p>Conversation routing: Set up conversation routing in Meta. Salesforce supports
                  only the primary provider role in all Marketing Cloud editions. To migrate a WhatsApp
                  number from another business solution provider, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&amp;release=264.0.0&amp;type=5" title="Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.">Migrate a WhatsApp Number from Another BSP</a></p>
                <p style="margin-bottom:0;">Consent: Providers
                  sharing a number can't align consent. Recipients can receive messages after opting
                  out through another provider. Use one provider or manually align consent across
                  providers, including Salesforce.</p>
              </td>

            </tr>
          </tbody>
        </table>

### How Conversation Routing Works

When you share a phone number with another provider, Meta's conversation routing decides which provider owns each conversation. If you're the only provider on your number, skip these steps.

- **Primary provider**: Receives inbound messages and owns the conversation.
- **Standby provider**: Can view the conversation but doesn't own it. You can share the full conversation history or an AI summary with a standby provider.
- **Escalation provider**: Takes ownership of a conversation when it's escalated, for example from a bot to a human agent. You define what counts as an escalation.

What Salesforce supports

Salesforce supports only the primary provider role. Salesforce doesn't:

- Act as a standby provider
- Act as an escalation provider
- Pass a conversation to another provider or accept one passed to it
- Show or store AI conversation summaries

Set up Salesforce in Meta

- Add Salesforce as a partner on the phone number through Embedded Signup, Meta's sign-up flow that connects your WhatsApp account to Salesforce.
- Set Salesforce as the primary provider for each message category that Salesforce handles.
- Leave Salesforce out of the partners with conversation access (standby).
- Don't set Salesforce as the escalation partner.

- **[Migrate a WhatsApp Number from MCE to Unified WhatsApp](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5)**  
    Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.
- **[Migrate a WhatsApp Number from Another BSP](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_whatsapp_set_up_account.htm&release=264.0.0&type=5)**  
    Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.

### Migrate a WhatsApp Number from MCE to Unified WhatsApp

Migrate your WhatsApp number and its message templates to Unified WhatsApp. After you migrate, the number is active in Unified WhatsApp and connected to the same MCE business unit.

Before you migrate the WhatsApp number, review these requirements.

- You have access to the Meta Business Manager.
- The existing WhatsApp Business Account (WABA) is approved and has a valid payment method.
- You can connect numbers to the same WABA only if they belong to the same MCE business unit.
- You can receive a verification code by text message or call on the phone number.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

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

### Migrate a WhatsApp Number from Another BSP

Use your existing WhatsApp phone number and message templates with Unified WhatsApp. Migrate the number from another business solution provider (BSP), or connect it to Salesforce and keep it active with your current BSP.

Before you migrate the WhatsApp number, review these requirements.

- You have access to the Meta Business Manager.
- The existing WhatsApp Business Account (WABA) is approved and has a valid payment method.
- Two-step verification is turned off for the phone number. An existing PIN requirement can block registration under the destination account.
- You can receive a verification code by text message or call on the phone number.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)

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