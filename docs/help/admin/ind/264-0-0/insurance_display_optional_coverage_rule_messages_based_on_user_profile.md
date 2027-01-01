---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e01c3998923fbe33cf8a8eb3dcb866f8973f7bd58ee4cf47d2eed6d041f382fb
title: Display Optional Coverage Rule Messages Based on User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_display_optional_coverage_rule_messages_based_on_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_display_optional_coverage_rule_messages_based_on_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b9b33a29f588e89351c3d589a7b0f4a2abb754d6d95ce342e8f8fd7d8137604
description: Show users optional coverage validation rule messages based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, display a message on the Rental Car optional coverage rule stating that rental car users must be over 21 years old. When a Sales Agent creates a quote, don’t display the message.
products:
  - Insurance
release: "264"
---
# Display Optional Coverage Rule Messages Based on User Profiles

Show users optional coverage validation rule messages based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, display a message on the Rental Car optional coverage rule stating that rental car users must be over 21 years old. When a Sales Agent creates a quote, don’t display the message.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Create an expression for a Validation Rule on an optional coverage with the `USER_PROFILE` parameter. When the rule evaluates to false the message displays. For example, to display a message for the Customer Service Representative profile but not the Sales Agent profile, use this syntax in the expression.

```json
USER_PROFILE = 'Sales Agent'
```

## See Also

- [Profile-Based Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile_based_optional_coverage_rules.htm&release=264.0.0&type=5 "Customize optional coverage rule behaviors for users based on the user profiles.")