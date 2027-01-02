---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34493f306689c5d040c5d46a7556a72f9bab2df770e0367124b7a25e11082b94
title: Processing Options Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/requests/connect-requests-processing-options-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-processing-options-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30e3447c69d3caaffd9144c3e050f84211b70f5bbbe7bf49c5227cb8ad8baf3f
products:
  - Nonprofit
---

# Processing Options Details Input

Input representation of the donor processing options and gift validation disablement.

## JSON Example



```nolang
{
  "processingOptions": {
    "donorOptions": {
      "defaultUpdateLogic": "update_all"
    },
    "disableGiftTransactionValidations": true,
    "disableGiftCommitmentValidations": true,
    "disableGiftCommitmentScheduleValidations": true
  }
}

```

## Properties

| Name                                       | Type                                                                    | Description                                                                                                                  | Required or Optional | Available Version |
| ------------------------------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `disableGiftCommitmentScheduleValidations` | Boolean                                                                 | Indicates whether a subset of Gift Commitment Schedule validation rules is disabled for the request. The default is `false`. | Optional             | 60.0              |
| `disableGiftCommitmentValidations`         | Boolean                                                                 | Indicates whether a subset of Gift Commitment validation rules is disabled for the request. The default is `false`.          | Optional             | 60.0              |
| `disableGiftTransactionValidations`        | Boolean                                                                 | Indicates whether a subset of Gift Transaction validation rules is disabled for the request. The default is `false`.         | Optional             | 60.0              |
| `donorOptions`                             | [Donor Options Details Input](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-requests-donor-options-detail.md) | Donor processing options to create gift commitments.                                                                         | Optional             | 60.0              |
