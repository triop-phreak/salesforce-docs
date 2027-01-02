---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2242458922c2c6b286da8af83902e29d8c8b7be49cfdecc1b9377f554e16f33c
title: DecisionTable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-decisiontable.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-decisiontable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac4d1b9978f132c334a5cc58e075a53b2ffd477839c3c69d277933824a4b98c1
products:
  - Salesforce Platform
---
# DecisionTable

Represents the information about a decision table.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DecisionTable components have the suffix `.decisionTable` and are stored in the `decisionTables` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

To use this metadata type, your Salesforce org must have the Loyalty Management or the Rebate Management license.

## Fields

### additionalAttribute

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Additional attribute of the decision table. An industry solution, such as Global Promotions Management or Consumer Goods, can use this field to associate the decision table with its own metadata. Maximum length is 10,000 characters.

### collectOperator

- **Type:** DecisionTableCollectOperator (enumeration of type string)
- **Required:** No
- **Description:** Specifies the operator that's used when the result is filtered by the Collect operator.
- **Possible values:**
  - **Count**
  - **Maximum**
  - **Minimum**
  - **None**
  - **Sum**

### conditionCriteria

- **Type:** string
- **Required:** No
- **Description:** Logic that's used to decide how the input fields are processed.

### conditionType

- **Type:** DecisionTableConditionType (enumeration of type string)
- **Required:** No
- **Description:** Condition logic that's used for input fields.
- **Possible values:**
  - **All**
  - **Any**
  - **Custom**

### dataSourceType

- **Type:** DecisionTableDataSourceType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the type of data source that's used to create a decision table.
- **Possible values:**
  - **ContextDefinition**
  - **CsvUpload**
  - **MultipleSobjects**
  - **SingleSobject**

### dataSpaceName

- **Type:** string
- **Required:** No

### decisionTableFileImportVersions

- **Type:** [DecisionTableFileImportVersion[]](#decisiontablefileimportversion-type)
- **Required:** No
- **Description:** Versions of the decision table that were imported from a CSV file. Each version captures a separate import iteration with its own activation window, rank, and refresh status.

### decisionTableParameters

- **Type:** [DecisionTableParameter[]](#decisiontableparameter-type)
- **Required:** No
- **Description:** Parameters that you specify in a decision table.

### decisionTableSourceCriterias

- **Type:** [DecisionTableSourceCriteria[]](#decisiontablesourcecriteria-type)
- **Required:** No
- **Description:** The fields and values from a data source that are used to define the condition logic of the data that's used in a decision table.

### description

- **Type:** string
- **Required:** No
- **Description:** Description of the decision table.

### doesConsiderNullValue

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a column that has a null value is considered for lookup (`true`) or not (`false`). The default value is false.

### downloadStatus

- **Type:** DecisionTableDownloadStatus (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Specifies the progress status of a CSV download from a CSV-based lookup table.
- **Possible values:**
  - **Completed**
  - **DownloadInProgress**
  - **Failed**

### dtRowLevelOverrideType

- **Type:** DTRowLevelOverrideType (enumeration of type string)
- **Required:** No

### executionType

- **Type:** DecisionTableExecutionType (enumeration of type string)
- **Required:** No
- **Description:** Indicates the backing storage for the Decision Table.
- **Possible values:**
  - **DLO** — Available in API version 67.0 and later. Replaces `DMO`.
  - **HBASE**
  - **HBPO**
  - **SOLR**
  - **SOQL**

### filterResultBy

- **Type:** DecisionTableHitPolicy (enumeration of type string)
- **Required:** No
- **Description:** Specifies how the results of a decision table are filtered if a set of inputs returns multiple matching outputs.
- **Possible values:**
  - **AnyValue**
  - **CollectOperator**
  - **FirstMatch**
  - **OutputOrder**
  - **Priority**
  - **RuleOrder**
  - **UniqueValues**

### hasIncrementalSyncFailed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the last incremental refresh failed.

### isBestFitEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether best-fit matching is enabled for the decision table (`true`) or not (`false`). When best fit is enabled and no row matches all the input conditions, the decision table relaxes one condition at a time, starting with the last condition. The decision table then returns the rows that match the remaining conditions and have no value for each relaxed condition. To enable best fit, set `type` to `MediumVolume`, `conditionType` to `All`, `dtRowLevelOverrideType` to `None`, and `usageType` to `DefaultPricing`.

### isIncrementalSyncEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if incremental refresh is enabled for the Decision Table.

### isVersioned

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the CSV based decision table supports multiple file-import versions (`true`) or not (`false`). When set to `true`, the `decisionTableFileImportVersions` collection captures each version. The default value is `true`.

### lastIncrementalSyncDate

- **Type:** string
- **Required:** No
- **Description:** The date and time on which the last incremental refresh occured for the decision table.

### lastSyncDate

- **Type:** string
- **Required:** No
- **Description:** Latest date on which the decision table was refreshed.

### refreshFailureReason

- **Type:** string
- **Required:** No
- **Description:** Reason why the refresh of the decision table data failed.

### refreshStatus

- **Type:** DecisionTableRefreshStatus (enumeration of type string)
- **Required:** No
- **Description:** Specifies the refresh status of the cached data in the decision table.
- **Possible values:**
  - **Completed**
  - **CompletedWithWarnings** — Available in API version 67.0 and later.
  - **Failed**
  - **InProgress**
  - **Initiated**

### setupName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the decision table, which appears in Salesforce Setup.

### sourceConditionLogic

- **Type:** string
- **Required:** No
- **Description:** The condition logic that's used to define the decision table from the source data.

### sourceObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. Object that contains the rules based on which the decision table must provide outcomes.

### status

- **Type:** DecisionTableStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Status of the decision table.
- **Possible values:**
  - **ActivationInProgress**
  - **Active**
  - **Draft**
  - **Inactive**

### type

- **Type:** DecisionTableType (enumeration of type string)
- **Required:** No
- **Description:** Stores the type of decision table.
- **Possible values:**
  - **Advanced**
  - **HighScaleExecution**
  - **HighVolume**
  - **LowVolume**
  - **MediumVolume**
  - **RealTime**

### uploadStatus

- **Type:** DecisionTableUploadStatus (enumeration of type string)
- **Required:** No
- **Description:** Specifies the progress status of the CSV upload for a CSV based Lookup table.
- **Possible values:**
  - **Completed**
  - **CompletedWithErrors**
  - **Failed**
  - **UploadInProgress**

### usageType

- **Type:** ExpsSetProcessType (enumeration of type string)
- **Required:** No
- **Description:** Type of industry or the application within the industry that's using a decision table.

When Business Rules Engine is enabled for a Salesforce instance, the default value is '`Bre`’. Other usage types are available to you depending on your industry solution and permission sets.
- **Possible values:**
  - **Bre**
  - **ComplianceControl**
  - **DecompositionEnrichmentMapping**
  - **DefaultPricing**
  - **DefaultRating**
  - **EventOrchestration** — Available in API version 68.0 and later.
  - **FinancialServicesCloud**
  - **FulfillmentCondition**
  - **GpaCalculation**
  - **InsuranceClaimProcessing** — Available in API version 65.0 and later.
  - **ItServiceManagement** — Available in API version 65.0 and later.
  - **PlanCostCalculation**
  - **PriceProtection**
  - **PricingDiscovery**
  - **ProductCategoryQualification**
  - **ProductQualification**
  - **RatingDiscovery**
  - **RecordAlert**
  - **ShipAndDebit**
  - **StudentInformationSystem** — Available in API version 65.0 and later.
  - **StudentSuccess**
  - **TestProcess**
  - **WarrantyClaim**

## DecisionTableFileImportVersion Type

Represents a version of a CSV file-import for a CSV-based decision table. Each version captures a separate import iteration with its own activation window, rank, and refresh status.

### Version

Introduced in API version 67.0.

### Fields

#### endDate

- **Type:** string
- **Required:** No
- **Description:** The date and time when the decision table version becomes inactive.

#### lastIncrementalSyncDate

- **Type:** string
- **Required:** No
- **Description:** The date and time on which the last incremental refresh occured for the decision table version.

#### lastSyncDate

- **Type:** string
- **Required:** No
- **Description:** The date and time on which the last refresh occured for the decision table version.

#### rank

- **Type:** int
- **Required:** Yes
- **Description:** Required.

#### refreshFailedReason

- **Type:** string
- **Required:** No
- **Description:** The reason the most recent refresh of the decision table version data failed.

#### refreshStatus

- **Type:** DecisionTableRefreshStatus (enumeration of type string)
- **Required:** No
- **Description:** Specifies the refresh status of the cached data in the decision table version.
- **Possible values:**
  - **Completed**
  - **CompletedWithWarnings**
  - **Failed**
  - **InProgress**
  - **Initiated**

#### startDate

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### uploadStatus

- **Type:** DecisionTableUploadStatus (enumeration of type string)
- **Required:** No
- **Description:** Specifies the progress status of the CSV upload for the decision table version.
- **Possible values:**
  - **Completed**
  - **CompletedWithErrors**
  - **Failed**
  - **UploadInProgress**

#### versionName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### versionNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

#### versionStatus

- **Type:** DecisionTableStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

## DecisionTableParameter Type

Represents an input or output field of a decision table.

### Fields

#### dataType

- **Type:** DTParameterDataType (enumeration of type string)
- **Required:** No
- **Description:** The data type of the field used in a decision table.
- **Possible values:**
  - **Boolean**
  - **Currency**
  - **Date**
  - **DateTime**
  - **Number**
  - **Percent**
  - **String**

#### decimalScale

- **Type:** int
- **Required:** No
- **Description:** The number of digits to the right of the decimal point.

#### domainObject

- **Type:** string
- **Required:** No
- **Description:** For polymorhpic fields, indicates the domain object in the field hierarchy.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of the fields that selected as an input or output for the decision table.

#### fieldPath

- **Type:** string
- **Required:** No
- **Description:** The path of the field used in a decision table in relation to the object that the field belongs to.

#### isGroupByField

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an input field is used to group the business rules of the decision table.

#### isPriorityField

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a field is given priority.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a field is required to be used for lookups.

#### length

- **Type:** int
- **Required:** No
- **Description:** The maximum number of characters supported for a field that's used in a decision table.

#### operator

- **Type:** DecisionTableOperator (enumeration of type string)
- **Required:** No
- **Description:** Operator used for the input field.
- **Possible values:**
  - **Contains**
  - **DoesNotExistIn**
  - **DoesNotMatch**
  - **Equals**
  - **ExistsIn**
  - **GreaterOrEqual**
  - **GreaterThan**
  - **IsNotNull**
  - **IsNull**
  - **LessOrEqual**
  - **LessThan**
  - **Matches**
  - **NotEquals**

#### sequence

- **Type:** int
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** The sequence in which input fields are processed.

#### sortType

- **Type:** DecisionTableSortType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Sort outputs of a decision table based on the values of the input or output parameter field.
- **Possible values:**
  - **AscNullFirst**
  - **AscNullLast**
  - **DescNullFirst**
  - **DescNullLast**
  - **None**

#### usage

- **Type:** DecisionTableParameterType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Usage type of a field.
- **Possible values:**
  - **INPUT**
  - **OUTPUT**
  - **ROWCRITERIA**

## DecisionTableSourceCriteria Type

Represents the fields and values from a data source that are used to define the condition logic of the data that's used in a decision table.

### Fields

#### operator

- **Type:** DTSourceCriteriaOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The operator that’s applied to an associated decision table’s field to filter the data.
- **Possible values:**
  - **Contains**
  - **DoesNotExistIn**
  - **DoesNotMatch**
  - **Equals**
  - **ExistsIn**
  - **GreaterOrEqual**
  - **GreaterThan**
  - **IsNotNull**
  - **IsNull**
  - **LessOrEqual**
  - **LessThan**
  - **Matches**
  - **NotEquals**

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. The sequence number used in the associated decision table's source condition logic.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the field that's used in the decision table.

#### value

- **Type:** string
- **Required:** No
- **Description:** The value that’s expected in the source field used in the decision table.

#### valueType

- **Type:** DTSourceCriteriaValueType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the value that’s used to filter the source data.
- **Possible values:**
  - **Formula**
  - **Literal**
  - **Lookup**
  - **Parameter**
  - **Picklist**

## ExpsSetProcessType Type

Process type of an expression set. The values you can use depend on the industry solution and the permission sets in the org.

## Declarative Metadata Sample Definition

The following is an example of a DecisionTable component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DecisionTable xmlns="http://soap.sforce.com/2006/04/metadata">
    <collectOperator>None</collectOperator>
    <conditionCriteria>1 and 2 and 3 and 4</conditionCriteria>
    <conditionType>All</conditionType>
    <dataSourceType>SingleSobject</dataSourceType>
    <decisionTableParameters>
        <fieldName>IsDeleted</fieldName>
        <operator>Equals</operator>
        <usage>INPUT</usage>
        <sequence>1</sequence>
        <isGroupByField>true</isGroupByField>
        <sortType>AscNullFirst</sortType>
        <dataType>Number</dataType>
        <fieldPath>AccountFeed.CommentsCount</fieldPath>
        <domainObject>AccountFeed</domainObject>
        <isPriorityField>false</isPriorityField>
        <decimalScale>2</decimalScale>
        <length>14</length>
        <isRequired>false</isRequired>
    </decisionTableParameters>
    <decisionTableParameters>
        <fieldName>IsActive</fieldName>
        <usage>OUTPUT</usage>
    </decisionTableParameters>
    <decisionTableParameters>
        <fieldName>LimitNumber</fieldName>
        <operator>Equals</operator>
        <usage>INPUT</usage>
        <sequence>2</sequence>
        <isGroupByField>false</isGroupByField>
    </decisionTableParameters>
    <decisionTableParameters>
        <fieldName>LimitStartDate</fieldName>
        <usage>OUTPUT</usage>
    </decisionTableParameters>
    <decisionTableParameters>
        <fieldName>GivenBadgeCount</fieldName>
        <operator>Equals</operator>
        <usage>INPUT</usage>
        <sequence>3</sequence>
        <isGroupByField>false</isGroupByField>
    </decisionTableParameters>
    <decisionTableParameters>
        <fieldName>Name</fieldName>
        <operator>Equals</operator>
        <usage>INPUT</usage>
        <sequence>4</sequence>
        <isGroupByField>false</isGroupByField>
    </decisionTableParameters>
    <decisionTableSourceCriterias>
        <sourceFieldName>IsDeleted</sourceFieldName>
        <operator>Equals</operator>
        <value>false</value>
        <sequenceNumber>1</sequenceNumber>
        <valueType>Literal</valueType>
    </decisionTableSourceCriterias>
    <description>Sample DT created for md-common tests</description>
    <filterResultBy>UniqueValues</filterResultBy>
    <setupName>Sample DT</setupName>
    <sourceObject>WorkBadgeDefinition</sourceObject>
    <sourceConditionLogic>1</sourceConditionLogic>
    <status>Draft</status>
    <type>LowVolume</type>
    <usageType>Bre</usageType>
    <doesConsiderNullValue>false</doesConsiderNullValue>
    <refreshStatus>Failed</refreshStatus>
    <refreshFailureReason>Failed due to limit violation.</refreshFailureReason>
    <executionType>Hbpo</executionType>
    <lastIncrementalSyncDate>""</lastIncrementalSyncDate>
    <uploadStatus>Completed</uploadStatus>
    <isIncrementalSyncEnabled>false</isIncrementalSyncEnabled>
    <hasIncrementalSyncFailed>false</hasIncrementalSyncFailed>
</DecisionTable>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <fullName>Sample DT Package</fullName>
   <description>Package created for md-common tests</description>
   <types>
      <members>Sample_DT</members>
      <name>DecisionTable</name>
   </types>
   <types>
      <members>DSL_Sample</members>
      <members>Sample_DT_Default</members>
      <name>DecisionTableDatasetLink</name>
   </types>
   <version></version>
</Package>
```

