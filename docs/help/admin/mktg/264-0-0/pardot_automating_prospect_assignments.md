---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00e76b95212933806c541b44b0caabc50273f3139164e741b3570b4208a1b096
title: Automating Prospect Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_automating_prospect_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_automating_prospect_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b81c9d6408af20877291139b57ca4c4c7aa96ce53f123ee1aa24444426bbdba
description: Account Engagement offers tools to automate prospect assignment based on a prospect’s information and actions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Automating Prospect Assignments

Account Engagement offers tools to automate prospect assignment based on a prospect’s information and actions.

## Automation Rules

An automation rule assigns your prospects based on complex criteria. The rule only assigns prospects who aren't assigned at the time they match the rule’ s criteria.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect has a score of at least 100, has VP or Vice in the job title, and resides in Georgia, Tennessee, or Alabama. Based on matching criteria, the prospect is assigned to the Southeast regional sales representative.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect has a score of at least 100 and a grade higher than a B, and has downloaded one of three white papers. Based on matching this criteria, the prospect is assigned to the Inside Sales group.

## Completion Actions

A completion action assigns prospects based on a successful form submission, specific page view, file download, or a custom redirect click. Completion actions don’t reassign prospects who already have an owner.

To assign based on a combination of criteria (for example, a mix of form submissions and custom redirect clicks), use an automation rule instead.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example A prospect submits a form to request a free trial. Based on this interest, the prospect is immediately assigned to a sales group.

## Engagement Program Actions

An engagement program action assigns prospects based on how they respond to your program.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

A prospect in a 30-day nurturing program clicks a link to request a trial. Use an assign to user step to assign the prospect to a sales rep.

#### See Also

- [Engagement Program Actions](https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_program_actions.htm&release=264.0.0&type=5 "In an engagement program, action steps do something to prospects, such as sending them an email or changing a field value.")