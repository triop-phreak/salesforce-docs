---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56c2ee448c7b97d84e69765a63ad16d323a6bf77b179fa24952a09fbe946f578
title: AccountingModelConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountingmodelconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountingmodelconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4390da60637d31f32630c1d4c317792db9d14717f02916b7ea0b4b8ab71fab4b
products:
  - Salesforce Platform
---

# AccountingModelConfig

Represents the mapping of the financial data model to a logical data model and configuration for the generation of Transaction Journal records.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountingModelConfig components have the suffix `.accountingModelConfig` and are stored in the `accountingModelConfigs` folder.

## Version

Introduced in API version 57.0.

## Fields

### accountingType

- **Type:** AccountingType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Determines whether the accounting set generates revenue or expense type transaction journal records.
- **Possible values:**
  - **Expense**
  - **Revenue**

### defaultAccrualAccountCode

- **Type:** string
- **Required:** No
- **Description:** The code for your accounting system's default accrual account.

### defaultWriteOffAccountCode

- **Type:** string
- **Required:** No
- **Description:** Represents the name of your account for written off payments.

### earliestCreatedDate

- **Type:** dateTime
- **Required:** Yes
- **Description:** Required.

The date used to filter source records for processing. The Accounting Subledger only considers records created on or after this date.

### expectedCashFlowGrouping

- **Type:** ExpectedCashFlowGrouping (enumeration of type string)
- **Required:** No
- **Description:** Determines whether Accounting Subledger groups transaction journal records by fund account or by a combination of fund account and due date.
- **Possible values:**
  - **GroupByFundAccount**
  - **GroupByFundAndDueDate**

**note:** Changing this setting doesn't impact existing records; it only affects records created or reversed afterward.

### financeBook

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### internalMappingDetails

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Represents the structure of your financial data in JSON format.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether only records that are true are processed when the Subledger Job runs.

### isGroupedByFundAccount

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### isUsed

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether the Accounting Model has been used or activated at least once (`true`) or not (`false`).

**note:** If the value is set to `true` , you can’t select another object for the object model or change the number of objects associated with that Accounting Model.

### jobFilterCriteria

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A user-friendly name for AccountingModelConfig, which is defined when the AccountingModelConfig is created.

### paidCashFlowGrouping

- **Type:** PaidCashFlowGrouping (enumeration of type string)
- **Required:** No
- **Description:** Determines the level of detail for generated transaction journal records.
- **Possible values:**
  - **GroupByFundAccount** — Accounting Subledger splits all transaction journal records into fund accounts. Secondary records are created for payment type records but not for transaction type records.
  - **GroupBySummary** — Accounting Subledger only splits credits for revenue and debits for expenses by fund accounts.

### recordTypeFilter

- **Type:** string
- **Required:** No
- **Description:** Specify the record type IDs from the primary object to be processed. This field is case-sensitive.

**note:** If no record type is specified in the filter, all records are processed.

### runOrder

- **Type:** int
- **Required:** No
- **Description:** Determines the load order sequence of the multiple Accounting Model. The lower number runs first. For example, load order 1 runs before load order 2.

## Declarative Metadata Sample Definition

The following is an example of an AccountingModelConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountingModelConfig
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<fullName>ModelConfigOne</fullName>
	<masterLabel>ModelConfigOne</masterLabel>
	<defaultAccrualAccountCode>abc</defaultAccrualAccountCode>
	<defaultWriteOffAccountCode>abc</defaultWriteOffAccountCode>
	<isUsed>false</isUsed>
	<isActive>false</isActive>
	<runOrder>123</runOrder>
	<recordTypeFilter>abcabc</recordTypeFilter>
	<earliestCreatedDate>2021-12-01T00:00:00.000Z</earliestCreatedDate>
	<internalMappingDetails>abcabc</internalMappingDetails>
	<accountingType>Revenue</accountingType>
	<expectedCashFlowGrouping>GroupByFundAccount</expectedCashFlowGrouping>
	<paidCashFlowGrouping>GroupBySummary</paidCashFlowGrouping>
</AccountingModelConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/​metadata">
	<types>
		<members>ModelConfigOne</members>
		<name>AccountingModelConfig</name>
	</types>
	<version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

