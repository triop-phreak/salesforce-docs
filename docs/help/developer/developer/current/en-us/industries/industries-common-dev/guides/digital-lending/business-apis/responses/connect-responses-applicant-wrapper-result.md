---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99375475ff1f06dd5aa640f14c3a1822ab56d4d83ef8dd02a44f7ef6a4f450f4
title: Applicant Wrapper Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/responses/connect-responses-applicant-wrapper-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-applicant-wrapper-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f97b6e2fb2ab09d8eabf511e2fa0811699d4a8fc3dd69743ee45290bee198e5
products:
  - Industry Solutions
---

# Applicant Wrapper Result

Output representation of the applicant wrapper result.

| Property Name              | Type                                                                                        | Description                                                            | Filter Group and Version | Available Version |
| -------------------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------ | ----------------- |
| `applicant`                | [Applicant Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-applicant-result.md)                                   | Applicant associated to the applicant wrapper.                         | Small, 61.0              | 61.0              |
| `partyCredit​Profile`      | [Party Credit Profile Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-credit-profile-result.md)[]           | Party credit profile associated to the applicant wrapper.              | Small, 61.0              | 61.0              |
| `party​Expense`            | [Party Expense Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-expense-result.md)[]                         | Party expense associated to the applicant wrapper.                     | Small, 61.0              | 61.0              |
| `party​FinancialAsset`     | [Party Financial Asset Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-financial-asset-result.md)[]         | The party financial asset wrapper associated to the applicant wrapper. | Small, 61.0              | 61.0              |
| `partyFinancial​Liability` | [Party Financial Liability Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-financial-liability-result.md)[] | Party financial liability wrapper associated to the applicant wrapper. | Small, 61.0              | 61.0              |
| `partyIncome`              | [Party Income Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-income-result.md)[]                           | Party income wrapper associated to the applicant wrapper.              | Small, 61.0              | 61.0              |
| `partyProfile`             | [Party Profile Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-party-profile-result.md)                           | Party profile associated to the applicant wrapper.                     | Small, 61.0              | 61.0              |
| `person​Employment`        | [Person Employment Result](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-person-employment-result.md)[]                 | Person employment wrapper associated to the applicant wrapper.         | Small, 61.0              | 61.0              |
