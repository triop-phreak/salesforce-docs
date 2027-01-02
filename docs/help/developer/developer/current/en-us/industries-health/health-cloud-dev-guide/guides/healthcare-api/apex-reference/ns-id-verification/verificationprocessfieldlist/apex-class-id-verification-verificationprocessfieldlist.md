---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d7ba7b903bdeab83c098336c069037c771744f13e93f3c129c0aa6887c6941f
title: VerificationProcessFieldList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/verificationprocessfieldlist/apex-class-id-verification-verificationprocessfieldlist.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-verificationprocessfieldlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a11cc2523b708f907a881e253a7f1fbcc14c01e373b8ebc05c90bef735bd01bd
products:
  - Health
---

# VerificationProcessFieldList Class

Contains information about the list of fields used for both search and the verification process.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[VerificationProcessFieldList Constructors](#verificationprocessfieldlist-constructors)**

- **[VerificationProcessFieldList Properties](#verificationprocessfieldlist-properties)**

## VerificationProcessFieldList Constructors

The following are constructors for `VerificationProcessFieldList`.

- **[VerificationProcessFieldList(verificationProcessFields)](#verificationprocessfieldlistverificationprocessfields)**


    Creates an instance of the [`VerificationProcessFieldList`](#verificationprocessfieldlist-class) class with the specified parameter values.

- **[VerificationProcessFieldList()](#verificationprocessfieldlist)**


    Creates an instance of the [`VerificationProcessFieldList`](#verificationprocessfieldlist-class) class.

### `VerificationProcessFieldList(verificationProcessFields)`

Creates an instance of the [`VerificationProcessFieldList`](#verificationprocessfieldlist-class) class with the specified parameter values.

#### Signature

`public VerificationProcessFieldList(List<id_verification.VerificationProcessField> verificationProcessFields)`


#### Parameters

- _verificationProcessFields_

  - : Type: List\<[id_verification.VerificationProcessField](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verificationprocessfield/apex-class-id-verification-verificationprocessfield.md#verificationprocessfield-class)>

    Represents the list of fields used for verification.

### `VerificationProcessFieldList()`

Creates an instance of the [`VerificationProcessFieldList`](#verificationprocessfieldlist-class) class.

#### Signature

`public VerificationProcessFieldList()`


## VerificationProcessFieldList Properties

The following are properties for `VerificationProcessFieldList`.

- **[verificationProcessFields](#verificationprocessfields)**


    Represents the list of fields used for verification.

### `verificationProcessFields`

Represents the list of fields used for verification.

#### Signature

`public List<id_verification.VerificationProcessField> verificationProcessFields {get; set;}`


#### Property Value

Type: List\<[id_verification.VerificationProcessField](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/verificationprocessfield/apex-class-id-verification-verificationprocessfield.md#verificationprocessfield-class)>
