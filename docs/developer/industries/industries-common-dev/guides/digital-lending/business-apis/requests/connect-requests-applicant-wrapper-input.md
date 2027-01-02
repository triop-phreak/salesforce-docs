---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8abe5b9c1394729ea69e5af65868f3ec9d9f58feac31b70f3ad6ffd7ab529bdf
title: Applicant Wrapper Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/business-apis/requests/connect-requests-applicant-wrapper-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-applicant-wrapper-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a136e38414998d29bc586136e339760dd3c7af4fa59a6321417809aadb83d3f3
products:
  - Industry Solutions
---

# Applicant Wrapper Input

Input representation of the details of the applicants associated to the application form.

## Properties

| Name                              | Type                                                                                     | Description                                                            | Required or Optional | Available Version |
| --------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------------------- | ----------------- |
| `applicant`                       | [Applicant Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-applicant-input.md)                                   | Applicant associated to the applicant wrapper.                         | Optional             | 61.0              |
| `partyExpense​Wrapper`            | [Party Expense Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-expense-input.md)[]                         | Party expense wrapper associated to the applicant wrapper.             | Optional             | 61.0              |
| `partyFinancial​AssetWrapper`     | [Party Financial Asset Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-financial-asset-input.md)[]         | Party financial asset wrapper associated to the applicant wrapper.     | Optional             | 61.0              |
| `partyFinancial​LiabilityWrapper` | [Party Financial Liability Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-financial-liability-input.md)[] | Party financial liability wrapper associated to the applicant wrapper. | Optional             | 61.0              |
| `partyIncomeWrapper`              | [Party Income Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-income-input.md)[]                           | Party income wrapper associated to the applicant wrapper.              | Optional             | 61.0              |
| `partyProfile`                    | [Party Profile Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-party-profile-input.md)                           | Party profile associated to the applicant wrapper.                     | Optional             | 61.0              |
| `personEmployment​Wrapper`        | [Person Employment Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-person-employment-input.md)[]                 | Person employment wrapper associated to the applicant wrapper.         | Optional             | 61.0              |
