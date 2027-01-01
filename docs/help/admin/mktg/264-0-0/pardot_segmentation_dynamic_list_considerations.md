---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deea7252c7d98932ac357e328c05bd679b030fd620480367bf4a976b85821564
title: Considerations for Using Dynamic Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_segmentation_dynamic_list_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_segmentation_dynamic_list_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6413350babd844b725f12c5a417e527125ab84ce9bc144502f9031fad861a283
description: When using dynamic lists, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using Dynamic Lists

When using dynamic lists, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

- If you use a dynamic list as a recipient list in a scheduled email send, the email is sent to all prospects on the list when the email is sent.
- You can mark a dynamic list as public and display it on your email preference center so that prospects can opt out of the list. Only the prospects who meet the list’s criteria can see the list on the email preference page.
- If you split a dynamic list, the resulting lists are static, but the original dynamic list doesn’t change.
- A dynamic list uses up system resources, so remove the dynamic lists that you don’t need or convert them to static. For best performance, we recommend maintaining no more than 1,000 dynamic lists.
- If you convert a dynamic list to static or split it into two static lists, you can’t restore it to a dynamic list. A static list doesn’t automatically update based on rule criteria.
- When using the account or opportunity rule criteria, the dynamic list matches only those prospects that have an associated opportunity or account. Prospects without an opportunity or account don’t match the list.
- If you move a dynamic list out of the recycle bin, before sending, wait until you receive a confirmation email that the list is restored.
- When a change is made to a Salesforce campaign name or other fields, the dynamic list isn’t recalculated. Prospects that match the dynamic list criteria continue to match until the prospect record is updated.
- When you copy a dynamic list and convert it to a static list, prospects can still be added to or removed from the original dynamic list. The resulting static list can therefore have a different number of prospects than the original dynamic list.