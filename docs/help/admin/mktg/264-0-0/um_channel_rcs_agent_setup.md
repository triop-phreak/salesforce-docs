---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a1cce1f4b81900bb919b8950203c4aba3fc8018b8fff7d70f9c89de3a9e058
title: Set Up RCS Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59bfc7e4a066bd81d8448741669d56c36ff3ea3f5a7b8ee8593a0c690af77125
description: Configure an RCS agent for conversational messaging to make sure that you’re a verified sender.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up RCS Agent

Configure an RCS agent for conversational messaging to make sure that you’re a verified sender.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Unified Messaging for RCS is available in: Enterprise and Unlimited Editions for Service Cloud and Marketing Cloud Next Growth and Advanced Editions with RCS add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

## Request an RCS Agent

Create an RCS business profile and select an engagement style to define how your brand interacts with customers.

- Provide accurate and valid information that reflects your brand.
- Upload a logo image of 224 x 224 px, maximum 50 KB, in .png or .jpg format.
- Upload a banner image of 1440 x 448 px, maximum 200 KB, in .png or .jpg format.
- Prepare an RCS-compatible mobile device before launch for testing and verification.

1. From Setup, enter RCS in the Quick Find box, and then select **RCS Sender Agents**.
2. Click **New RCS agent**.
3. In the Request RCS Agent window, click **Add a new RCS agent**.
4. Select the country and traffic origin where you want to launch your agent, and then click **Next**.
5. Review the guidelines for requesting an RCS agent.
6. Define your Billing Category.
    1. Select **Conversational** for two-way customer support or **Non-Conversational** for one-way alerts.
    2. Select the [Agent Use Case](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_setup_prerequisites.htm&release=264.0.0&type=5 "Before you create and launch your RCS agent, determine your regional requirements, billing category, and use case. These settings define how your agent handles data, how you’re charged, and what content you can send.") to engage with your customers and click **Next**.
7. Enter the brand name, and then select your hosting region.
8. Enter the contact details, including phone number, website, and email address.
9. Enter URLs for a privacy policy and terms and conditions.
10. Provide other details to preview your agent.
    1. Enter the display name that users see when interacting with your agent.
    2. Enter a brief description for the agent that explains how users should interact with it.
        
        For example, "Get order updates, track deliveries, and chat with support". Don't include details about who your brand is or what your company does.
    3. Select the brand color for your agent's branding.
    4. Upload the logo image or provide a public image URL.
    5. Upload the banner image, add a public URL image, or use a merge field.
    6. Preview the RCS agent to see how it appears in a message.
11. Submit your request.

You can track the status of this request in the **Open Requests** tab on the RCS setup page.

## Add a Test Number

To preview your user experience with sample data, add a test number.

1. On the RCS agent details page, go to the **Testing** tab and click **Add Test Number**.
2. Enter an RCS-compatible phone number where you can receive the invitation from the Google RBM agent.
    
    The phone number must include the country code to follow the E.164 format.
3. Save your changes.
4. To become a tester, you must accept the invitation to become a tester. After it’s accepted, refresh the screen to verify the status is **Approved** before sending a test message.

## Send a Test RCS Message

After you add a test number and approve the connection, send a test message to validate your agent's configuration and preview the end-user experience.

1. In the RCS agent details page, go to the **Testing** tab and click **Send Test Message**.
2. Select the test number that you added.
3. Select whether to send a simple text message or a rich card.
4. Click **Send Test Message**.

## Launch Your RCS Agent

After sending a test message, launch your RCS agent in the country where you plan to send messages. Then, you can set up consent, create RCS messages, and launch RCS campaigns. A live RCS agent can’t be modified, so make sure to verify the settings carefully.

1. In the RCS agent details page, click **Launch RCS Agent**.
2. Upload supporting media or documents based on the selected country. See [Supported Countries and Compliance](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_supported_countries.htm&release=264.0.0&type=5 "RCS messaging is supported only in specific countries, each with its own connectivity and compliance requirements.") for more details.
3. Enter your country-specific details including brand and contact details.
4. Submit your changes.
    
    If your selected country requires Google or carrier launch review, track the request in the **Open Requests** tab on the RCS setup page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note

You can’t change the RCS agent details after launching the agent. Contact Salesforce Support for any future modifications.

See Also

- [RCS Consent Keywords](https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_consent_keywords.htm&release=264.0.0&type=5 "Use this information to create your opt-in, opt-out, and help text for your RCS messages.")
- [Create and Manage RCS Message](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mktg_content_rcs_create.htm&type=5)