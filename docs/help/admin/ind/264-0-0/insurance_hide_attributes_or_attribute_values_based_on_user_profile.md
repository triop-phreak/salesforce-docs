---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d33ff10c28797a7ee489185c2fc48da047c2c58f905e008adb5140022cd97f24
title: Hide Attributes or Attribute Values Based on User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_hide_attributes_or_attribute_values_based_on_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_hide_attributes_or_attribute_values_based_on_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11279e0c6cd8a832f3dc9cb8b866fb600fb1b6265663e7bd06b200e8b07a43fe
description: Hide product attributes or attribute values from users based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, hide the Rental Car Limit attribute by using attribute rules. However, when a Sales Agent creates a quote, show the Rental Car Limit attribute.
products:
  - Insurance
release: "264"
---
# Hide Attributes or Attribute Values Based on User Profiles

Hide product attributes or attribute values from users based on their user profile. For example, when a Customer Service Representative creates an auto insurance quote, hide the Rental Car Limit attribute by using attribute rules. However, when a Sales Agent creates a quote, show the Rental Car Limit attribute.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Create a `Hide` or `Attribute Value Hide` attribute rule with the `USER_PROFILE` parameter in the expression. For example, to hide an attribute value for the Customer Service Representative profile, use this syntax in the expression.

```json
%USER_PROFILE% = 'Customer Service Representative'
```

## See Also

- [Profile-Based Insurance Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile-based_insurance_rules.htm&release=264.0.0&type=5 "Customize your insurance product model internally and across customer channels by using rules tailored to different user profiles.")