---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e66064d1a4f104bf0d951d08f5c0bdd9c25bc426c9fe338c7fda28e89a5fcaee
title: Escalation Rule Entries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/rules_escalation_rule_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.rules_escalation_rule_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95f854eebfca3d0e60d280ebab1c51a1e1a8e6ed35d6d2f200f06dcadd8997c8
description: Escalation criteria specify the conditions under which a case escalates. We store your criteria in a rule entry.
products:
  - Service Cloud
release: "264"
---
# Escalation Rule Entries

Escalation criteria specify the conditions under which a case escalates. We store your criteria in a rule entry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When Salesforce applies an escalation rule to a case, it inspects the case and compares the case to the criteria in the rule entry. If the case matches the criteria defined in the rule entry, Salesforce runs the escalation actions.

Let’s break down the parts of an escalation rule entry and go over the best practices for each step:

![Screenshot of rule entry page for an escalation rule with callouts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/rules/rules_escalation_rule_entry.png)

Step 1: Rule Entry Order

The Sort Order determines the sequence in which Salesforce evaluates rule entries \[1\]. Typically, orgs use one escalation rule that’s made up of several rule entries.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip As a best practice, put the most complex rule entries at the beginning of the sort order. Put more generic rule entries at the end of the sort order.

Suppose that you have five rule entries. Salesforce looks at the first rule entry to see if its criteria matches the case. If the criteria matches, then Salesforce stops evaluating and escalates the case. If the criteria doesn’t match, then Salesforce looks at the second rule entry to see if it matches, and so on, until it finds a match.

If the first rule entry is generic, then Salesforce finds a match and escalates the case without continuing to evaluate later rule entries.

It’s a good practice to put a generic “catch-all” rule entry at the end of the rule entry order. The catch-all rule entry is designed to escalate cases that don’t meet the criteria specified in the other rule entries. For example, perhaps you want to escalate cases that have been open for more than 48 hours. Create a rule entry that contains no criteria so that it catches all remaining cases, and specify that cases escalate 48 hours after they were created.

Step 2: Rule Entry Criteria

The rule entry criteria define the case field values that trigger an escalation. When Salesforce evaluates the rule entry, it looks at the criteria and sees if the criteria match the field values set on the case. If the criteria match, the case is escalated.

Run this rule if the criteria are met

You can define escalation criteria using field values by selecting **criteria are met** \[2.1\].

Select the field, select the operator, and select the value \[2.2\]. For example, suppose that we want to escalate cases that are high priority and from our two biggest customers, Acme and Global Media. We can create a rule entry that escalates cases where the Priority field equals _High_ and the Account: Account Name field equals _Acme_ or _Global Media_.

You can specify more field values by filling out the rows.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip By default, the filter concatenates the rows using AND. However, if you want to use a different filter operator, click **Add Filter Logic** \[2.3\]. You can refine the filter using parentheses, AND, and OR. For example, (1 AND 2) or (3 AND 4).

Run this rule if the criteria are met

You can define escalation criteria using a formula by selecting **formula evaluates to true**.

Enter a formula that returns a value of True or False. Salesforce triggers the rule if the formula returns “True.”

Step 3: Business Hours Criteria

Business hours let you specify when your support team is available \[3\]. If business hours are specified on the escalation rule, then escalation actions occur only during business hours.

Let’s look at some examples. Let’s say that your support team is based in San Francisco and works from 9 AM-5 PM Monday-Friday, Pacific time.

Ignore business hours

If you don’t want to use business hours when calculating when cases are escalated, select Ignore business hours. In this situation, a case is escalated without consideration of the support team’s business hours or the case’s business hours. For example, a case might escalate at 3 AM Pacific time, even though the support team isn’t available.

Use business hours specified on the case

A case might have different business hours than your support team. If business hours are specified on the case, then the case escalates during the case’s business hours.

Suppose that your support team is located in San Francisco and works 9-5 Pacific time, but your customer is located in New York and operates on Eastern time. You could specify Eastern business hours on the case, so that your support team knows to contact the customer during Eastern business hours. If Use business hours specified on the case is selected, then the case escalates during East Coast business hours. So, a case could escalate at 6 AM Pacific, because that’s within Eastern business hours (9 AM -5 PM Eastern, which is 6 AM-2 PM Pacific).

Set business hours

Use the lookup to select the business hours that are defined for your company. If you select this option, then cases are escalated during these hours. Perhaps you’ve defined business hours as 9 AM-5 PM Pacific time. If you select the 9-5 Pacific time business hours, then cases would only be escalated during that time period.

Step 4: How Escalation Times Are Set

Specify when the escalation clock starts ticking by specifying how escalation times are set \[4\]. Your selection here affects when the time period specified in the Age Over field begins to run. You can set the Age Over field on the Escalation Actions page.

When case is created

The escalation clock starts ticking when the case is created, and the case escalates when the time period set in the Age Over field expires.

If Age Over is set to 5 hours, then the case escalates five hours after the case is created. If the case is created at 9 AM on Monday morning, it would escalate at 2 PM on Monday afternoon.

When case is created, and disable after case is first modified

The escalation clock starts ticking when the case is created but stops when the case is modified, provided that the case is modified before the Age Over time period expires.

If Age Over is set to 5 hours, then the case escalates five hours after the case is created unless the case is modified before five hours elapse. If the case is created at 9 AM on Monday morning and isn’t modified within the five-hour period, then the case would escalate at 2 PM on Monday afternoon. However, if the case is created at 9 AM on Monday and a support rep modifies the case at 10 AM, then the case wouldn’t escalate.

Based on last modification time

The escalation clock starts ticking when the case is modified.

If Age Over is set to 5 hours, then the case escalates five hours after the case is last modified. Suppose that the case is created at 9 AM on Monday morning and a support rep modifies the case at 10 AM. The case would escalate at 3 PM on Monday afternoon, which is five hours after the 10 AM modification.

#### See Also

- [Set Up Escalation Rules](https://help.salesforce.com/s/articleView?id=service.rules_escalation_create.htm&release=264.0.0&type=5 "Escalation rules automatically escalate cases when the case meets the criteria defined in the rule entry. You can create rule entries, which define criteria for escalating a case, and escalation actions, which define what happens when a case escalates.")
- [Escalation Actions](https://help.salesforce.com/s/articleView?id=service.rules_escalation_actions.htm&release=264.0.0&type=5 "Escalation actions specify when the case escalates and what happens when the case escalates. An escalation rule can reassign the case to another support rep (user) or support queue (queue). An escalation rule also can send notification emails to the new assignee, to the current case owner, and to other recipients.")