---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53dcd85174251004db6b7949b53c434a13ad7cc2e0c6c2324e81a0f0d0ceb4bb
title: Profile-Based Optional Coverage Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_profile_based_optional_coverage_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_profile_based_optional_coverage_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6bdae0b2c0237c64fde1a78ebfe4f71d05b31a8394ddba6ca076a6892a67a41
description: Customize optional coverage rule behaviors for users based on the user profiles.
products:
  - Insurance
release: "264"
---
# Profile-Based Optional Coverage Rules

Customize optional coverage rule behaviors for users based on the user profiles.

Profile-based optional coverage rule expressions aren't type-ahead expressions like other existing rules. To use profile-based optional coverage rules you must manually enter the USER\_PROFILE parameter into the expression.

## Required Coverage Rules

You can use profile-based optional coverage rules to make coverages required for certain types of users. Let's say you want Collision coverage to be required when a quote is created by a Customer Service Representative.

- When a Required coverage rule expression `USER_PROFILE = 'Customer Service Representative'` evaluates to `true`, the Collision coverage is required and the user can't manually deselect it.
- When a Required coverage rule expression `USER_PROFILE = 'Customer Service Representative'` evaluates to `false`, the Collision coverage is optional, and the user can manually deselect it.

![Illustrates Required optional coverage rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/profile_based_required_rule.png)

## Default Selected Rules

Automatically select coverages by default for certain users based of their user profiles. Let's say you want to have Rental Car coverage selected by default for Customer Service Representatives.

- When a Default Selected coverage rule expression `USER_PROFILE = 'Customer Service Representative'` evaluates to `true`, the Rental Car coverage is selected by default, but the user can deselect it.
- When a Default Selected coverage rule expression `USER_PROFILE = 'Customer Service Representative'` evaluates to `false`, the Rental Car coverage is not selected by default. The user can manually select or deselect the coverage.

![Illustrates Default Selected optional coverage rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/profile_based_default_selected_rule.png)

## Validation Rules

Display messages about coverages based on the user's profile. Let's say you want to show everyone who's not a Sales Agent a message about Rental Car coverage to let them know that rental car drivers must be at least 21 years old. Sales Agents don't need to see this message.

- When a coverage Validation rule expression `USER_PROFILE = 'Sales Agent'` evaluates to `true`, no message displays. The coverage behaves as it would normally.
- When a coverage Validation expression `USER_PROFILE = 'Sales Agent'` evaluates to `false`, the message displays just below the coverage name on the quote UI.

![Illustrates Validation optional coverage rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/profile_based_validation_rule.png)

## Eligibility Rules

Control which users see optional coverages with profile-based eligibility rules. Let's say you want Customer Service Representatives to see Rental Car coverage as available for selection. Guest users can’t add this coverage, and don’t see it’s an option.

- When an Eligibility optional coverage rule expression `USER_PROFILE = 'Customer Service Representative'` evaluates to true, the coverage is visible to the user and is available for selection.
- When an Eligibility optional coverage rule expression `USER_PROFILE = 'Customer Service Representative'` evaluates to false, the coverage isn’t visible to the user.

![Illustrates Eligibility optional coverage rules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/profile_based_eligibility_rule.png)

## Coverage Rules and Locale-Specific Languages

When you update the org language, the Name field for certain standard user profiles is translated to that language. Be sure to use the translated version of the Profile Name in coverage rules for these profiles:

- Contract Manager
- Partner User
- Marketing User
- Standard User
- Solution Manager
- Standard Platform User
- System Administrator
- Customer Portal Manager

For example, if the org language is Spanish and the rule includes System Administrator:

```json
%USER_PROFILE% = 'Administrador del sistema'
```