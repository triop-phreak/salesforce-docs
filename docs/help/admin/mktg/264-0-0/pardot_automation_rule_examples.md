---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d1cad6c799394c7a7031c2241a288ed5d35f0c737cd35b9d54259ed2f9e92cb
title: Automation Rule Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_automation_rule_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_automation_rule_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b285a49865d13dc4ea160df7ef8a1b33a674491bc588c9fef789861073f4afc
description: Automation rules perform actions based on criteria. Here are some examples of common automation rule use cases.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Automation Rule Examples

Automation rules perform actions based on criteria. Here are some examples of common automation rule use cases.

## Change Prospect Profile

This rule changes a prospect’s profile to Executive Buyer if the person is in Texas, works at a midsize company, and has a particular score for corporate culture.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Rules

- Match Type | Match All
- Prospect default field | State | is | TX
- Prospect account field | Number of Employees | is between | 100 and 250
- Prospect custom field | Corporate Culture | is between | 8 and 10

Actions

- Change prospect profile | Executive Buyer

![example of automation rule used for grading](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_automation_rule_executive_buyer_example.png)

## Add Prospects to a List

This rule adds a prospect to the Newsletter Interest list when the person reaches a grade of C+ or better.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Rules

- Match Type | Match All
- Prospect grade | is greater than | C+

Actions

- Add prospect to list | Newsletter Interest

![example of a rule that adds a prospect to a list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_automation_rule_example_add_to_list.png)

## Adjust Prospect Score

This rule adds 50 points to the score of a prospect who submitted the Demo Request form or attended the Engage Alerts webinar.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Rules

- Match Type | Match Any
- Prospect from | Demo Request | was completed successfully
- Prospect webinar | attended webinar | Engage Alerts

Actions

- Adjust prospect score | by | +50

![example of a rule that increases a prospect score](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_automation_rule_examples_adjust_score.png)

## Decrease Prospect Score Based on Inactivity

This repeating rule checks for prospects with no activity in the past 30 days. It decreases inactive prospect scores by 20 points every 30 days that a prospect in inactive.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Rules

- Match Type | Match All
- Prospect time | last activity days ago | is greater than | 30
- Prospect score | is greater than | 0

Actions

- Adjust prospect score | by | –20

![an example of a rule that decreases prospect score](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_automation_rules_examples_decrease_score.png)

## Assign a Prospect Based on Form Submission and Location

This rule combines criteria and prospect actions. If a prospect expresses interest in a demo by completing a Demo Request and is also from Georgia, Alabama, Tennessee, or Florida, the prospect is assigned to the Southeastern US Reps user group.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example

Rules

- Match Type | Match All
- Prospect default field | State | is | GA;AL;TN;FL
- Prospect form | Demo Request | was completed successfully

Actions

- Assign prospect to user in group | Southeastern US Reps

![automation rule example that assigns prospects based on location](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_automation_rule_examples_assign_based_location.png)