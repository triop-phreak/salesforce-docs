---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecb14d79bb745d38e374be9db252754041085d1fad86b1ce654c01d4cc541ac8
title: VerifiedResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/verifiedresult/apex-class-id-verification-verifiedresult.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-verifiedresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4508cd75b83f49d6ff3caf8b5245a367f4e5ccac6f1fa18ec74ef8ba34096746
products:
  - Health
---

# VerifiedResult Class

Contains information about the verification result that includes the required verifiers and optional verifiers and the verification status.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[VerifiedResult Constructors](#verifiedresult-constructors)**

- **[VerifiedResult Properties](#verifiedresult-properties)**

## VerifiedResult Constructors

The following are constructors for `VerifiedResult`.

- **[VerifiedResult(requiredVerifiers, optionalVerifiers)](#verifiedresultrequiredverifiers-optionalverifiers)**


    Creates an instance of the [`VerifiedResult`](#verifiedresult-class) class with the specified parameter values.

- **[VerifiedResult()](#verifiedresult)**


    Creates an instance of the [`VerifiedResult`](#verifiedresult-class) class.

### `VerifiedResult(requiredVerifiers, optionalVerifiers)`

Creates an instance of the [`VerifiedResult`](#verifiedresult-class) class with the specified parameter values.

#### Signature

`public VerifiedResult(List<id_verification.Verifier> requiredVerifiers, List<id_verification.Verifier> optionalVerifiers)`


#### Parameters

- _requiredVerifiers_

  - : Type: List\<[id_verification.Verifier](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifier/apex-class-id-verification-verifier.md#verifier-class)>

    Required. Represents the list of required input representations for verifier fields.

- _optionalVerifiers_

  - : Type: List\<[id_verification.Verifier](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifier/apex-class-id-verification-verifier.md#verifier-class)>

    Represents the list of optional input representations for verifier fields.

### `VerifiedResult()`

Creates an instance of the [`VerifiedResult`](#verifiedresult-class) class.

#### Signature

`public VerifiedResult()`


## VerifiedResult Properties

The following are properties for `VerifiedResult`.

- **[optionalVerifiers](#optionalverifiers)**


    Represents the list of optional input representations for verifier fields.

- **[requiredVerifiers](#requiredverifiers)**


    Represents the list of required input representations for verifier fields.

### `optionalVerifiers`

Represents the list of optional input representations for verifier fields.

#### Signature

`public List<id_verification.Verifier> optionalVerifiers {get; set;}`


#### Property Value

Type: List\<[id_verification.Verifier](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifier/apex-class-id-verification-verifier.md#verifier-class)>

### `requiredVerifiers`

Represents the list of required input representations for verifier fields.

#### Signature

`public List<id_verification.Verifier> requiredVerifiers {get; set;}`


#### Property Value

Type: List\<[id_verification.Verifier](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verifier/apex-class-id-verification-verifier.md#verifier-class)>
