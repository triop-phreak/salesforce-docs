---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa3108b2f5324fe4ae093d4d65e0dd748867a0913275db593f7320215e913c0a
title: "Guided Setup: Distributed Marketing Quick Send"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_guided_gs_quicksend.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_guided_gs_quicksend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7603322e02c33a65c8f6dac34a8ad0bf50c3b7c1882692fb55823ba28c3da7bc
description: Use this guide to set up Quick Send workflows in Distributed Marketing for Marketing Cloud Engagement.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Guided Setup: Distributed Marketing Quick Send

Use this guide to set up Quick Send workflows in Distributed Marketing for Marketing Cloud Engagement.

What Is a Quick Send?

Quick Sends allow users to send a single, personalized email or SMS message to a part of their book of business, including: Quick Send messages are like opening an email inbox and typing an email, or opening your messaging app and sending a text. The difference is that Quick Send messages are more powerful because every send has the power of Marketing Cloud Engagement’s Journey Builder behind it.

- A single contact, lead, or person account from different contexts such as individual records, opportunities, and Quick Send message records
- Up to 75 individuals at a time from a list view
- Up to 25,000 individuals at a time from the Quick Send message record

What kind of messages can you send using Quick Send? The possibilities are endless, but some examples include:

- Personalized e-cards for birthdays or holidays
- Empathetic notes after a world event, like a natural disaster
- Thank-you messages after a customer meeting
- Instructions for a time-sensitive issue
- Promotions or offers you want to give to one customer
- Follow up emails on a specific topic

You can learn more about Quick Send messages [here](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_up_quick_send.htm&release=264.0.0&type=5 "Quick Send messages enable your business users to rapidly send a single, personalized Marketing Cloud Engagement email or SMS message to contacts, leads, and person accounts from throughout the Salesforce platform.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip If you haven't installed and set up Distributed Marketing, first check out [Guided Setup: Install and Set up Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_guided_getting_started.htm&release=264.0.0&type=5 "You saw the demos and identified compelling use cases that enable your advisors, partners, dealers, and others to inform, market, and sell to their customers at scale. Now, it’s time to start setting up Distributed Marketing for Marketing Cloud Engagement Use these guided setups to quickly activate new workflows for your teams.").

A unique Marketing Cloud Engagement Journey powers every Distributed Marketing Quick Send message and includes the same ingredients:

- An email or SMS message activity
- A sender profile for email messages
- A data extension for the journey’s API entry source

Create the individual ingredients in any order you prefer, and combine them together in a journey. Then share that journey with your users in some, or all, of the Quick Send workflows. If one workflow doesn’t fit your business strategy, skip that task. You can use sharing rules to control what content individual users can see and send.

## Set Up a Journey for Quick Send Message

1. Create Content for Distributed Marketing.
    
    Content is the first ingredient. Create an email or SMS message in Journey Builder for any content you want to give your users. You can also create emails in Content Builder directly.
    
    When creating emails for Distributed Marketing, remember to include the necessary sections to remain legally compliant in your region, such as the ability to unsubscribe. All messages sent through Distributed Marketing are considered Commercial. You can use Distributed Marketing’s collaborative content to allow users to edit content, or skip this option if editing doesn’t fit your content or business strategy.
    
    When creating SMS messages for Distributed Marketing, recipients must be opted into their country code before users can send. You can use AMPscript to let users write their own SMS messages, or you can provide pre-written messages instead.
    
    A user with access to create and modify content in Marketing Cloud Engagement completes these steps.
    
    1. Create an email or SMS message. Optionally include [Distributed Marketing content blocks](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_use_content_blocks.htm&release=264.0.0&type=5 "Use Distributed Marketing Content Blocks in Marketing Cloud Engagement to create sections of content for Distributed Marketing business users to personalize.") or AMPscript to [enable custom SMS messages](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_enable_custom_sms_messages.htm&release=264.0.0&type=5 "Add AMPscript to SMS messages to allow a user to write and send a custom SMS message through Distributed Marketing. SMS messages are sent through journeys using the MobileConnect SMS message activity.") (MC).
    2. Save the content.
2. Create an Entry Event Data Extension.
    
    The [entry event data extension](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_entry_event_data_extension.htm&release=264.0.0&type=5 "Create a standard, sendable data extension that captures information from the approved contacts that you use for journey messaging. For example, capture the sender email address and ID.") is the second ingredient. Distributed Marketing uses Marketing Cloud Engagement data extensions to store information about the send, like who sends it and who receives it. Create a data extension for any message you want to send with Distributed Marketing.
    
    A user with access to Contact Builder and Journey Builder in Marketing Cloud Engagement [creates a data extension](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_create_entry_event_data_extension.htm&release=264.0.0&type=5 "Create a standard, sendable data extension that captures information from the approved contacts that you use for journey messaging. For example, capture the sender email address and ID.") for the quick send message (MC).
3. Create a Journey for a Quick Send Message.
    
    Distributed Marketing uses Journey Builder’s sending engine to send.
    
    A user with access to Journey Builder in Marketing Cloud Engagement [creates a journey for quick send messages.](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_journeys_for_qs.htm&release=264.0.0&type=5 "To create a unique journey for marketing activities when using the Distributed Marketing Quick Send workflow in Marketing Cloud Engagement, follow these steps") We recommend creating a unique journey for each Quick Send. For a journey to be available for Quick Send, re-entry must be allowed. A single Email or SMS message activity can be used, but you can use multiple non-message activities and flow controls.

## Set Up Quick Send Workflows

Set up one or more Quick Send workflows to let your users send a one-off message from throughout the platform. If one of the workflows doesn’t fit into your business strategy, you can skip that task.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip When you add content in Distributed Marketing Administration, the content appears in all enabled Quick Send workflows.

When setting up a workflow, think about how you want to control who can see the component. Anyone without access receives a friendly message telling them such, but you can avoid this notification by [setting component visibility](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_visibility.htm&language=en_US).

1. Set up Quick Send from a Contact, Lead, or Person Account.
    
    [Add a Quick Send component](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_contacts_leads_accounts.htm&release=264.0.0&type=5 "To set up Quick Send to individuals, add the Quick Send Lightning component in Lightning App Builder or Experience Builder to Contact, Lead, or Account page layouts. You can’t set up Quick Send for business accounts.") to your contact, lead, or person account page layouts to let a user send a single message from the recipient’s message. Quick Send can only be added to the account layout if you’re using person accounts.
2. Set up Quick Send from a List View
    
    Enable users to send messages to up to 75 individuals at once using List Views. To set up Quick Send to a List View, [add the Send Quick Email custom button](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_list_view.htm&release=264.0.0&type=5 "To set up Quick Send to List Views, add the Send Quick Send Message custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Users can send up to 75 recipients at once.")to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to a List View isn’t supported in Experience Cloud.
3. Set up Quick Send from a Case
    
    [Add the Quick Send component](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_case.htm&release=264.0.0&type=5 "To set up Quick Send from a case, add the MCDM Quick Send Message Lightning component to the Case page layout in the Lightning App Builder or Experience Builder to a Case.") to a Case page layout to allow a user to send a single message to an individual associated with the case from the case record.
4. Set up Quick Send from an Opportunity
    
    [Add a Quick Send component](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_qs_opportunity_record.htm&release=264.0.0&type=5 "To set up Quick Send to Opportunity Records, add the Send Quick Send Email custom button to the Contact, Lead, or Person Account List View Search Layout in Lightning App Builder. Quick Send to Opportunity Records isn’t supported in Experience Cloud.") to an Opportunity page layout to allow a user to send a single message to an individual associated with the opportunity from the opportunity record.
5. Set up Quick Send from a Quick Send Message Record
    
    [Set up Quick Send from the message record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_setup_message_record.htm&release=264.0.0&type=5 "To set up Quick Send from a Quick Send Message Record, add the MCDM Quick Send Audience component to the Quick Send Message page layout in the Lightning App Builder or Experience Builder. When enabled, users can search for, select, and send a single contact, lead, or person account without leaving the message.") to allow users to send a single message to an individual or bulk send to up to 25,000 individuals at once.

## Share Content with Quick Send

You enabled the Quick Send workflows and created the content that makes sense for your users. Now it’s time to share that content. Enable the journeys you want available in Distributed Marketing Administration. Then define sharing rules to allow users to see and send specific messages.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_tip.png)

Tip After you enable a journey for Quick Send, the message is available in any of the Quick Send workflows you set up. If you applied sharing rules, users only see the individual Quick Send messages shared with them. Otherwise, Quick Send messages default to public view.

1. Add or remove the journeys from [Quick Send](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_up_quick_send.htm&release=264.0.0&type=5 "Quick Send messages enable your business users to rapidly send a single, personalized Marketing Cloud Engagement email or SMS message to contacts, leads, and person accounts from throughout the Salesforce platform.") in Distributed Marketing Administration.
2. In Setup, create and apply [sharing rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&language=en_US) for the Quick Send Journeys object.
3. Set up a Content Marketplace for Quick Send. Create list views of Quick Send messages. Then [create content marketplaces](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_content_marketplaces.htm&release=264.0.0&type=5 "Content Marketplaces provide structure and guidance to help business users quickly and visually navigate the assets available for them to use. Create multiple marketplaces to showcase collections of assets grouped how your users think, such as Recommended, High ROI, and more. List views of Campaign or Quick Send message records power marketplaces, so setup and management is a breeze.") to help users discover content they can access.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example

You’re a financial institution offering banking, insurance, and retirement solutions. You have about 50 assets that are categorized into:

- Banking Quick Sends
- Insurance Quick Sends
- Retirement Quick Sends

These marketplace categories give administrators and other users the ability to group content in useful ways to help with content discovery.

Let’s say you set up sharing rules so bankers only see Quick Sends that have a custom field “Category” = Banking. It’s likely that the category has dozens, if not hundreds, of different emails, including some related to holidays, taxes, different account types, and investment options. Giving the bankers a large content list means that they have to search through everything to find the right content using just the Quick Send name. That's what currently happens on the Quick Send component for the contact record.

To help the bankers, marketplaces, also called list views, can be created for each of the categories, and then shared. So, if one of the bankers speaks with someone about investment opportunities, the banker can quickly find the “Investment Opts Assets” custom list view and see the 7 investment-related emails rather than the 50 other non-investment-related emails.