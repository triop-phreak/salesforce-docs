---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a414167826bff0e48534ddac7648a5a99f44d909e5a6330d5a40a3f8a3298c2
title: Insurance Policy Administration Error Codes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy-admin-error-codes.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/insurance-policy-admin-error-codes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dcf724869db40ab28cb67f465b0e2b3cf47caa072dd133180dc22c575366e40
products:
  - Insurance
---

# Insurance Policy Administration Error Codes

Contains the error codes and error code messages that are applicable to the Insurance Policy Administration APIs.

|Error Code|HTTP Response Code|Message|
|----------|------------------|-------|
|`SF-0003-0001`|400|The cancellation effective date can’t be on or after {cancellationEffectiveDate}.|
|`SF-0003-0002`|400|Specify a cancellation effective date that is after {originalEffectiveFromDate} and before {originalEffectiveToDate}.|
|`SF-0003-0003`|400|The policy ID {insurancePolicyId} does not exist. Specify a valid policy ID and try again.|
|`SF-0003-0004`|400|We couldn’t find the `accountId` in the context. Specify an `accountId`.|
|`SF-0003-0005`|400|Specify an endorsement date that's between {effectiveFromDate} and {effectiveToDate}.|
|`SF-0003-0006`|400|The field set IDs {invalidIds} aren’t associated with the entities {entitiesList}. Specify valid field set IDs and try again.|
|`SF-0003-0007`|400|Specify only one field set ID for {entitiesList} and try again.|

