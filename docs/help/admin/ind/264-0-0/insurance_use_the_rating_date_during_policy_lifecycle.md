---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c63921fe840e6b7203f9a15dfe781678ecbf0d8db3876ddf3ae04c84ef31bd
title: Use the Rating Date During Policy Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_use_the_rating_date_during_policy_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_use_the_rating_date_during_policy_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc106109e33e25c4bb9f87c840404d8231137cd0a64ab683e0b22d31a8090212
description: Use the rating dates to determine the pricing procedures to apply during mid-term adjustments, renewals, and out-of-sequence endorsements. Insurance providers can use a date other than the effective date to calculate the insurance policy premium.
products:
  - Insurance
release: "264"
---
# Use the Rating Date During Policy Lifecycle

Use the rating dates to determine the pricing procedures to apply during mid-term adjustments, renewals, and out-of-sequence endorsements. Insurance providers can use a date other than the effective date to calculate the insurance policy premium.

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions.

**How**: The field is now available as an optional parameter in these services:

- [InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5 "Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.")
- [InsPolicyService:createRenewalPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalpolicy.htm&release=264.0.0&type=5 "Use this service to create a renewal policy from an existing policy.")
- [InsPolicyService:createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information.")
- [InsPolicyService:getModifiedPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getmodifiedpolicy.htm&release=264.0.0&type=5 "Use this service when a user makes changes to the insured items or insured parties in an existing policy. The service takes the changes the user makes and returns modified policy data, including the recalculated price.")
- [InsPolicyService:prepareToRenewPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetorenewpolicy.htm&release=264.0.0&type=5 "Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.")
- [InsPolicyService:removeInsuredItem](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&release=264.0.0&type=5 "Use this service to remove an insured item from an existing policy.")