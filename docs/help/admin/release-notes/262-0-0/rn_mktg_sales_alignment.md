---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc4510c92990fdd566e56513267a718f35cb228b77b6e905c0906eb1d50643ec
title: Align Marketing and Sales Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mktg_sales_alignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_sales_alignment.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a391458b96e6536fc1250de78699639556ca3045d6bb926955adb8238eadec6
description: Identify buying groups and nurture opportunities with the new Agentforce Account Nurturing Agent. Maintain tone, voice, and brand consistency with enhancements to Distributed Marketing and Alerts. Plus, sales users can use the new Distributed Marketing Agent to find the right email templates and get engagement insights on distributed messages.
products:
  - Cross Cloud
release: "262"
---
# Align Marketing and Sales Teams

Identify buying groups and nurture opportunities with the new Agentforce Account Nurturing Agent. Maintain tone, voice, and brand consistency with enhancements to Distributed Marketing and Alerts. Plus, sales users can use the new Distributed Marketing Agent to find the right email templates and get engagement insights on distributed messages.

**Where:** These changes apply to Salesforce Enterprise and Unlimited editions with Marketing Cloud Next Growth and Advanced editions.

## Maintain Compliance and Track Engagement with Distributed Marketing and Alerts

Marketers can now preapprove images, phrases, subject lines, and preheaders for use in email templates and assign the ability to send on behalf of specific people based on a campaign lookup field.

Plus, non-marketing users can now preview default merge field data and use the new Distributed Sends dashboard to track 1-to-1 emails and bulk campaigns. Distributed Marketing and Alerts also supports sending to person accounts, so that users can deliver targeted messages directly to individual customers.

![A personalization screen where a user selects an approved image to update a message preview.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/marketing/rn_mktg_approved_images.png)

SEE ALSO | _Salesforce Help_: [Distributed Marketing and Alerts](https://help.salesforce.com/s/articleView?id=mktg.mktg_dm_overview.htm&type=5&language=en_US)

## Get Insights on Distributed Marketing Messages

With the new Distributed Marketing Agent, sales users can access engagement insights and find marketing-approved email templates. They can also personalize each template within Distributed Marketing and Alerts by using a precurated flow and campaign.

## Identify Buying Groups with the Account Discovery Agent

The Account Discovery Agent helps marketing and sales teams focus on high-intent deals. Identify buying groups on existing accounts, get engagement insights for key contacts, and summarize account-level sentiment. To deploy the Account Discovery Agent for your team, use the new agent template available in Agentforce Builder.

SEE ALSO | _Salesforce Help_: [Build Enterprise-Ready Agents with the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&type=5&language=en_US)

SEE ALSO | _Salesforce Help_: [Increase Productivity with AI for Marketers](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_main.htm&type=5&language=en_US)

SEE ALSO | _Salesforce Help_: [New and Changed Agent Topics and Actions](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_copilot_standard_actions.htm&release=260&type=5&language=en_US)

## Launch Distributed Marketing and Alerts from Custom Lightning Web Components

An admin can now build a custom Lightning Web Component that opens the Distributed Marketing and Alerts window from anywhere in Salesforce. Previously, non-marketing users could only open the window from built-in areas in Salesforce. Now, to let non-marketing users send personalized messages in context from the same place they browse content, use the supported API to pre-fill the window with a specified audience, campaign, or flow.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.