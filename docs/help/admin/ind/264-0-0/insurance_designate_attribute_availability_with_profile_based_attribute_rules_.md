---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb5fe9deb9a96789fa60474e99a121fc280a47bdf0b27c3e243175109293659f
title: Customize Attribute Values Based On User Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_designate_attribute_availability_with_profile_based_attribute_rules_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_designate_attribute_availability_with_profile_based_attribute_rules_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22afdae708365c2375d8ecc1fa633b79508a91abd407d03a861e74720b57eaed
description: Show users unique product attribute values based on their user profile. For example, when a Customer Service Representative creates a travel insurance quote, set the luggage loss coverage limit to $250 by using attribute rules. When a Captive Agent creates a quote, set the same coverage limit to $500.
products:
  - Insurance
release: "264"
---
# Customize Attribute Values Based On User Profiles

Show users unique product attribute values based on their user profile. For example, when a Customer Service Representative creates a travel insurance quote, set the luggage loss coverage limit to $250 by using attribute rules. When a Captive Agent creates a quote, set the same coverage limit to $500.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**How:** Create a `Set Value` or `Set Default Value` attribute rule with the `USER_PROFILE` parameter in the expression.

```json
USER_PROFILE = 'Customer Service Representative'
```

## See Also

[Profile-Based Insurance Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile-based_insurance_rules.htm&release=264.0.0&type=5 "Customize your insurance product model internally and across customer channels by using rules tailored to different user profiles.")