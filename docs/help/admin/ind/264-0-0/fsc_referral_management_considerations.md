---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7606c1245a4c13b4c39786555a0ec00f37d2ccb35ce74a7d24a7d0b63d411044
title: Considerations for Using Referral Management in Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83e166597a9d482dec45310dc7e378b7c7dce84ce240c067ef365d865bc97511
description: Keep in mind these considerations and best practices for creating referral intake configurations, creating assignment rules, and enabling org settings to ensure a seamless referral creation and routing experience for your users.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Referral Management in Financial Services

Keep in mind these considerations and best practices for creating referral intake configurations, creating assignment rules, and enabling org settings to ensure a seamless referral creation and routing experience for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Considerations for Referral Intake Configurations

Review these considerations and limitations.

- You can create up to 10 referral intake configurations per org, but only one configuration can be active at a time. Delete unused configurations.
- Each intake form can have a maximum of 5 steps. If your form requires more steps, consider using progressive disclosure within sections to simplify the workflow.
- Each intake form can have a maximum of 10 sections across all steps.
- Each section can have a maximum of 25 fields. If a section exceeds this limit, split the fields into multiple sections for a better user experience.
- An intake form can have a maximum of 75 fields in total across all steps and sections. Remove optional fields or split the form into multiple definitions if you reach this limit.
- Each section supports a maximum of 10 conditional visibility rules. If your logic is complex, simplify the conditions or use separate sections.

## Considerations for Referral Assignment Rules

Review these considerations and limitations.

- You can create up to 200 assignment rules per org, with a maximum of 100 active rules at any time. To stay within these limits and make room for new rules, regularly deactivate unused rules and archive expired ones.
- Limit each assignment rule to a maximum of 15 criteria. To handle complex routing, simplify your criteria or split the logic across multiple rules.
- Limit each assignment rule to a maximum of five condition groups. To handle more complex logic, create separate rules.
- For referral assignment, output mapping in expression sets is limited to the OwnerId field of the Referral object.

## Best Practices for Referral Intake Forms and Assignment Rules

- To maintain high completion rates and reduce user drop-off, limit each form to a maximum of 20 required fields.
- To optimize form completion rates, limit your total field count to 30 fields or fewer. Although the platform supports up to 75 fields, leaner forms prevent rendering issues for mobile users, who can experience problems with more than 30 fields.
- Limit multi-select picklist fields to a maximum of 50 options. If you need more choices, use a lookup field instead.
- Order your rules from most specific to least specific. The assignment engine evaluates active rules in your specified sort order and assigns the referral to the first matching entry, so correct ordering ensures accurate routing.
- To keep your rule set lean, regularly review and archive rules with a match rate of less than 1%.
- Start with 20 to 30 rules and expand as your business grows. To prevent infinite loops or circular routing paths, always test your fallback chains.