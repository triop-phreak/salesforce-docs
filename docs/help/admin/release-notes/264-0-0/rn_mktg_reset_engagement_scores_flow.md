---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d424c0ad00c88dc76fd970d1e9656c333d20efa8e86e094b906c7803a8a3d277
title: Keep Engagement Scores Focused on Current Buying Intent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_reset_engagement_scores_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_reset_engagement_scores_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0bc8f05a8a01f1b73f051ecfa4bb117bc4fc7a782a4856f8eff763544e16c6d
description: Use the Reset Score invocable action in Flow Builder to reset engagement scores to zero. Reset scores when an opportunity closes as lost, a contact re-enters a nurture program, or a campaign or scoring period begins, so you can prioritize records based on current activity.
release: "264"
---
# Keep Engagement Scores Focused on Current Buying Intent

Use the Reset Score invocable action in Flow Builder to reset engagement scores to zero. Reset scores when an opportunity closes as lost, a contact re-enters a nurture program, or a campaign or scoring period begins, so you can prioritize records based on current activity.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Marketing Cloud Next Growth or Advanced.

**How:** Before you use the Reset Score action, republish existing scoring models. Then add the Reset Score action to a flow and configure it with the scoring model and record IDs to reset.

When you reset an account's score, the action also resets scores for related contact records. The action doesn't count toward the 30-rule limit for people and account scoring models.