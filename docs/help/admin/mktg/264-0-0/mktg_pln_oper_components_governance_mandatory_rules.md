---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8821441f0399e687023a70980c7349f40d23d1295f08c904ebb801aa094f1c19
title: How Compliance Reviews Work in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_components_governance_mandatory_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_governance_mandatory_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7214118525ddb196a7098b41ede60cb310d1392ba204bf6ecc51c90da285de3
description: A compliance review applies to marketing work in one of two ways. Someone requests a review for a specific piece of work, or a company requires a control across a whole category of work. Either way, the owner sends the review requests, and each review goes to a reviewer, who checks the work and notes whether it passes. Each record then rolls up its reviews into one overall compliance status.
products:
  - Marketing
release: "264"
---
# How Compliance Reviews Work in Marketing Planning and Operations

A compliance review applies to marketing work in one of two ways. Someone requests a review for a specific piece of work, or a company requires a control across a whole category of work. Either way, the owner sends the review requests, and each review goes to a reviewer, who checks the work and notes whether it passes. Each record then rolls up its reviews into one overall compliance status.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

## Start a Compliance Review

A compliance review starts in two ways:

  
| Method | Use Case | Example |
| --- | --- | --- |
| Requested | To set up a review on a specific campaign, program, or tactic, someone adds the control that applies. | A marketing manager adds a brand compliance review to one promotional campaign that uses new creative. |
| Mandatory | A company requires a control across a whole category of work. Each record that fits the rule gets the review on its own, without anyone adding it. | Every new go-to-market program in a region gets a data usage policy review on it. |

## Route Reviews to Records and Reviewers

A mandatory control applies to a defined set of marketing work, from a broad category to a specific part of the marketing hierarchy. For example, one control can apply to every go-to-market program in a region, although another applies only to the campaigns within a single initiative.

Each review also goes to a reviewer. A requested review goes to the reviewer whom the requestor selects, and a mandatory control carries a default reviewer.

## Send and Manage Reviews

The owner of a record sends its review requests, for both the mandatory controls and any requested reviews. When the owner sends the requests, each reviewer gets an in-app notification and an email for their reviews. For requests that go to a user group, every group member gets a notification.

A reviewer evaluates the record against the control and sets a result, along with a reason: completed, failed, or waived. A review can go through more than one round, so a record returns for another review after a failed or waived result.

A single piece of marketing work can have up to 200 reviews, and each review can have up to 25 rounds.

## Roll up Compliance Status

Each record rolls its reviews up into one overall compliance status: not started, compliant, or not compliant.

A record stays as Not Started while any review is still open. It moves to Compliant after every review is complete and passes. It moves to Not Compliant after all reviews are complete and one or more didn't pass.

![Complete review workflow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_pln_oper_review_workflow.png)

#### See Also

- [_Salesforce Help:_ Create Rules for Mandatory Controls](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_components_governance_mandatory_controls_rules.htm&release=264.0.0&type=5 "A company can require compliance controls across a whole category of marketing work. A mandatory compliance rule captures that requirement and applies controls to a type of work. When someone creates work that matches an active rule, that work gets its required reviews automatically.")