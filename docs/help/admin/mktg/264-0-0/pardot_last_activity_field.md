---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d7dffc6bec3cb47d5796c0c62d6b2795f71aac424e9d9df4f40d94349417ed
title: Tracking Most Recent Prospect Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_last_activity_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_last_activity_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48d0505928b7ea64090976ecfa8e49b873312ed94b70676b824f19591170745
description: The Last Activity field shows the date and time a prospect last interacted with your marketing assets. The field updates when a prospect takes an action, such as clicking a link or submitting a form. Most prospect activity updates the Last Activity field, but there are some exceptions. The field doesn’t update if the activity is the initiated by an Account Engagement user, such as sending an email.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Tracking Most Recent Prospect Activity

The Last Activity field shows the date and time a prospect last interacted with your marketing assets. The field updates when a prospect takes an action, such as clicking a link or submitting a form. Most prospect activity updates the Last Activity field, but there are some exceptions. The field doesn’t update if the activity is the initiated by an Account Engagement user, such as sending an email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

The following activities don’t update the timestamp on the Last Activity field.

- Email opens
- Email sends
- Email bounces
- Opportunity created, lost, or won
- Automation rule actions
- Inclusion in Engagement Studio programs
- Prospect imports

#### See Also

- [Engagement History Custom Lightning Component Activity Glossary](https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_glossary.htm&release=264.0.0&type=5 "These prospect activities appear in the Engagement History Custom Lightning component. The component doesn’t show activities for archived prospects.")