---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 657a725a5e409f8a1c1e42a0d2cdeb0b2877c77c3779a99f4b966db73d8cf204
title: Customize Optional Coverage Rule Selections Based on User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_optional_coverage_rule_selections_with_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_optional_coverage_rule_selections_with_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 846261e5a5af25a2e8f3131f3ecadf413a1b9e83251f7d56859f171f52c416af
description: Automatically select Required Coverage or Default Selected optional coverage rules for users based on their user profile. For example, when a Customer Service Representative creates a car insurance quote, have the Rental Car coverage selected automatically. When a Sales Agent creates a quote, list Rental Car coverage as available for selection but not selected automatically.
products:
  - Insurance
release: "264"
---
# Customize Optional Coverage Rule Selections Based on User Profiles

Automatically select Required Coverage or Default Selected optional coverage rules for users based on their user profile. For example, when a Customer Service Representative creates a car insurance quote, have the Rental Car coverage selected automatically. When a Sales Agent creates a quote, list Rental Car coverage as available for selection but not selected automatically.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Create an expression for a Required Coverage or Default Selected optional coverage rule with the `USER_PROFILE` parameter. For example, to automatically select an optional coverage as Required for the Customer Service Representative profile, use this syntax in the expression.

```json
USER_PROFILE = 'Customer Service Representative'
```

## See Also

- [Profile-Based Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile_based_optional_coverage_rules.htm&release=264.0.0&type=5 "Customize optional coverage rule behaviors for users based on the user profiles.")