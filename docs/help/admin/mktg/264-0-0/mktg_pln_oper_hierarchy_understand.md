---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d8418b27ae42c038fed10ed247a9a6e2c2f17a6ff7904cf6eb8a76b786b3259
title: How Planning Hierarchies Work in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_hierarchy_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_hierarchy_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18446c29d7ce0b1c2811f40e3c3a09fb0666a6161e5a572afb76b27cebf0ebad
description: A marketing planning hierarchy is the cascading structure that connects company objectives to the marketing work that supports them. Each level represents a different scope of ownership and responsibility, from CEO-level objectives down to the plans that marketers work on.
products:
  - Marketing
release: "264"
---
# How Planning Hierarchies Work in Marketing Planning and Operations

A marketing planning hierarchy is the cascading structure that connects company objectives to the marketing work that supports them. Each level represents a different scope of ownership and responsibility, from CEO-level objectives down to the plans that marketers work on.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

## What a Planning Hierarchy Does

A planning hierarchy breaks down company objectives into progressively smaller, more tactical pieces of work. Leadership sets the top-level objective. Marketing executives cascade that objective into initiatives or directives. Marketing directors break initiatives into programs. Marketers turn programs into executable plans.

Each level owns a piece of the work, and each level's results roll up to support its parent level. Budgets, goals, and timelines flow from the top down. Results and outcomes roll from the bottom up. For example, a CEO's revenue objective becomes a CMO's directive, then a director's program, then the plans that campaign managers build.

## Why Planning Hierarchies Matter

A planning hierarchy connects every piece of marketing work to the strategy behind it. Results roll up automatically, so executives see whether their objectives are on track. Campaign managers know which program their work belongs to and what results they're accountable for. Reviewers see what the work supports, which goals it targets, and which budget funds it before they approve anything.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example The CEO sees that $8 million of the $20 million marketing budget goes to new market expansion. The regional director sees 12 programs and 40 plans running under that directive. A campaign manager running a webinar series sees that it rolls up to the Q3 Product Launch program, which rolls up to new market expansion. New market expansion rolls up to the 15% revenue objective. Everyone sees their part and how it connects.

## Hierarchies Are Flexible, Not Fixed

You control how you structure the hierarchy. Define which levels exist, what they're called, and how they nest in the hierarchy. You also decide how many levels deep the hierarchy goes. The hierarchy adapts to how your company's marketing team works, rather than forcing the team into a predefined structure.

Control which levels can roll up to which other levels. For example, set up a hierarchy, such as Objective, Initiative, Program, and Plan. Most of the time, a plan rolls up to a program, and a program rolls up to an initiative. But the hierarchy also supports a plan rolling up directly to an initiative, skipping the program level entirely. Skip-level flexibility eliminates placeholder records required to satisfy a rigid structure. For example, a team can roll a pilot plan straight up to an initiative, with no program in between.

## Control Who Creates Work at a Level

A hierarchy also controls who creates work at each level, not just how work rolls up. By default, anyone with permission to create marketing programs can create them at any level. When a level needs tighter control, add allowed creators to it. An allowed creator can be an individual user, a public group, or a profile. After you add allowed creators, only those users can create programs at that level. Adding an allowed creator grants permission only to create programs at that level. It doesn't grant permission to view, edit, or delete the programs at that level. This way, you control who adds new work without changing access to existing programs.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example On the corporate hierarchy, the Initiative level has two allowed creators: the VP Marketing profile and a Regional Program Leads public group. Now, only a VP of marketing or a member of that group can create an initiative at that level. Levels without allowed creators stay open to anyone who can create programs.

## One Company, Multiple Hierarchies

Create multiple hierarchies for the entire company. Different business units, geographies, or teams can operate with their own hierarchies that match how they work. Each team structures its hierarchy independently, and all of them roll up into company-wide reporting.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example Your corporate marketing team uses Objective, Initiative, and Program. Your regional teams use Objective and Program. Your product marketing group adds a Workstream level that the other teams don't need. All three hierarchies roll up into the same executive dashboard, but each team works the way they prefer.

#### See Also

- [_Salesforce Help:_ Configure Planning Hierarchies](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_hierarchy_create.htm&release=264.0.0&type=5 "Configure the planning hierarchy tiers that your marketing teams use to organize and track work. Define the tiers that connect executive objectives to executable plans, and then assign those tiers to hierarchy groups. Create multiple groups when different teams need different hierarchy structures.")