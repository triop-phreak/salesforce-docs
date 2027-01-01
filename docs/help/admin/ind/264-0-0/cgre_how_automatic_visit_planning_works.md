---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4e718b0f094b99eef2965a98c8402837481db3d4a76c7c98b2c9c14bfaf5227
title: How Automatic Visit Planning Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_how_automatic_visit_planning_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_how_automatic_visit_planning_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c30adc1416f925905957835f4c752cd4747aeda51daa77a167b26915822dfa14
description: Let's learn how automatic visit planning works for the creation of a visit.
products:
  - Consumer Goods
release: "264"
---
# How Automatic Visit Planning Works

Let's learn how automatic visit planning works for the creation of a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

When you select a visit specification and a date, the system plans visits for the week that includes that date. The system does the following:

- Determines the visit week based on the Calendar Week Start Day and Calendar Year Start Week of your Internal Organization Unit. The visit week appears on the Add Your Visit Preferences screen.
- An Account Visit Schedule Plan defines the account to visit, the business function, the planned visit day, the planned visit start time, the visit duration, and how often the visit repeats.
- Creates a visit for each user whose account team role matches the business function in the AVSP and whose account team period is active on the visit date. If the business function is blank or the role is null, it matches all users.
- Creates each visit on the planned visit day in the visit week. The start time of the visit is the planned visit start time on the AVSP, and the end time is calculated from the visit duration and duration unit on the AVSP. The visit specification determines the visit description, which is the account name followed by the visit specification description, and whether visit overlaps are allowed. If the planned day isn't a working day in the user's operating hours, or if the visit overlaps another visit or a calendar event and the visit specification doesn't allow visit overlaps, the status of the visit is set to Unscheduled. Otherwise, the status is Planned.
- Attaches existing unassigned non-standard assessment tasks that match the account, user, visit specification, and date to the new visits. The system doesn't create new assessment tasks.