---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b22c04981ca21e4b38d8cb65f1cc54d19425908f696dc4396d1a81052217732
title: Quote Line Behavior in Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_quote_line_groups_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_quote_line_groups_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57efb0d4dcaacc0c37a83926e3bb7d54dcb4f5875f725fce70d5fd1fcb336950
description: Assign quote lines to user-defined, custom groups to reflect how you package, sell, or fulfill a media plan. You can move eligible lines from one or multiple source groups to a single destination group. After the move, the system recalculates line counts and subtotals for the affected groups.
products:
  - Media
release: "264"
---
# Quote Line Behavior in Groups

Assign quote lines to user-defined, custom groups to reflect how you package, sell, or fulfill a media plan. You can move eligible lines from one or multiple source groups to a single destination group. After the move, the system recalculates line counts and subtotals for the affected groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

You can move individual lines and parent bundle lines between groups. Child bundle lines remain associated with their parent bundle, so you can’t move them independently.

When you use quote line groups, new media plans include a default group. New placements remain in this group until you move them to another group. You can rename the default group, but you can’t delete or reorder it.

Selecting a child line, either alone or with eligible lines, makes the move action unavailable. When you move a parent bundle, its child lines move with it and count toward the destination group’s line count and subtotal.

You can select lines across groups when you perform supported actions such as bulk updates or targeting. Grouping doesn't change line item configuration. Updates to values such as quantity or discount continue to update line pricing and the applicable group subtotal.

Deleting a custom group doesn't delete its quote lines. The lines move to the default group, and the default group's count and subtotal update accordingly.

Quote line groups organize your media plan without changing line item details or grid columns. Existing operations, including line item configuration, bulk actions, availability checks, targeting, discounts, and pricing, continue to work with grouped lines. When you clone a media plan, the clone retains its groups, line assignments, group order, counts, and totals.