---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f4f0012c458ce24adab82be2617efc2a62d8e1382b21a2b3312e4c187a3ed4b
title: Display Attribute Messages Based on User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_display_attribute_messages_based_on_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_display_attribute_messages_based_on_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab96c076c464f382043a6ce423787ddd3c647639fb89e02f5f882bc4291771a1
description: Show users product attribute messages based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, display a message alerting them that the Good Student attribute is subject to GPA verification. When a Sales Agent creates a quote, don’t display the message.
products:
  - Insurance
release: "264"
---
# Display Attribute Messages Based on User Profiles

Show users product attribute messages based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, display a message alerting them that the Good Student attribute is subject to GPA verification. When a Sales Agent creates a quote, don’t display the message.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Create a `Message` attribute rule with the `USER_PROFILE` parameter in the expression. For example, to display an attribute message for the Customer Service Representative profile, use this syntax in the expression.

```json
%USER_PROFILE% = 'Customer Service Representative'
```

## See Also

- [Profile-Based Insurance Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile-based_insurance_rules.htm&release=264.0.0&type=5 "Customize your insurance product model internally and across customer channels by using rules tailored to different user profiles.")