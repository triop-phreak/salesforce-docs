---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce6c7bb8c9de94dec02487894c3289d5abf9210d0a35cf44ff3e621914d9661c
title: Before You Begin with Automatic Visit Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_before_you_begin_automatic_visit_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_before_you_begin_automatic_visit_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 181c4781a6dbb6192e9e0357258b769d6e05aa86c953095419492e5ca8560e94
description: Consider these points before working with automatic visit planning.
products:
  - Consumer Goods
release: "264"
---
# Before You Begin with Automatic Visit Planning

Consider these points before working with automatic visit planning.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

Make sure that the following setup is complete before you generate visits:

- Add each user to an Internal Organization Unit by using an Internal Organization Unit User record, select Default Internal Organization Unit, and specify the user's operating hours. The operating hours determine the user's working days.
- On the Trade Internal Organization Unit record for the Internal Organization Unit, specify the Calendar Week Start Day and the Calendar Year Start Week.
- Create a visit specification for the Internal Organization Unit. The visit date that you select must be within the Valid From and Valid To dates of the visit specification.
- Create an AVSP for each account that the visit specification covers. In each AVSP, specify the account, the visit specification, the business function, the planned visit day, the planned visit start time, the visit duration, and the scheduling pattern and dates. If the visit specification has no active AVSPs for the selected date, the system doesn't generate visits.
- For each account in the Internal Organization Unit, create an Account Role record with the Retail Store role and an Account Internal Organization Unit record that links the account to the Internal Organization Unit.
- Create an account team member period for each user and account. The role must match the business function in the AVSP, and the period must include the visit date. Substitution periods aren't considered.
- Create a location named Default Location.
- Make sure that the users who generate visits have permission to create visits and edit assessment tasks.

Note: You can create up to 200 visits at a time. If your selection results in more than 200 visits, the system doesn't create any visits.

Depending on the Account Visit Schedule Plan, if the planned visit date differs from the actual date, the system creates multiple visits during the week.

To avoid duplicates, the automatic visit planning process verifies whether an automatic visit is created for the same day, user, visit specification, and customer before creating a visit. If a manually created visit exists for a user and you selected Check Overlap in the visit template, then the system selects the status of the new visit to Unscheduled. The Check Overlap setting validates overlapping visits only during automatic visit planning in the desktop app.

Note: Visit planning is available for the current week, the next week, or any future calendar week.