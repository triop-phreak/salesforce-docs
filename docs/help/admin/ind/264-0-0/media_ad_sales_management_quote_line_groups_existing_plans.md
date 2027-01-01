---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c93794102a828fa6ec5583dc7e0e57ed98a27456d4ea24adeed5dbb00855b9eb
title: Quote Line Groups in Existing Media Plans and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_quote_line_groups_existing_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_quote_line_groups_existing_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b069ce78fcadfdc2ce52e6e3ce0eb458ce0bb41d544672df59b07967af251424
description: Media plans created before enabling quote line groups can contain lines that have no group assignment. When you turn on groups and open one of these plans, the unassigned lines appear separately. A message prompts you to assign them to a group before creating an order.
products:
  - Media
release: "264"
---
# Quote Line Groups in Existing Media Plans and Orders

Media plans created before enabling quote line groups can contain lines that have no group assignment. When you turn on groups and open one of these plans, the unassigned lines appear separately. A message prompts you to assign them to a group before creating an order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Assign every unassigned line to the default group or a user-defined group before you create an order. The message and the unassigned lines section disappear after all lines have a group assignment.

The message doesn't prevent order creation and the order grid doesn't show unassigned lines. They remain part of the order total and appear in the generated PDF, but not in the order grid, creating a mismatch across representations. Assigning all lines before order creation keeps the media plan and order views consistent. For media plans created after turning on the quote line groups, the default group prevents this condition by providing an initial assignment for new placements. When you clone a grouped media plan, Salesforce preserves its group structure and line assignments in the new plan.