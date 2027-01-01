---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cc79302d3347366e52369c6c9c619d520a6eacf0db07ddde34bf632fd8d0641
title: How Marketing Goal Actuals Update and Roll up in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_components_goals_actuals_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_goals_actuals_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f294ff7a3745cb5c30c2e1f01761a3e814c485d7dbf62cd4db8658d4400d9e6e
description: Goal actuals update from the bottom up. When a campaign goal's actual value changes, that change rolls up to its parent goals on its own, keeping the totals current.
products:
  - Marketing
release: "264"
---
# How Marketing Goal Actuals Update and Roll up in Marketing Planning and Operations

Goal actuals update from the bottom up. When a campaign goal's actual value changes, that change rolls up to its parent goals on its own, keeping the totals current.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

## Refresh Campaign Goal Actuals

When you link a campaign goal to a semantic metric definition, its actuals refresh on their own each day. You don't enter or import anything.

Each refresh pulls only the results that belong to the goal. The metric tracks results by date, and the goal counts only its own campaign's results within the goal's start and end dates. The goal applies its campaign and dates on its own. For example, a webinar campaign goal that runs from January 1 to March 31 counts only that campaign's registrations in those three months.

The refresh runs early each morning in the org's time zone. You can also refresh a goal's value yourself at any time. If a goal can't refresh one day, the rest still update, and each goal keeps its last saved value until the next successful refresh. You get an in-app and email notification each time a goal's value refreshes, whether it refreshes automatically or you refresh it yourself. The notification tells you whether the refresh saved the new value or failed.

## Roll up Actuals to Parent Goals

A parent goal's actual comes from the results reported on its child goals. When a campaign goal's actual value changes, that change rolls up to its parent goals on its own. If a goal's actual comes from another source, such as a program goal with a manually entered or imported value, update the parent goal's actual yourself. Parent totals stay current for campaign goals without any extra step.

The rollup adds up each child goal's actual value at that moment, no matter how each value got there. It doesn't change the child values. It just totals those values. You also get an in-app and email notification when a child goal's value rolls up to its parent, whether the rollup succeeds or fails.

When you move a goal to a different parent, both parent goals update on their own. The former parent's total drops the moved goal's contribution, and the new parent's total adds it. Each parent then recalculates from its remaining child goals.

![Goal rollup calculation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_pln_oper_goal_rollup.png)

## Keep Child Targets Within the Parent Target

As you break down a goal across levels, the child targets can add up to the parent target, but not go over it. These rules also apply to the goal hierarchy:

- Each child goal's dates fall within its parent goal's dates.
- Each child goal matches its parent's type and subtype.
- A goal hierarchy or a program hierarchy can have up to 100 goals.
- A goal can pull actuals from a semantic metric definition only if it has no child goals.