---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e8bcd71869a2f2d045cb22ea9c2b1a74dc439706d8945e0a2982ddd2094ccd5
title: Verifier Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/verifier/apex-class-id-verification-verifier.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-verifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a1afdeed7771997323af853ac1576dfc6b46a3d353eb7eb200cc372a32439d2
products:
  - Health
---

# Verifier Class

Contains a list of input representations for verifier fields, including the optional and required fields.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[Verifier Constructors](#verifier-constructors)**

- **[Verifier Properties](#verifier-properties)**

## Verifier Constructors

The following are constructors for `Verifier`.

- **[Verifier(developerName, verificationState)](#verifierdevelopername-verificationstate)**


    Creates an instance of the [`Verifier`](#verifier-class) class with the specified parameter values.

- **[Verifier()](#verifier)**


    Creates an instance of the [`Verifier`](#verifier-class) class.

### `Verifier(developerName, verificationState)`

Creates an instance of the [`Verifier`](#verifier-class) class with the specified parameter values.

#### Signature

`public Verifier(String developerName, String verificationState)`


#### Parameters

- _developerName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Specifies the developer name of the field.

- _verificationState_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    Indicates the verification state on the field.

### `Verifier()`

Creates an instance of the [`Verifier`](#verifier-class) class.

#### Signature

`public Verifier()`


## Verifier Properties

The following are properties for `Verifier`.

- **[developerName](#developername)**


    Specifies the developer name of the field.

- **[verificationState](#verificationstate)**


    Indicates the verification state on the field.

### `developerName`

Specifies the developer name of the field.

#### Signature

`public String developerName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `verificationState`

Indicates the verification state on the field.

#### Signature

`public String verificationState {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
