---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7187c83e217aae04426a13bb7643cc6bad29dc2b174f84145e529ed4bd6ecb
title: Capture and Review Sales Conversations with Momentum
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_ci_momentum.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_ci_momentum.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e67d6fb56a485866f6890e01c3d57cd6209b32ce3fdf3dcf9c10ee74fa195f2
description: Share rich contextual data about customer interactions with your sales teams. Momentum automatically captures recorded sales conversations and structures them in Salesforce alongside relevant insights and any deal risks. Your reps can better prepare for scheduled calls, and review recordings, call summaries, and next steps with ease. And with Momentum’s data foundation, your teams can see these insights, buying signals, and deal risks surfaced in relevant areas across Salesforce.
products:
  - Cross Cloud
release: "264"
---
# Capture and Review Sales Conversations with Momentum

Share rich contextual data about customer interactions with your sales teams. Momentum automatically captures recorded sales conversations and structures them in Salesforce alongside relevant insights and any deal risks. Your reps can better prepare for scheduled calls, and review recordings, call summaries, and next steps with ease. And with Momentum’s data foundation, your teams can see these insights, buying signals, and deal risks surfaced in relevant areas across Salesforce.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited Editions with the Agentforce for Sales add-on, or is included in Agentforce 1 Sales Edition.

**When:** This feature is available on a rolling basis starting in early November.

**Why:** From the Momentum tab, users can access their call library, including a list of their upcoming video calls and recorded calls.

![Momentum tab with the Call Library displayed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/ci_call_lib.png)

Your organization’s recording, consent, privacy, and exclusion settings determine which conversations Momentum captures.

Video calls are related to relevant participants and opportunity or account records. Each call features a recording player, transcript, call summary, and action items.

![Momentum video call record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/ci_video_call2.png)

The Insights tab features relevant distillations–or memory fragments–from the call, including praise, objections, and product feedback. Examine these reusable fragments across calls to get a complete sense of how things are going with your team’s sales conversations.

![Insights tab on video call record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/ci_conv_insights.png)

After activating Momentum, you can turn on features like Call Coaching to access more information about individual calls. You can also harness this data across calls, use it to configure automatic field updates or field update suggestions for opportunity and account fields, or access it headlessly in other interfaces.

**How:** Momentum requires a connection to Google Workspace or Microsoft 365, Data 360, and Einstein Generative AI. Momentum isn’t compatible with Einstein Activity Capture or Einstein Conversation Insights. Momentum does not capture or process voice calls. Momentum isn't yet fully supported in Japanese.

To turn on the feature, from Salesforce Go, enter Momentum under Features. Then connect your organization’s supported calendar and conferencing providers, review the generated configuration, and activate **Momentum**. After you’ve turned on Momentum, users need to connect their video providers.

#### See Also

- [_Salesforce Help:_ Requirements and Considerations for Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_requirements.htm&language=en_US)
- [_Salesforce Help:_ Set Up Momentum](https://help.salesforce.com/s/articleView?id=sales.mci_setup_parent.htm&language=en_US)