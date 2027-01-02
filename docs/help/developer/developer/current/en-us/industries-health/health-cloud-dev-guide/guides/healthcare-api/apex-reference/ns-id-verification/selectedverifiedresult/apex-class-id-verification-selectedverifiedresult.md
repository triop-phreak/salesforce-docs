---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a8b267f4a41eea7bb190c8bbe89e07a9c3799e3ffff9d4fffc72c45fbd286f
title: SelectedVerifiedResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/selectedverifiedresult/apex-class-id-verification-selectedverifiedresult.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-selectedverifiedresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24f0d85a307f35d5426403428d00a9f6fcb833d9dbb9e7d9684cb3572c118a3e
products:
  - Health
---

# SelectedVerifiedResult Class

Contains information about the verified object that is used for the secondary search.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[SelectedVerifiedResult Properties](#selectedverifiedresult-properties)**

## SelectedVerifiedResult Properties

The following are properties for `SelectedVerifiedResult`.

- **[verifiedDetails](#verifieddetails)**


    A list of details about the verified object that is used for secondary search.

### `verifiedDetails`

A list of details about the verified object that is used for secondary search.

#### Signature

`public List<id_verification.VerifiedDetails> verifiedDetails {get; set;}`


#### Property Value

Type: List\<[id_verification.VerifiedDetails](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifieddetails/apex-class-id-verification-verifieddetails.md#verifieddetails-class)>
