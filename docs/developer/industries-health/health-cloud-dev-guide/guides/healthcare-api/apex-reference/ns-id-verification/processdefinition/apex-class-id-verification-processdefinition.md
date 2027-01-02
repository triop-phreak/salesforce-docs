---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1493705bbc847e19bf9794a33501742cd7037a91b6162e46a0a15ab46bc26a0f
title: ProcessDefinition Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/processdefinition/apex-class-id-verification-processdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-id-verification-processdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fead0d7d1b8471c9c5e9aaf8eb88cd241ca617e196e5fb868bb40d409717646
products:
  - Health
---

# ProcessDefinition Class

Contains the verification process definition, including the list of process details.

## Namespace

[id_verification](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-id-verification.md)

- **[ProcessDefinition Constructors](#processdefinition-constructors)**

- **[ProcessDefinition Properties](#processdefinition-properties)**

## ProcessDefinition Constructors

The following are constructors for `ProcessDefinition`.

- **[ProcessDefinition(layoutType, processDetail)](#processdefinitionlayouttype-processdetail)**


    Creates an instance of the [`ProcessDefinition`](#processdefinition-class) class with the specified parameter values.

- **[ProcessDefinition()](#processdefinition)**


    Creates an instance of the [`ProcessDefinition`](#processdefinition-class) class.

### `ProcessDefinition(layoutType, processDetail)`

Creates an instance of the [`ProcessDefinition`](#processdefinition-class) class with the specified parameter values.

#### Signature

`public ProcessDefinition(String layoutType, List<id_verification.ProcessDetail> processDetail)`


#### Parameters

- _layoutType_

  - : Type: String

    Specifies the display layout of the search component is tab or stacked.

- _processDetail_

  - : Type: List\<[id_verification.ProcessDetail](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/processdetail/apex-class-id-verification-processdetail.md#processdetail-class)>

    Required. Represents the details of verification processes.

### `ProcessDefinition()`

Creates an instance of the [`ProcessDefinition`](#processdefinition-class) class.

#### Signature

`public ProcessDefinition()`


## ProcessDefinition Properties

The following are properties for `ProcessDefinition`.

- **[layoutType](#layouttype)**


    Specifies the display layout of the search component is tab or stacked.

- **[processDetail](#processdetail)**


    Represents the details of verification processes.

### `layoutType`

Specifies the display layout of the search component is tab or stacked.

#### Signature

`public String layoutType {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `processDetail`

Represents the details of verification processes.

#### Signature

`public List<id_verification.ProcessDetail> processDetail {get; set;}`


#### Property Value

Type: List\<[id_verification.ProcessDetail](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/processdetail/apex-class-id-verification-processdetail.md#processdetail-class)>
