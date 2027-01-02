---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efa3bb1e7a37cb9e8f958d102cc073b542ae552bd297c14e80111b93d3896e57
title: ContractLineOutcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contractlineoutcome.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineoutcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4fb7d81a99ab99f325a13da63f0ffb856544c495ae133974b98678beaf1f03f
products:
  - Salesforce Platform
---

# ContractLineOutcome

Represents information on a contract line outcome’s captured data and other related parameters that are used when capturing data.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- - Field Service must be enabled.
- Entitlements must be enabled.

## Fields

### CalculationMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The method used for calculating the contract line outcome’s captured data to determine the outcome value. Select `Average` or `As Captured` to calculate the contract line outcome. `Average` calculates the outcome value based on the average of all data captured to date. `As Captured` calculates the outcome value based on the asset’s current data at the time of the compliance check.
- **Possible values:**
  - **AsCaptured** — AsCaptured
  - **Average** — Average

### CaptureFrequency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The frequency at which data capturing and contract compliance check for the contract line outcome occurs.
- **Possible values:**
  - **Daily** — Daily
  - **Monthly** — Monthly
  - **Weekly** — Weekly

### ComplianceStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates if the criteria were met. Compliant–The outcome is compliant with the contract. Not Compliant–The outcome isn’t compliant with the contract. Not Available–The outcome’s compliance information isn’t available yet. Invalid–The outcome isn’t valid because the option selected for the Criteria Field of the recordset filter criteria was deleted. To restart the calculation, create a new contract line outcome.

The default value is `NotAvailable`.
- **Possible values:**
  - **Compliant** — Compliant
  - **Invalid** — Invalid
  - **NotAvailable** — NotAvailable (default)
  - **NotCompliant** — NotCompliant
- **Default value:** NotAvailable

### ContractLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The contract line item associated with the contract line outcome.

This field is a relationship field.
- **Relationship name:** ContractLineItem
- **Relationship type:** relationship
- **Refers to:** [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the contract line outcome.

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The contract line outcome's data capture end date.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the contract line outcome.

### NextDataCaptureDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date of the next data capture and compliance check based on the capture frequency. The date is auto-populated and updated after each capture

### RecordsetFilterCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the recordset filter criteria in which the contract line outcome’s conditions are defined.

This field is a relationship field.
- **Relationship name:** RecordsetFilterCriteria
- **Relationship type:** relationship
- **Refers to:** [RecordsetFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html)

### ServiceContractId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The service contract associated with the contract line item and the contract line outcome.

This field is a relationship field.
- **Relationship name:** ServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The contract line outcome's data capture start date.

## Usage

Use this object to define the data capture frequency and other related parameters that are used when capturing data in order to evaluate a service contract’s compliance.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ContractLineOutcomeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ContractLineOutcomeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ContractLineOutcomeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ContractLineOutcomeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ContractLineOutcomeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

