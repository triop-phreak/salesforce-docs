---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9e5383be1f79f4abdd8d799968527d2aa59350905f22ad569121e6a5d05570e
title: Focus Smart Clips on the Calls That Matter with Account and Opportunity Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_ci_smart_clips_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_ci_smart_clips_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fb31da93c80c85a15a36218b10fc4755ed7807883ed3361aa6ea0fc41724057
description: Control which calls generate Smart Clips by setting conditions on Account and Opportunity records. Your Slack channel shows only the clips that matter to your team, instead of every clip from every call. Previously, Smart Clips posted every generated clip from all calls.
products:
  - Cross Cloud
release: "264"
---
# Focus Smart Clips on the Calls That Matter with Account and Opportunity Filters

Control which calls generate Smart Clips by setting conditions on Account and Opportunity records. Your Slack channel shows only the clips that matter to your team, instead of every clip from every call. Previously, Smart Clips posted every generated clip from all calls.

**Where:** This change applies to Lightning Experience with Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions. Smart Clips requires Momentum with call recording enabled and a connected Slack org.

**When:** This feature is available in December 2026.

**Why:** Set conditions to limit clip creation to the calls that matter to your team. Opportunity filters support the Amount, Stage, Close Date, and Opportunity Type fields. Account filters support fields such as Annual Revenue, Industry, and Account Type.

For example, create clips only for opportunities above a certain amount or in specific stages, or focus on accounts that match your criteria. You can also combine multiple conditions to fine-tune which calls generate clips.

**How:** On the Configure Wall of Love Clips modal, under Select Calls for This Feed, select **Specific Calls Only** to filter which calls create clips. From the Object dropdown, select **Account** or **Opportunity**. Then build each condition by selecting a field, an operator, and a value.

Use the Create Clips When dropdown to select how your conditions combine. To add more conditions, click **Add Condition**, and when you're done, save your work.

To generate clips from every recorded call, select **All Recorded Calls**.

![The Account and Opportunity filtering window for Smart Clips](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/rn_smart_clips_filters.png)

#### See Also

- [_Salesforce Help:_ Set Up Smart Clips](https://help.salesforce.com/s/articleView?id=sales.mci_setup_smart_clips.htm&language=en_US)