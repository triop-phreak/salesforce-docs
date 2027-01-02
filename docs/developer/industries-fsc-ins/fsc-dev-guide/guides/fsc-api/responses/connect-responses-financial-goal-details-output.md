---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8070390095e0a1bea91dc523b2705032eac79d74444fcf677a54f7c62ea96067
title: Financial Goal Details Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-financial-goal-details-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-financial-goal-details-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c0806a51f8309fe09f5658c016e7379baa9320e90739c250ae88180baf948d8
products:
  - Financial Services
---

# Financial Goal Details Output

Queried financial goal details.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`financial​GoalDetails`|Map\<String, Object>|Fields requested in the `financial​GoalFields` input property and their values.|Small, 59.0|59.0|
|`financial​GoalFundings`|[Financial Goal Funding Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-financial-goal-funding-output.md)[]|Fields requested in the `financialGoal​FundingFields` input property and their values.|Small, 60.0|60.0|
|`financial​GoalParties`|[Financial Goal Party Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-financial-goal-party-output.md)[]|Fields requested in the `financialGoal​PartyFields` input property and their values.|Small, 59.0|59.0|

