---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ede5a4aab7df6239eb676883980166c897cf9e9042b7b7c9d9bfe3e3fa2dccd8
title: ManageApplicationDataService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-publicsectrsltn/manageapplicationdataservice/apex-class-publicsectrsltn-manageapplicationdataservice.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-publicsectrsltn-manageapplicationdataservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7bb2ea0c346de78fa26d8dffcd76a52eeeaa042caca74ac4abc4d0d95ef2876
products:
  - Public Sector
---

# ManageApplicationDataService Class

Reads, creates, and updates a constituent’s integrated benefits application data as a single, nested record tree. This class implements the Callable interface.

## Namespace

[PublicSectrSltn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-publicsectrsltn.md)

## Usage

`ManageApplicationDataService` implements the `Callable` interface, allowing it to be invoked generically—for example, from Flow or OmniStudio—without a compile-time reference.

The class manages the complete application-data record tree for Integrated Eligibility, providing the same functionality exposed by the `POST /connect/integrated-application/application-data` resource.

This class ignores the `action` argument because it supports a single operation. The operation—read, create, or update—is inferred from the inputs provided:

- Read — Provide `hydrationRecordId` without `applicationData`. Returns the existing application-data tree for the specified record, including its actual record IDs.
- Create — Provide `applicationData` without `hydrationRecordId`. Persists a new record tree and returns the created data, including the newly assigned record IDs.
- Update — Provide both `hydrationRecordId` and `applicationData`. Performs a smart update in which only changed records are written, children without IDs are created, and nodes marked with `_delete: true` are removed.



- Input

  - : Provide inputs through `args.get('input')` using these keys:

    - `contextDefinitionApiName`
    - `contextMappingName`
    - `contextMappingId`
    - `hydrationRecordId`
    - `applicationData`

- Output

  - : The `call()` method always returns null. Read the operation result from `output.get('applicationData')`. If the operation fails, `applicationData` is omitted and the error is provided through `output.get('error')`.



- **[ManageApplicationDataService Methods](#manageapplicationdataservice-methods)**

  These methods are for ManageApplicationDataService.

## ManageApplicationDataService Methods

These methods are for ManageApplicationDataService.

The following are methods for `ManageApplicationDataService`.

- **[manageApplicationData(input, output, options)](#manageapplicationdatainput-output-options)**

  Reads, creates, or updates a constituent's integrated benefits application-data record tree, depending on the provided inputs.

### `manageApplicationData(input, output, options)`

Reads, creates, or updates a constituent's integrated benefits application-data record tree, depending on the provided inputs.

#### Signature

`public static void manageApplicationData(Map<String,Object> input, Map<String,Object> output, Map<String,Object> options)`


#### Parameters

- _input_

  - : Type: Map\<String,Object>

    The request inputs. Supported keys: `contextDefinitionApiName`, `contextMappingName`, `contextMappingId`, `hydrationRecordId`, and `applicationData`.

- _output_

  - : Type: Map\<String,Object>

    The map the method populates with the result. On success, the result is in the `applicationData` key. On failure, `applicationData` is omitted and the error is in the error key.

- _options_

  - : Type: Map\<String,Object>

#### Return Value

Type: void
