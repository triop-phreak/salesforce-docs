---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b33d704e58f8326dad3ebc3705b5caa42a26cd7fce01fe0ab446ded9a8f60ca
title: BatchProcessJobDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-batchprocessjobdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-batchprocessjobdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b32c3f8578c64be075ae64cd16c7fd5803bcfb6940a451d1fb7c8bbf7aad0f2
products:
  - Salesforce Platform
---

# BatchProcessJobDefinition

Represents the details of a Batch Management job definition.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BatchProcessJobDefinition components have the suffix `.batchProcessJobDefinition` and are stored in the `batchProcessJobDefinitions` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

To know the products and user permissions needed to access this type, See [Supported Editions and Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### batchSize

- **Type:** int
- **Required:** Yes
- **Description:** Required. Number of records that each Batch Management job can process. Flow type Batch Management jobs can process up to 2000 records and Loyalty Program Process type Batch Management jobs can process up to 250 records.

### dataSource

- **Type:** [BatchDataSource](#batchdatasource-type)
- **Required:** Yes
- **Description:** Required. Source of information whose records must be processed by the Batch Management job.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the Batch Management job, up to 255 characters.

### executionProcessApiName

- **Type:** string
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** API name of process that must be executed by the Batch Management job. - If the batch job’s type is Flow, enter the API name of an active flow that the batch job must execute.
- If the batch job’s type is Loyalty Program Process, enter:
  - Transaction_Journals if you want the batch job to process Transaction Journal records by applying the applicable active loyalty program process of the type TransactionJournal.
- API name of an active loyalty process of the type TierProcessing if you want the batch job to run the loyalty program process to assess the tier of eligible members. The API name consists of the name of the process, the process type, and the name of the loyalty program separated by two consecutive underscores. For example, the process API name is `Update Member Tier__TierProcessing__Inner Circle` if the process name is Update Member Tier, the process type is TierProcessing, and the loyalty program name is Inner Circle.

You can use database-based APEX classes that let you use flex queues in the Batch Management job, allowing to place more than 5 jobs in a queue. This functionality is applicable to all Industry Clouds that use managed packages. See [Apex Flex Queue](https://help.salesforce.com/s/articleView?id=platform.code_apex_flex_queue.htm&type=5).

### flowApiName

- **Type:** string
- **Required:** No
- **Description:** API name of an active flow process that must be executed by the Batch Management job.

You can either specify the flow API name in the `executionProcessApiName` field or in the `flowApiName` field.

### flowInputVariable

- **Type:** string
- **Required:** No
- **Description:** Input variable of associated flow that is used by the batch job to uniquely identify records.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the Batch Management job, up to 80 characters.

### processGroup

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the group for which the Batch Management job processes records.

### retryCount

- **Type:** int
- **Required:** Yes
- **Description:** Required. Number of times this Batch Management job must be rerun in case it fails. The maximum retry count is 3. Valid values are 1–3.

### retryInterval

- **Type:** int
- **Required:** Yes
- **Description:** Required. Number of milliseconds after which the Batch Management job must be rerun in case it fails. Valid values are 1,000–10,000.

### status

- **Type:** string
- **Required:** No
- **Description:** Indicates the status of the Batch Management job. Valid values are `Active` and `Inactive`.

### type

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** The type of process that the Batch Management job must execute.
- **Possible values:**
  - **BulkUpdate**
  - **Calc** — Data Processing Engine
  - **ConsumptionOveragesCalculation**
  - **DecisionTableRefresh**
  - **DeepCloneSalesAgreement**
  - **FlattenAccountIOUHierarchyBatchJob**
  - **Flow**
  - **EnergyUseRecordCreationBatchJob**
  - **EntitlementCreationBatchJob**
  - **HighScaleBreProcess**
  - **IndustriesLSCommercial**
  - **InvoiceDTPRunBatchJob**
  - **InvoiceRecoveryRunBatchJob**
  - **InvoiceRunBatchJob**
  - **LifeSciProviderActivityGoalSharingBatchJob**
  - **LoyaltyProgramProcess**
  - **NetUnitRateCalculation**
  - **NextGenCommitmentBatchProcessingJob**
  - **ManagerProvisioning**
  - **PbbToOptyConversion**
  - **ProductCatalogCacheRefresh**
  - **PromotionChannelPropagationBatchJob**
  - **RatableSummaryCreation**
  - **ServiceProcess**
  - **StoreAssortmentPropagationBatchJob**
  - **SummaryCreation**
  - **WorkDotComToHRManagerProvisioning**

## BatchDataSource Type

Represents the source of information whose records must be processed by the Batch Management job.

### Fields

#### condition

- **Type:** string
- **Required:** Yes
- **Description:** Required. Criteria defined to filter the records.

#### criteria

- **Type:** string
- **Required:** No
- **Description:** Type of filter criteria that’s used to filter records for processing.

#### dataSourceType

- **Type:** DataSourceType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Type of data source that's used to create the batch job definition. Valid values are:

- SingleSobject
- MultiSobject
- File—Available in API version 67.0 and later.

#### filters

- **Type:** [BatchDataSrcFilterCriteria[]](#batchdatasrcfiltercriteria-type)
- **Required:** No
- **Description:** Filter criterion that decides which records must be processed by the Batch Management job.

#### orderFields

- **Type:** [BatchDataSourceOrderField[]](#batchdatasourceorderfield-type)
- **Required:** No
- **Description:** Fields that are used to order the records before the records are added to a batch in a job.

#### relatedSobjects

- **Type:** string
- **Required:** No

#### sourceObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of an object whose records must be processed by the batch job.

If the batch job type is Loyalty Program Process, the source object must be:

- TransactionJournal if the batch job is used to process transaction journals by applying the applicable loyalty program process.
- An object that stores the details of loyalty program members whose tier must be assessed by the loyalty program process specified in the executionProcessApiName field.

#### sourceObjectField

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** API name of the source object field that uniquely identifies records for which the batch job is executed. This field is only applicable when the batch job’s type is Loyalty Program Process and a TierProcess type active loyalty program process is specified in the `executionProcessApiName` field. Specify the API name of a field that is a lookup to the LoyaltyProgramMember object and uniquely identifies the members whose tier must be assessed.

## BatchDataSourceOrderField Type

Represents the fields that are used to group data.

### Fields

#### domainObjectName

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 64.0
- **Description:** Required. Name of the object the field is associated with.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 64.0
- **Description:** Required. Name of the field that must be used to filter records.

#### fieldPath

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 64.0
- **Description:** Required. Stores the path to a field in the object.

## BatchDataSrcFilterCriteria Type

Represents the filter conditions that decide which records must be processed by the Batch Management job.

### Fields

#### domainObjectName

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Name of the object the field is associated with.

#### dynamicValue

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the filter criteria is dynamic.

#### dynamicValueType

- **Type:** string
- **Required:** No
- **Description:** Data type of the input variable used as a filter.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field that must be used to filter records.

#### fieldPath

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Stores the path to a field in the object.

#### fieldValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. Value of the field that must be filtered. Specify the field if `dynamicValue` is set to `false`.

#### operator

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Operator that is specified in the filter criteria.
- **Possible values:**
  - **equals**
  - **excludes**
  - **greaterThan**
  - **greaterThanOrEqualTo**
  - **in**
  - **includes**
  - **lessThan**
  - **LessThanOrEqualTo**
  - **GreaterOrEqual**
  - **like**
  - **notEquals**
  - **notIn**

#### sequenceNo

- **Type:** int
- **Required:** Yes
- **Description:** Required. Sequence number used to refer the criteria in a filter.

## Declarative Metadata Sample Definition

The following is an example of a BatchProcessJobDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BatchProcessJobDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
   <batchSize>10</batchSize>
   <dataSource>
      <condition>1</condition>
      <criteria>all</criteria>
      <filters>
         <dynamicValue>false</dynamicValue>
         <dynamicValueType>string</dynamicValueType>
         <fieldName>Name</fieldName>
         <fieldValue>abcd</fieldValue>
         <operator>equals</operator>
         <sequenceNo>1</sequenceNo>
      </filters>
      <sourceObject>Account</sourceObject>
   </dataSource>
   <flowApiName>Flow1</flowApiName>
   <flowInputVariable>recordId</flowInputVariable>
   <masterLabel>BatchJob1</masterLabel>
   <processGroup>Loyalty</processGroup>
   <retryCount>2</retryCount>
   <retryInterval>1000</retryInterval>
   <status>Inactive</status>
   <description>test</description>
   <type>Flow</type>
   <executionProcessApiName>testFlow</executionProcessApiName>
</BatchProcessJobDefinition>
```

The following is an example of a Flow object used in Metadata API.

```
<?xml version="1.0" encoding="UTF-8"?>
<!--
   ~ Copyright 2020 Salesforce, Inc.
   ~ All Rights Reserved
   ~ Company Confidential
-->
<Flow xmlns="http://soap.sforce.com/2006/04/metadata">
   <apiVersion>51.0</apiVersion>
   <interviewLabel>Flow1 {!$Flow.CurrentDateTime}</interviewLabel>
   <label>Flow1</label>
   <processMetadataValues>
      <name>BuilderType</name>
      <value>
         <stringValue>LightningFlowBuilder</stringValue>
      </value>
   </processMetadataValues>
   <processMetadataValues>
      <name>OriginBuilderType</name>
      <value>
         <stringValue>LightningFlowBuilder</stringValue>
      </value>
   </processMetadataValues>
   <processType>AutoLaunchedFlow</processType>
   <recordLookups>
      <name>getAcc</name>
      <label>getAcc</label>
      <locationX>614</locationX>
      <locationY>465</locationY>
      <assignNullValuesIfNoRecordsFound>false</assignNullValuesIfNoRecordsFound>
      <filterLogic>and</filterLogic>
      <filters>
         <field>Id</field>
         <operator>EqualTo</operator>
         <value>
            <elementReference>recordId</elementReference>
         </value>
      </filters>
      <getFirstRecordOnly>true</getFirstRecordOnly>
      <object>Account</object>
      <storeOutputAutomatically>true</storeOutputAutomatically>
   </recordLookups>
   <start>
      <locationX>73</locationX>
      <locationY>213</locationY>
      <connector>
         <targetReference>getAcc</targetReference>
      </connector>
   </start>
   <status>Draft</status>
   <variables>
      <name>recordId</name>
      <dataType>String</dataType>
      <isCollection>false</isCollection>
      <isInput>true</isInput>
      <isOutput>false</isOutput>
   </variables>
</Flow>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>BatchProcessJobDefinition</name>
   </types>
   <types>
      <members>Flow1</members>
      <name>Flow</name>
   </types>
   <version>51.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

