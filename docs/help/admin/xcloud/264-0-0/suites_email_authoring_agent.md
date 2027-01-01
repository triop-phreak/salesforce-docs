---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 117e927f09cf3c71c77a43ea7fe39bfb1fc87fa197e2b2da5d960ba7277f24e4
title: Draft Emails with the Email Authoring Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/suites_email_authoring_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.suites_email_authoring_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1f10b99eb9a39310d890b89965a118caeb55df82ce6a03c7f7d65ca41b80f16
description: Use the Email Authoring Agent to create marketing emails faster. Draft emails in a conversation with the agent by describing the type of email, the purpose of your message, and what you want to share. The agent uses generative AI to propose a layout and copy that you refine in the conversational panel or edit directly.
products:
  - Cross Cloud
release: "264"
---
# Draft Emails with the Email Authoring Agent

Use the Email Authoring Agent to create marketing emails faster. Draft emails in a conversation with the agent by describing the type of email, the purpose of your message, and what you want to share. The agent uses generative AI to propose a layout and copy that you refine in the conversational panel or edit directly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong> and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

In the Email Authoring Agent conversation panel, describe the email you want to send and the agent will suggest a layout and content. You can edit the email by refining your prompt with the agent, or edit the email directly in the preview screen.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_important.png)

Important Before you begin drafting with the agent, ensure you have configured AI capabilities in the Marketing App. Click the Agentforce icon in the Marketing app and confirm that AI capabilities are enabled. Each user has to consent to using AI features every 7 days.

1. In the Marketing App, open the CMS Workspace in the **Content** tab.
2. Click **Add** and from the dropdown select **Content**.
3. In the pop-up window, select **Email** and click **Create**.
4. In the Email Authoring Agent conversation panel, prompt the agent with information about the context and purpose.
5. Select the tone and email type of your email, and click **Generate Email**.
6. Refine your email in the preview panel. You can add image, brand tone, or undo/redo changes to the email by prompting the agent in the conversation panel, or by editing the email yourself in the preview screen.
    
    To edit the email inline manually, click on any component of the email in the preview to see available actions to edit the email. You can also click any component in the preview and then tell the agent to update that component in the conversation panel. To switch to completely manual email authoring click **Manual Creation** in the upper right corner to disable **AI Chat**.
7. Once your draft is complete, save the draft by clicking **Save and Exit**.

Effective prompting is vital for generating an email draft that aligns with your business goals. A high quality prompt includes:

- **Offering**: Including the news, services, products, or discounts you’re promoting ensures that the agent understands the subject and the importance of the email it’s drafting.
- **Goal and Context**: By telling the agent what you are trying to achieve in the email, it will understand the value behind the offer and will convey it properly to your audience.
- **Call to Action**: Provide the agent with a specific action you want your customers to take after reading your email, which will generate button text in your email.