---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6a88f5f043ac05feb1c551b5dbca4d96878e70755df318e3021468a399783c1
title: Let Prospects Repeat Engagement Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_studio_repeating_programs_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_studio_repeating_programs_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c52bd0848497687d2e4cba9774aa017572e13bfe2be88872726b7fa03a25a2b
description: Remind prospects of recurring events, renewals, and other activities with repeating engagement programs. Allowing prospects to enter a program more than one time simplifies your workflow and saves you the time of rebuilding duplicate programs.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Let Prospects Repeat Engagement Programs

Remind prospects of recurring events, renewals, and other activities with repeating engagement programs. Allowing prospects to enter a program more than one time simplifies your workflow and saves you the time of rebuilding duplicate programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

All the standard considerations for using engagement programs apply to programs that are repeatable. Here are a few additional considerations for working with repeating programs:

- You can have up to 10 scheduled and active repeating programs at a time.
- After you start a repeatable program, you can’t change it back to a one-time program. However, you can edit the re-entry settings.
- Prospects repeating a program an excessive number of times can cause performance issues. To help avoid excessive repeats, you can limit how many times a prospect is eligible to enter a program.
- For programs with limited entries, the start and end steps show you how many prospects completed the program and are eligible to reenter.
- The tooltips show the total number of prospects who completed steps and doesn’t account for repeat prospects. For example, if 5 prospects enter a program twice, the number would be 10.
- When you edit re-entry settings for an active program, the new settings apply to prospects currently in the program. For example, if you decrease the max entry limit, prospects on the end step who meet the new limit aren’t eligible to reenter.

To make a program repeatable, select **Allow prospects to enter a program more than once** when you create or edit a program. Use only whole numbers for the days before eligible to reenter setting, and if you limit total program entries.

![An excerpt from the start card shows the reentry settings with labels and fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_engagement_studio_prospect_reentry.png)