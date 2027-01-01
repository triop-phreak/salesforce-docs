---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe2638ce0eff799568b713e74d5635049dc37d4518b7e5054bf32f11c62746d2
title: Briefings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_briefings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_briefings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fd46c95669aad7f7e2e50a4ae78823bc12ca3458bb673c3f475cfc3af039889
description: Help your organization turn complex account data into actionable insights and reduce the time your users spend on manual pre-visit preparation using Briefings. Deliver insights to users as persona-aware, contextually relevant, AI-generated audio briefings that include summaries of changes, key activities and engagements, and discussion points for their scheduled accounts. Users can listen to these audio briefings on the go as podcasts in the Life Sciences Cloud Mobile app's built-in audio player.
products:
  - Life Sciences
release: "264"
---
# Briefings

Help your organization turn complex account data into actionable insights and reduce the time your users spend on manual pre-visit preparation using Briefings. Deliver insights to users as persona-aware, contextually relevant, AI-generated audio briefings that include summaries of changes, key activities and engagements, and discussion points for their scheduled accounts. Users can listen to these audio briefings on the go as podcasts in the Life Sciences Cloud Mobile app's built-in audio player.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important The Briefings feature uses LLM tokens to generate personalized audio briefings. Make sure you account for token usage and associated costs.

The key benefits of Briefings include:

- Daily audio briefings: Users receive briefings generated each day, ensuring they always have relevant, up-to-date insights before their scheduled HCP and HCO visits.
- Persona-aware content: Users receive insights tailored to their roles and accounts. For example, sales reps receive focused account briefings for their designated territory. MSLs get insights to prepare for interactions with influential HCPs. KAMs receive focused insights to understand client needs and address concerns.
- On-the-go access: Users can listen to audio briefings through the Life Sciences Cloud Mobile app while commuting, waiting between visits, or multitasking, making the most of their time between engagements.
- Offline playback: Users can listen to briefings without network coverage, so they're never blocked from preparing for a visit in low-connectivity situations.
- Playback continuity: Users can pick up exactly where they left off, even after closing the app or switching tasks, so they never lose their place between visits.
- Background playback: Users can hide the audio player and continue working on other important tasks, all while briefings play uninterrupted in the background, making visit preparation much more efficient.

- **[How Briefings Work](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_explore.htm&release=264.0.0&type=5)**  
    Briefings helps you transform complex account data into personalized audio briefings through a two-stage process. Configure a scheduled flow that runs daily to convert account summaries into human-readable, natural language text. Sync this data into the Life Sciences Cloud Mobile app by creating object metadata cache configurations for Briefings objects. The mobile app then converts this data into audio using Kokoro, an on-device text-to-speech model, delivering the latest audio briefings before every scheduled visit.
- **[Enable Briefings](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_enable_preference.htm&release=264.0.0&type=5)**  
    Give your users access to Briefings and its related data by enabling the org pref in your Salesforce org. Briefings help you transform complex account data into meaningful insights for your users.
- **[Clone and Assign Permission Sets for Briefings](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_permissions.htm&release=264.0.0&type=5)**  
    Clone the built-in permission sets for admins and end-users, enable the required system permissions, and assign them to users based on their roles to access Briefings.
- **[Configure Account Summarization for Briefings](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_configure_account_summarization.htm&release=264.0.0&type=5)**  
    Enable Account Summarization as the data source for Briefings so Salesforce can generate audio briefings for each account with a scheduled visit. Account summarization provides contextually relevant smart summaries of accounts to help users quickly understand key details and insights.
- **[Manage Presentation Content Definition Assignments](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_manage_assignments.htm&release=264.0.0&type=5)**  
    Use the Presentation Content Definition Assignments to control which user profiles can access and receive audio briefings in your org. This configuration helps ensure the right users get timely, relevant updates. Only one Presentation Content Definition record is required for Briefings.
- **[Clone and Activate the Scheduled Flow for Briefings](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_clone_activate_scheduled_flow.htm&release=264.0.0&type=5)**  
    Clone and customize the Schedule Daily Briefings of Provider Accounts flow in Flow Builder to schedule audio briefing generation. Set the frequency to daily so users receive the latest briefings before each visit, ensuring they are fully prepared.
- **[Mobile App Configuration for Briefings](https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_mobile_app_configuration.htm&release=264.0.0&type=5)**  
    Configure the object schema for supported Briefings objects and generate a metadata cache to make the relevant objects available in the Life Sciences Cloud Mobile app. The mobile app uses on-device text-to-speech capability, powered by Kokoro, to generate personalized, up-to-date audio briefings for your users.