---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82744a67d82b04cd3a44ab6c9f445897a37ea0d4dbb1764b58c55eb63299de2b
title: VerifiedDetails Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/verifieddetails/apex-class-id-verification-verifieddetails.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-verifieddetails.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93b134dcf9d9a8f3e930fb79cc5fbb9af18affb977cbc18e6154b354a5290f37
products:
  - Health
---

# VerifiedDetails Class

Contains details about the verified object that is used for secondary search, including the process that’s used to verify the search object.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[VerifiedDetails Properties](#verifieddetails-properties)**

## VerifiedDetails Properties

The following are properties for `VerifiedDetails`.

- **[displayRecordId](#displayrecordid)**


    ID of the record that's shown to the user after identity verification is successful.

- **[displayRecordName](#displayrecordname)**


    Name of the record that's shown to the user after identity verification is successful.

- **[label](#label)**


    Specifies the label of the verified search object.

- **[processDetailName](#processdetailname)**


    Specifies the name of the process that’s used to verify the search object.

- **[searchObjectName](#searchobjectname)**


    Specifies the name of the object that is searched.

- **[verifiedId](#verifiedid)**


    Specifies the ID of the verified search object.

### `displayRecordId`

ID of the record that's shown to the user after identity verification is successful.

#### Signature

`public String displayRecordId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `displayRecordName`

Name of the record that's shown to the user after identity verification is successful.

#### Signature

`public String displayRecordName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `label`

Specifies the label of the verified search object.

#### Signature

`public String label {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `processDetailName`

Specifies the name of the process that’s used to verify the search object.

#### Signature

`public String processDetailName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `searchObjectName`

Specifies the name of the object that is searched.

#### Signature

`public String searchObjectName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `verifiedId`

Specifies the ID of the verified search object.

#### Signature

`public String verifiedId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
