---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fca4a1db9e43d8805c7cf4d008fb84264b1a68e021ea00d59cf21e943775bba3
title: Use Content in an Agentic Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_agentic_campaigns_use_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_use_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cde9b44c5f4e3d0a44d3e83b20282ce73f28cbcd50363b3de4a685919612224
description: Give your agentic campaign approved, on-brand content to send. Generate email and message content in an agentic content workspace, publish it to Salesforce CMS, and add it to your campaign. Campaign Agent decides which content each person receives and favors the content that performs best.
products:
  - Marketing
release: "264"
---
# Use Content in an Agentic Campaign

Give your agentic campaign approved, on-brand content to send. Generate email and message content in an agentic content workspace, publish it to Salesforce CMS, and add it to your campaign. Campaign Agent decides which content each person receives and favors the content that performs best.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View supported editions</a>. Marketing Cloud Advanced and Growth</td></tr></tbody></table>

| User Permissions Needed |
| --- |
| Marketing Cloud Admin, Marketing Cloud Manager, or Content Admin or Content Manager with a CMS workspace contributor role |
| Agentic Campaign User (custom permission set) |
| Agentforce for Marketing add on |

Before you add content to an agentic campaign, make sure that these items are in place.

- Agentic content is set up for your org, including the channels that you want to generate content for. See [Set Up Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5 "Before marketers can generate and refine agentic content and images, prepare your org. Confirm prerequisites and permissions, turn on required channels, configure personalization, and set up the channels you want to create agentic content for.").
- You have access to an agentic content workspace or a Salesforce CMS workspace. You add campaign content from one of these workspaces.
- To personalize content, the data sources that you plan to use are set up, such as a data graph for merge fields. See the Content Personalization section in [Set Up Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5 "Before marketers can generate and refine agentic content and images, prepare your org. Confirm prerequisites and permissions, turn on required channels, configure personalization, and set up the channels you want to create agentic content for.").
- The brand and the brief for the campaign are ready. See [Before You Generate Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_prepare_grounding.htm&release=264.0.0&type=5 "For the best results, create your brand, marketing briefs, images, and other assets before generating content. Use these resources to ground your content and make sure that your content follows corporate standards and aligns with campaign goals.").

To use AI recommended content, also make sure that these items are in place. For the supported goals and the data that each goal needs, see [How AI Recommended Content Works in an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_content_ai_recommended.htm&release=264.0.0&type=5 "AI recommended content changes for each person. Learn how an AI model picks items at send time, which goals it supports, and what happens at activation.").

- The campaign sends email and uses a supported campaign goal.
- Your Data Cloud admin has ingested your data into data model objects (DMOs) and created the data graphs for your goal.
- The campaign goal is enabled in your dataspace.
- The profile data graph includes the DMOs for your goal's engagement signals. If a required DMO or field is missing, the campaign flow shows an error.
- Each personalized block in your email uses an item data graph for the content that you recommend.
- The email is a CMS email template.

In an agentic campaign, content is one of the guardrails that you set. You don't build a message sequence. Instead, you give Campaign Agent a set of approved content for each channel, and Campaign Agent decides which content each person receives and when. After activation, Campaign Agent uses engagement signals, such as clicks and views, to shift sends toward the content that performs best.

Campaign content comes from Salesforce CMS. You can generate new content in an agentic content workspace and publish it to CMS, or add content that's already published to a CMS workspace. This topic covers the steps that are specific to campaigns. For full details on generating and refining content, see [Manage Agentic Content in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create.htm&release=264.0.0&type=5 "Generate, refine, and publish personalized, on-brand content and images for email, SMS, MMS, and RCS campaigns in a collaborative AI workspace. Ground generated content in your marketing briefs, customer data, and brand guidelines. Generate channel-ready content variations side by side, while applying personalization and localization. Teams can review, refine, and approve content and images. When content is ready, publish it to Salesforce CMS for use in campaigns.").

Content can be AI recommended content or standard content. AI recommended content changes for each person, and standard content stays the same for everyone. For more information, see [How AI Recommended Content Works in an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_content_ai_recommended.htm&release=264.0.0&type=5 "AI recommended content changes for each person. Learn how an AI model picks items at send time, which goals it supports, and what happens at activation.").

Campaign Agent chooses only among the content that you add, so the range of your content sets the range of its optimization. Before you generate content, decide what to give Campaign Agent.

- **Cover every channel.** Add at least one piece of content for each channel that the campaign uses. You can't send the campaign for approval until every channel has content. AI recommended content is available for email only. For other channels, such as SMS, add standard content.
- **Add more than one piece of content per channel where you can.** With a single piece of content for a channel, Campaign Agent can optimize who receives the message and when, but it has no content choice to make for that channel.
- **Make content meaningfully different.** Vary the creative direction, such as the hero image, the call to action, or the angle of the message. Near-identical content gives Campaign Agent little to learn from.
- **Ground the content in the campaign's brief.** Use the same brief in the content workspace and in the campaign, so that the content reflects the goal, audience, and key messages that the campaign optimizes toward.

1. Generate Content in an Agentic Content Workspace
    
    In the Marketing app, go to the **Agentic Content** tab to create a workspace and generate content for the campaign. For the steps, including tips for writing prompts, see [Create a Workspace and Generate Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create_workspace.htm&release=264.0.0&type=5 "Create an agentic content workspace, add grounding, and generate personalized content for email and messaging channels, tailored to your requirements and audience."), [Refine Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_refine.htm&release=264.0.0&type=5 "In the prompt window, ask to refine generated content for email and messaging channels, including headlines, subject lines, tone, images, and other elements."), and [Work with Content Variants](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create_variants.htm&release=264.0.0&type=5 "Create alternate versions of generated content to test different creative directions, audiences, or locales while keeping the same campaign context and grounding. Make targeted edits, update images, change personalization options, generate a localized variant, or create other options with differing subject lines. For example, if your marketing brief or prompt defines more than one audience, you can request to generate a variant with a unique style, tone, and data strategy for each audience.").
    
    To create AI recommended content, build an email with personalized blocks, such as a hero image or an offer name. Each block gets its items from a data graph, such as products, media, or offers. At send time, an AI model picks the best item for each person. An email without personalized blocks is standard content.
2. Publish the Content to Salesforce CMS
    
    A campaign can use only content that's published to Salesforce CMS. Drafts in the workspace aren't available to add. Note which CMS workspace you publish to. You select it when you add content to the campaign.
    
    See [Preview and Publish Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_preview_publish.htm&release=264.0.0&type=5 "Preview content across devices and locales, preview personalization as a specific recipient, and send test emails before you publish. Publish content from your content workspace to Salesforce CMS so that it's available to use in campaigns.").
3. Add Content to the Campaign
    
    1. On the agentic campaign draft, open the email page, and then open the send settings.
    2. Scroll to the content section.
    3. Choose the kind of content to add.
        
        - To personalize each message, open the **AI Recommended** tab. Campaign Agent lists the AI recommended content that fits your campaign goal. Use keyword search to narrow the list.
        - To send the same message to everyone, open the **Standard** tab.
    4. Select the content that you want Campaign Agent to use.
    5. Confirm that every channel in the campaign has at least one piece of content.
    
    To add more content, click **Select Content** to browse the workspace, add the content, and return to the campaign. Content must be published to appear.
4. Send the Campaign for Approval
    
    When you send the campaign for approval, the campaign summary lists the content, along with the goal, message budget, channels, and audience, so approvers review the content that Campaign Agent can send. If you change the content after you send the campaign for approval, approval resets and the campaign is reviewed again. For the full creation flow, see [Create an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_create_campaign.htm&release=264.0.0&type=5 "Create an agentic campaign by describing your goal, grounding it in a business unit and an optional plan and a brief, and letting the agent assemble a draft for you to review and activate.").
5. Activate the Campaign
    
    On the campaign page, click **Activate Campaign**.
    
    If your campaign uses AI recommended content, a banner shows while an AI model is trained for each piece of AI recommended content. Training can take a while. The campaign activates when training finishes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)
    
    Note If the campaign can't use AI recommended content, an error banner replaces the activation banner. The banner is shown when the goal's data isn't mapped correctly or when AI model training fails. For a data mapping issue, ask your Data Cloud admin to check the data graphs for your campaign goal. See [How AI Recommended Content Works in an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_content_ai_recommended.htm&release=264.0.0&type=5 "AI recommended content changes for each person. Learn how an AI model picks items at send time, which goals it supports, and what happens at activation.").
6. **Optional:** Check Training and Test the Recommendations
    
    If your campaign uses AI recommended content, check the AI models.
    
    1. In Personalization, open the **Recommenders** tab, where your AI models are listed.
    2. Find the AI models for your campaign.
        
        Each AI model shows Processing while it trains and Active when it's done.
    3. Open the campaign page and refresh it. Confirm that the campaign is active.
    4. To preview what an AI model returns, open it and click the **Simulate** tab. Enter a recipient ID and click **Simulate**.
        
        The results rank the items for that recipient, with each item's image URL and description.
    
    When the campaign is active, a flow is created for it. In the flow, each email with AI recommended content uses a copy of your original email that's connected to its AI model. Your original content doesn't change. To see the flow, open the optimization flow on the campaign page, and then click **Open Flow**.

After activation, Campaign Agent chooses content for each person within the channels that you allowed. As engagement signals come in, Campaign Agent rebalances sends across channels and content and shifts weight away from content that underperforms. For example, if one email has a lower click-through rate than another, Campaign Agent sends it less often and sends the stronger email and the SMS message more often.

To see when Campaign Agent rebalances, click the bell icon to review optimization notifications. To review engagement and send allocation for the campaign, see [Monitor Agentic Campaigns with Agentic Campaign Insights](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_monitor_with_insights.htm&release=264.0.0&type=5 "Use Agentic Campaign Insights to track goal progress, review the campaign forecast and audience assignment, and compare channel and message performance. Insights populate as the campaign records sends, attributes conversions, and completes assignment runs.").

#### See Also

- [Create an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_create_campaign.htm&release=264.0.0&type=5 "Create an agentic campaign by describing your goal, grounding it in a business unit and an optional plan and a brief, and letting the agent assemble a draft for you to review and activate.")
- [How AI Recommended Content Works in an Agentic Campaign](https://help.salesforce.com/s/articleView?id=mktg.mktg_agentic_campaigns_content_ai_recommended.htm&release=264.0.0&type=5 "AI recommended content changes for each person. Learn how an AI model picks items at send time, which goals it supports, and what happens at activation.")