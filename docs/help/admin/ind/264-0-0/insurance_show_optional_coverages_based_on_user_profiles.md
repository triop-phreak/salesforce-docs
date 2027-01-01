---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f6edd25947c24563b88526af8a324e3cb9bd39d7d368957d94cabd27c7e716
title: Show Optional Coverages Based on User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_show_optional_coverages_based_on_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_show_optional_coverages_based_on_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 158c5130ef389248d00deb397da4f075d51508023e9ab3ee0f6eb7c4a6e2c8b4
description: Control which users can see optional coverages with profile-based eligibility rules. For example, when a Customer Service Representative creates an auto insurance quote, show the Rental Car coverage as available for selection. But when a Guest user creates a quote, don’t show the Rental Car coverage as an option.
products:
  - Insurance
release: "264"
---
# Show Optional Coverages Based on User Profiles

Control which users can see optional coverages with profile-based eligibility rules. For example, when a Customer Service Representative creates an auto insurance quote, show the Rental Car coverage as available for selection. But when a Guest user creates a quote, don’t show the Rental Car coverage as an option.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Create an expression for an Eligibility optional coverage rule with the ​USER\_PROFILE​ parameter. For example, to show an optional coverage as available for the Customer Service Representative profile, use this syntax in the expression.

```json
USER_PROFILE = 'Customer Service Representative'
```

## See Also

- [Profile-Based Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile_based_optional_coverage_rules.htm&release=264.0.0&type=5 "Customize optional coverage rule behaviors for users based on the user profiles.")