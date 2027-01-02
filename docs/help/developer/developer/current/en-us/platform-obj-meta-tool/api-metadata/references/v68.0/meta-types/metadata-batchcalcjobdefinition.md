---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b19b61d0cbf5f2945e96b6dcedaac4586ac1094afbd628d0f35f5243724d6e45
title: BatchCalcJobDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-batchcalcjobdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-batchcalcjobdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c162c44b562a70f24a29d1b1f6b5999774e41aee9a3ecaa5493b43c47a7b4a4c
products:
  - Salesforce Platform
---
# BatchCalcJobDefinition

Represents a Data Processing Engine definition.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

BatchCalcJobDefinition components have the suffix `.batchCalcJobDefinition` and are stored in the `batchCalcJobDefinitions` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

To know the products and user permissions needed to access this type, See [ product availability](https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm) and [user permissions](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm) for Data Processing Engine.

## Fields

### activities

- **Type:** [BatchCalcJobActivity[]](#batchcalcjobactivity-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Collection of reusable activities, such as a data stream run or an activation trigger, that can be referenced across steps in a data processing engine definition.

### aggregates

- **Type:** [BatchCalcJobAggregate[]](#batchcalcjobaggregate-type)
- **Required:** No
- **Description:** Collection of aggregate nodes in a data processing engine.

### apiVersion

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** API version in which the data processing engine definition is created. For example, 68.0.

### appends

- **Type:** [BatchCalcJobUnion[]](#batchcalcjobunion-type)
- **Required:** No
- **Description:** Collection of append nodes in a data processing engine.

### atomicWritebacks

- **Type:** [BatchCalcJobAtomicWriteback[]](#batchcalcjobatomicwriteback-type)
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Collection of composite writeback nodes in a data processing engine definition.

### currencyConversion

- **Type:** CurrencyConversion (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Specifies the currency conversion type for the data processing engine definition.

### customNodes

- **Type:** [BatchCalcJobCustomNode[]](#batchcalcjobcustomnode-type)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Collection of custom nodes in a data processing engine.

### datasources

- **Type:** [BatchCalcJobDatasource[]](#batchcalcjobdatasource-type)
- **Required:** No
- **Description:** Collection of data source nodes in a data processing engine.

### dataSpaceApiName

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Stores the Data Space API Name from .

### definitionRunMode

- **Type:** BatchCalcJobDefRunMode (enumeration of type string)
- **Required:** No
- **Description:** Specifies the execution mode in a data processing engine.
- **Possible values:**
  - **Batch**
  - **OnDemand**

### definitionType

- **Type:** BatchCalcJobDefType (enumeration of type string)
- **Required:** No
- **Description:** Type of data processing engine definition.

Available in API version 68.0 and later.
- **Possible values:**
  - **Calcservice**
  - **DataStudio**

### description

- **Type:** string
- **Required:** No
- **Description:** Description of a data processing engine definition.

### doesGenAllFailedRecords

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether the error file includes a complete list of all failed writeback records (`true`) or not (`false`). The default value is `false`, and only the first instance of a failure is recorded in the error file. If set to `true`, all failed records are recorded in the error file for the writeback node.

### executionPlatformObjectType

- **Type:** ExecutionPlatformObjectType (enumeration of type string)
- **Required:** No
- **Description:** The execution platform object type that's used during the read, transform, and writeback process for the Data Processing Engine definition.

Available in API version 65.0 and later.
- **Possible values:**
  - **CalculatedInsightsObject**
  - **DataLakeObject**
  - **DataModelObject**
  - **None**

### executionPlatformType

- **Type:** ExecutionPlatformType (enumeration of type string)
- **Required:** No
- **Description:** The platform that's used to run the Data Processing Engine definition.

Available in API version 59.0 and later.
- **Possible values:**
  - **CRMA**
  - **CDP**
  - **CORE**

### filters

- **Type:** [BatchCalcJobFilter[]](#batchcalcjobfilter-type)
- **Required:** No
- **Description:** Collection of filter nodes in a data processing engine. definition.

### forecasts

- **Type:** [BatchCalcJobForecast[]](#batchcalcjobforecast-type)
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Collection of forecast nodes in a data processing engine. definition.

### hierarchyPaths

- **Type:** [BatchCalcJobHierarchyPath[]](#batchcalcjobhierarchypath-type)
- **Required:** No
- **Description:** Collection of hierarchy path nodes in a data processing engine definition.

### isTemplate

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether it’s a template data processing engine definition.

### joins

- **Type:** [BatchCalcJobSourceJoin[]](#batchcalcjobsourcejoin-type)
- **Required:** No
- **Description:** Collection of join nodes in a data processing engine.

### label

- **Type:** string
- **Required:** No
- **Description:** The label of a data processing engine definition.

### parameters

- **Type:** [BatchCalcJobParameter[]](#batchcalcjobparameter-type)
- **Required:** No
- **Description:** Collection of input variables in a data processing engine.

### processType

- **Type:** BatchCalcProcessType (enumeration of type string)
- **Required:** No
- **Description:** The process type of a data processing engine. These process types may be available to you depending on your industry solution and permission sets.
- **Possible values:**
  - **AccountingPeriodClosure**
  - **AccountingSubledger** — This value is reserved for internal use.
  - **AccrualsAndPayoutEngine** — Available in API version 67.0 and later.
  - **ActionableList**
  - **AdvancedAccountForecast**
  - **AutomotiveFoundation** — Available in API version 67.0 and later.
  - **BenefitManagement**
  - **BillingSchedulesforInvoiceGeneration**
  - **CDPEnrichment**
  - **ChannelInventoryManagement** — Available in API version 63.0 and later.
  - **CollectionPlan** — Available in API version 65.0 and later.
  - **ContextService** — Available in API version 67.0 and later.
  - **CriteriaBsdSearchAndFilter**
  - **DataProcessingEngine**
  - **DecisionMatrixDataUpload**
  - **Decisiontable**
  - **Education**
  - **EmployeeService** — Available in API version 63.0 and later.
  - **EnergyUtilitiesSales** — Available in API version 67.0 and later.
  - **FinancialSummaryRollup**
  - **FlexibleHierarchy** — Available in API version 67.0 and later.
  - **ForeignExchangeGainLossCalculations** — Available in API version 65.0 and later.
  - **FSCHierarchyRollUp**
  - **Fundraising** — Available in API version 64.0 and later.
  - **FundraisingRollups** — Available in API version 63.0 and later.
  - **GeneralLedgerAccountBalancesSummary** — Available in API version 65.0 and later.
  - **HRServiceWorkComMigration** — Available in API version 67.0 and later.
  - **InventoryBatchSearch** — Available in API version 65.0 and later.
  - **InventorySearch** — Available in API version 65.0 and later.
  - **InvoiceGeneration**
  - **Loyalty**
  - **LegalEntityAccountingPeriodClosureAdvanced** — Available in API version 63.0 and later.
  - **LifeSciencesCommercialTerritoryAlignment** — Available in API version 63.0 and later.
  - **LifeSciencesCustomerEngagement** — Available in API version 64.0 and later.
  - **LoyaltyPartnerManagement**
  - **LoyaltyPointsAggregation**
  - **MediaAdSales** — Available in API version 67.0 and later.
  - **NextGenForecasting** — Available in API version 64.0 and earlier.
  - **NetZero**
  - **PatientServicesProgram** — Available in API version 64.0 and later.
  - **PennyPerfectPricing** — Available in API version 68.0 and later.
  - **PlanningAndForecasting** — Available in API version 67.0 and later.
  - **PnmRosterFileUpload**
  - **PriceProtection**
  - **ProductCatalogManagement**
  - **ProgramBasedBusiness**
  - **ProviderSearch** — This value is reserved for internal use.
  - **PublicSector** — Available in API version 68.0 and later.
  - **Rebates**
  - **RebateAndAccrualManagementAdvanced** — Available in API version 67.0 and later.
  - **Recruitment**
  - **RevenueTransactionManagement** — Available in API version 63.0 and later.
  - **SalesAgreement** — Available in API version 63.0 and later.
  - **TestAtomicWritebackScale** — Available in API version 64.0 and later.
  - **TestProcessType**
  - **UsageManagement**

### status

- **Type:** BatchJobDefinitionStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Status of a data processing engine definition.
- **Possible values:**
  - **Active**
  - **Inactive**

### steps

- **Type:** [BatchCalcJobStep[]](#batchcalcjobstep-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Collection of steps that group related activities in a data processing engine definition.

### targetCurrencyIsoCode

- **Type:** CurrencyIsoCode (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** ISO code of the target currency for currency conversion in the data processing engine definition.

### transforms

- **Type:** [BatchCalcJobTransform[]](#batchcalcjobtransform-type)
- **Required:** No
- **Description:** Collection of data transformation nodes in a data processing engine.

### writebacks

- **Type:** [BatchCalcJobWritebackObject[]](#batchcalcjobwritebackobject-type)
- **Required:** No
- **Description:** Collection of writeback objects in which the results of the data processing engine are written back.

## BatchCalcJobActivity Type

Represents a reusable activity, such as a data stream run or an activation trigger, that can be referenced across steps in a data processing engine definition.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### activityName

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 68.0
- **Description:** Required. Unique name that identifies the activity in a step.

#### activityType

- **Type:** BatchCalcJobActivityType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of activity performed in a step.

Available in API version 68.0 and later.
- **Possible values:**
  - **RefreshDataGraphActivity**
  - **RefreshSegmentActivity**
  - **RunCalculatedInsightsActivity**
  - **RunDataStreamActivity**
  - **RunDataTransformActivity**
  - **RunIdentityResolutionActivity**
  - **TriggerActivationActivity**

#### label

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** User-defined name for the activity.

#### name

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 68.0
- **Description:** Required. Unique API name of the activity.

## BatchCalcJobAggregate Type

Represents a collection of fields relating to an aggregate node in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of an aggregate node.

#### fields

- **Type:** [BatchCalcJobAggregateField[]](#batchcalcjobaggregatefield-type)
- **Required:** No
- **Description:** Required. Collection of aggregation fields.

#### groupBy

- **Type:** string[]
- **Required:** No
- **Description:** Required. Collections of fields used to group data in an aggregate node.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of an aggregate node.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of an aggregate node.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the source node.

## BatchCalcJobAggregateField Type

Represents a collection of fields relating to an aggregation field in an aggregate node of a data processing engine.

### Fields

#### aggregateFunction

- **Type:** BatchCalcJobAggregateFunction (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Function used for aggregation.
- **Possible values:**
  - **Unique** — A count of unique values.
  - **Sum** — The sum of all values.
  - **Max** — The largest value.
  - **Min** — The smallest value.
  - **Avg** — The average value, calculated as the mean.
  - **Std** — The standard deviation.
  - **Stdp** — A standard deviation with population variance.
  - **Var** — The variance.
  - **VarP** — The variance with population.
  - **Count** — The total count of values.

#### alias

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name that subsequent nodes within the data processing engine use to refer to the aggregate field.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Source node field on which the aggregate is calculated.

## BatchCalcJobAtomicWriteback Type

Represents a node in a DPE definition that stores the details about the relationship between the writeback nodes and the composite writeback operations between the nodes.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the composite writeback object.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the composite writeback object.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. API name of the composite writeback object.

#### writebackObjectRelationships

- **Type:** [BatchCalcJobAtomicWritebackRelationship[]](#batchcalcjobatomicwritebackrelationship-type)
- **Required:** No
- **Description:** Specifies the relationship between the writeback objects that are involved in the writeback operation.

#### writebackSequence

- **Type:** int
- **Required:** No
- **Description:** Sequence in which the data processing engine executes the composite write back node.

## BatchCalcJobAtomicWritebackRelationship Type

Represents the relationships between the writeback objects that are involved in a composite writeback operation. It captures the relationships between these objects and the sequence in which they should be processed.

### Fields

#### childWritebackObjectField

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Field name that's associated with the child writeback object in a composite writeback relationship.

#### childWritebackObjectName

- **Type:** string
- **Required:** No
- **Description:** Name of the child writeback object that's associated with the writeback relationship.

#### parentWritebackObjectField

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Field name that's associated with the parent writeback object in a composite writeback relationship.

#### parentWritebackObjectName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the parent writeback object that's associated with the writeback relationship.

#### relationshipName

- **Type:** string
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Describes the relationship between the child and parent writeback objects in a composite writeback node.

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Sequence number of the writeback node that's associated with its parent node in the relationship.

## BatchCalcJobCustomNode Type

Represents a collection of custom nodes in a data processing engine. Use a custom node to add a custom action.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of a custom node.

#### extensionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of an extension node.

#### extensionNamespace

- **Type:** string
- **Required:** Yes
- **Description:** Required. Namespace of an extension node.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of a custom node.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of a custom node.

#### parameters

- **Type:** [BatchCalcJobCustomNodeParameter[]](#batchcalcjobcustomnodeparameter-type)
- **Required:** No
- **Description:** The field mappings of an extension node.

#### sources

- **Type:** string[]
- **Required:** No
- **Description:** Sources of an extension node.

## BatchCalcJobCustomNodeParameter Type

Represents the field mappings of an extension node.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of a parameter.

#### value

- **Type:** string
- **Required:** No
- **Description:** Required. Value of a parameter.

## BatchCalcJobDatasource Type

Represents a collection of fields relating to a data source node in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### CSVDelimiter

- **Type:** BatchCalcJobCSVDelimiter (enumeration of type string)
- **Required:** No
- **Description:** Specifies the field separator to read fields from a CSV file record.

The default value is `COMMA`.

The same delimiter value used for the CSV file can’t be used within any of the column values in the file. If you mistakenly use the same delimiter value in column values, it can cause data parsing issues.
- **Possible values:**
  - **COMMA**
  - **BACKQUOTE**
  - **CARET**
  - **PIPE**
  - **SEMICOLON**
  - **TAB**

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of a data source node.

#### fields

- **Type:** [BatchCalcJobDatasourceField[]](#batchcalcjobdatasourcefield-type)
- **Required:** No
- **Description:** Required. Collection of data source fields.

#### fileIdentifier

- **Type:** string
- **Required:** No
- **Description:** Specifies the source of the file or file storage system.

#### filePath

- **Type:** string
- **Required:** No
- **Description:** The file path for the specified file.

#### fileSource

- **Type:** BatchCalcJobFileSource (enumeration of type string)
- **Required:** No
- **Description:** Source of the file that the data source node reads.
- **Possible values:**
  - **ContentManagement**
  - **ContextInstance** — Available in API version 67.0 and later.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of a data source node.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of a data source node.

#### parentDataSource

- **Type:** string
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Name of the parent data source node.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of a standard or custom object from which the data source node extracts data.

#### subtype

- **Type:** BatchCalcJobSubtype (enumeration of type string)
- **Required:** No
- **Description:** Specifies the subtype of the data source. Use this field to identify data source nodes that reference context nodes or similar structures.

Valid value is:

Available in API version 67.0 and later.
- **Possible values:**
  - **ContextNode**

#### type

- **Type:** BatchCalcJobDatasourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of object for the source object field. Supported values are: .
- **Possible values:**
  - **Analytics**
  - **CalculatedInsightsObject**
  - **Context** — Available in API version 67.0 and later.
  - **CRMObject**
  - **CSV**
  - **DataLakeObject**
  - **DataModelObject**
  - **StandardObject**

## BatchCalcJobDatasourceField Type

Represents a collection of fields relating to a source object field that are selected in the data source node of a data processing engine.

### Fields

#### alias

- **Type:** string
- **Required:** No
- **Description:** Name that subsequent nodes within the data processing engine use to refer to the data source field. Required when the field name is lookup.

#### dataType

- **Type:** BatchCalcJobDataType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the data type of the input field when using a CSV file as a data source.
- **Possible values:**
  - **Boolean** — Available in API version 65.0 and later.
  - **Date**
  - **DateTime**
  - **MultiValue**
  - **Numeric**
  - **Text**

#### isPrimaryKey

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a column name is the primary key (`true`) or not (`false`) for the Data Cloud CSV file.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field. Can be either of the following:

- Name of the source field selected in the associated data source object.
- Name from a nested lookup object with three child levels.

## BatchCalcJobFileSource Type

Source of a file that a data processing engine reads.

## BatchCalcJobFilter Type

Represents a collection of fields relating to a filter node in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### criteria

- **Type:** [BatchCalcJobFilterCriteria[]](#batchcalcjobfiltercriteria-type)
- **Required:** No
- **Description:** Collection of filter criteria in a filter node.

The field is required when `isDynamicFilter` is set to `False`.

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the batch calculation job filter.

#### filterCondition

- **Type:** string
- **Required:** No
- **Description:** Logic that is specified to apply the filter conditions.

The field is required when `isDynamicFilter` is set to `False`.

#### filterParameterName

- **Type:** string
- **Required:** No
- **Description:** Name of the parameter of type filter.

#### isDynamicFilter

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the filter criteria is dynamic. If value is set to `True`, filter criteria is passed in runtime with `filterParameterName`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of the filter node.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the filter node.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the source node.

## BatchCalcJobFilterCriteria Type

Represents a collection of fields relating to a filter condition in a filter node in a data processing engine.

### Fields

#### inputVariable

- **Type:** string
- **Required:** No
- **Description:** Name of the input variable used as a filter.

#### operator

- **Type:** BatchCalcJobFilterOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Operator that is specified in the filter condition.
- **Possible values:**
  - **Equals**
  - **NotEquals**
  - **GreaterThan**
  - **GreaterThanOrEqual**
  - **LessThan**
  - **LessThanOrEqual**
  - **StartsWith**
  - **EndsWith**
  - **Contains**
  - **DoesNotContain**
  - **IsNull**
  - **IsNotNull**
  - **In**
  - **NotIn**

#### sequence

- **Type:** int
- **Required:** Yes
- **Description:** Required. Sequence number used to refer the criteria in a filter node.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field from the source node to apply the filter.

#### value

- **Type:** string
- **Required:** No
- **Description:** Value used to filter data from the source node.

## BatchCalcJobForecast Type

Represents a collection of fields relating to a forecast node in a data processing engine. Available in API version 58.0 and later.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### accuracyPercent

- **Type:** BatchCalcJobFrcstAccuracy (enumeration of type string)
- **Required:** No
- **Description:** The interval percentage to account for errors in forecasts.

The default value is `None`.
- **Possible values:**
  - **Eighty**
  - **NinetyFive**
  - **None**

#### aggregationFields

- **Type:** [BtchCalcJobFrcstAggrFld[]](#btchcalcjobfrcstaggrfld-type)
- **Required:** No
- **Description:** The list of fields to forecast.

#### dateFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The date field from the source node used to forecast values for the specified forecast length.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the forecast node.

#### forecastModelType

- **Type:** BatchCalcJobFrcstModel (enumeration of type string)
- **Required:** No
- **Description:** The model used to forecast data.

The default value is `Auto`.
- **Possible values:**
  - **Additive**
  - **Auto**
  - **Multiplicative**

#### forecastPeriodCount

- **Type:** int
- **Required:** No
- **Description:** The number of time periods to generate forecast data. For example, if you select Year-Month as the forecast period type, and 4 as the forecast period count, the forecast results are generated for the next 4 months.

The minimum and the default count is 1, and the maximum is 100.

#### forecastPeriodType

- **Type:** BatchCalcJobFrcstPeriodType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The type of forecast period to group date field values in the forecast results.
- **Possible values:**
  - **FiscalYear**
  - **FiscalYearMonth**
  - **FiscalYearQuarter**
  - **FiscalYearWeek**
  - **Year**
  - **YearMonth**
  - **YearMonthDay**
  - **YearQuarter**
  - **YearWeek**

#### groupFields

- **Type:** [BatchCalcJobFrcstGrpFld[]](#batchcalcjobfrcstgrpfld-type)
- **Required:** No
- **Description:** The source fields for grouping the data to be processed by the forecast node.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the forecast node in the UI.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

A unique name for the forecast node.

#### periodStartDateName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The start date of the forecast period.

#### seasonality

- **Type:** BatchCalcJobFrcstSeasonality (enumeration of type string)
- **Required:** No
- **Description:** Represents the periodic fluctuations that occur around the same time every year.

The default value is `None`.
- **Possible values:**
  - **Two**
  - **Three**
  - **Four**
  - **Five**
  - **Six**
  - **Seven**
  - **Eight**
  - **Nine**
  - **Ten**
  - **Eleven**
  - **Twelve**
  - **Thirteen**
  - **Fourteen**
  - **Fifteen**
  - **Sixteen**
  - **Seventeen**
  - **Eighteen**
  - **Nineteen**
  - **Twenty**
  - **TwentyOne**
  - **TwentyTwo**
  - **TwentyThree**
  - **TwentyFour**
  - **Auto**
  - **None**

#### shouldExcludeLastPeriod

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to ignore the last period in the source node when it has incomplete data (`true`) or not (`false`).

The default value is `false`.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the source node.

A source can be any node other than the datasink and register node.

## BatchCalcJobFrcstGrpFld Type

Represents source fields for grouping the data to be processed by the forecast node.

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the source field to group the data to be processed by the forecast node.

#### groupBy

- **Type:** string
- **Required:** No
- **Description:** A comma-separated list of values to group data by.

Required when the source field type is Date or DateTime.

Possible values are:

- `Second`
- `Second Epoch`
- `Minute`
- `Hour`
- `Day`
- `Day Epoch`
- `Week`
-
- `Month`
- `Quarter`
- `Year`

## BatchCalcJobHierarchyPath Type

Represents a collection of hierarchy path nodes in a data processing engine definition.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### aggregateFields

- **Type:** [BatchCalcJobHierarchyPathAggregateField[]](#batchcalcjobhierarchypathaggregatefield-type)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Collection of aggregate fields for the hierarchy path node.

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the hierarchy path node.

#### hierarchyFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Field name that contains the hierarchy path.

#### isAggregationRequired

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether aggregation is required for the hierarchy path node (`true`) or not (`false`).

#### isSelfFieldValueIncluded

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the self value is included in the calculated hierarchy path (`True`) or not (`False`).

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of the hierarchy path node.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the hierarchy path node.

#### parentFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Parent field name to calculate hierarchy path.

#### rollupMultiplicationFactor

- **Type:** double
- **Required:** No
- **Introduced:** API version 264.0
- **Description:** Multiplication factor used for the rollup calculation in the hierarchy path node.

#### rollupPercentageFieldName

- **Type:** string
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Field name used for rollup percentage calculation in the hierarchy path.

#### selfFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Self field name to calculate hierarchy path.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the source node.

## BatchCalcJobHierarchyPathAggregateField Type

Represents a collection of fields relating to an aggregation field in a hierarchy path node of a data processing engine.

### Fields

#### aggregateFieldAliasName

- **Type:** string
- **Required:** No

#### aggregateFunction

- **Type:** BatchCalcJobHierPathAggrFunc (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Function used to aggregate values across the hierarchy path.

Available in API version 67.0 and later.
- **Possible values:**
  - **Count**
  - **Sum**

#### aggregationFieldName

- **Type:** string
- **Required:** Yes

#### shouldExcludeParentValue

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether to exclude the parent record's value from the hierarchical aggregation (`true`) or include it (`false`). The default value is `false`. This field is supported only when `definitionRunMode` is `OnDemand`.

## BatchCalcJobJoinKey Type

Represents a collection of fields relating to a mapping of fields from the first source node and second source node in a join node of a data processing engine.

### Fields

#### primarySourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Mapped field name of the primary source node.

#### secondarySourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Mapped field name of the secondary source node.

## BatchCalcJobJoinResultField Type

Represents a collection of fields relating to a set of resultant fields in a join node of a data processing engine.

### Fields

#### alias

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name that subsequent nodes within the data processing engine definition use to refer to the resultant field.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of field from the primary or secondary data source.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Source node of the primary or secondary data source.

## BatchCalcJobOrderByField Type

Represents a collection of fields that are used to sort the partitioned data.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field that is used to sort data.

#### orderType

- **Type:** BatchCalcJobOrderType (enumeration of type string)
- **Required:** Yes
- **Description:** Order in which the data is sorted.

Valid values are:

- Ascending
- Descending

## BatchCalcJobParameter Type

Represents a collection of fields relating to an input variable in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### dataType

- **Type:** BatchCalcJobParameterDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Data type of the parameter.
- **Possible values:**
  - **ContextInstanceIdentifier** — Available in API version 67.0 and later.
  - **Date**
  - **DateTime**
  - **Expression**
  - **FileIdentifier**
  - **Filter**
  - **Numeric**
  - **Text**

#### defaultValue

- **Type:** string
- **Required:** No
- **Description:** Default value of the parameter.

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the batch calculation job parameter.

#### isMultiValue

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the parameter has different values (`True`) or not (`False`). This field is supported only for the `Text` data type.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of the batch calculation job parameter.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the batch calculation job parameter.

## BatchCalcJobParameterDataType Type

Data type of a data processing engine parameter.

## BatchCalcJobSourceJoin Type

Represents a collection of fields relating to a join node in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the join node.

#### fields

- **Type:** [BatchCalcJobJoinResultField[]](#batchcalcjobjoinresultfield-type)
- **Required:** No
- **Description:** Collection of fields in a join node.

#### hasLookUpMultipleValues

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the lookup join returns multiple values (`true`) or not (`false`).

#### joinKeys

- **Type:** [BatchCalcJobJoinKey[]](#batchcalcjobjoinkey-type)
- **Required:** No
- **Description:** Collection of mapping of fields from the primary source node and the second source node in a join node.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of the join node.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the join node.

#### primarySourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name associated with the node as the primary source node.

#### secondarySourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name associated with the node as the secondary source node.

#### type

- **Type:** BatchCalcJobSourceJoinType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Type of join specified between the primary source node and secondary source node.
- **Possible values:**
  - **LeftOuter**
  - **RightOuter**
  - **Inner**
  - **Outer**
  - **Lookup**

## BatchCalcJobStep Type

Represents a stage in a data processing engine definition. A step groups related activities that must be completed before the definition advances to the next step.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### label

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** User-defined name for the step.

#### name

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Unique API name that identifies the step.

#### processNodes

- **Type:** [BatchCalcJobStepProcNode[]](#batchcalcjobstepprocnode-type)
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Collection of process nodes that associate activities with the step.

#### sources

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Collection of source node names associated with the step.

## BatchCalcJobStepProcNode Type

Represents the association between a step and an activity that runs in that step. The sequence number defines the execution order of activities in a step.

### Fields

#### processNodeReferenceRecord

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 68.0
- **Description:** Required. Action that represents the activity in the step.

#### sequenceNumber

- **Type:** int
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Execution order of the activity in the step.

## BatchCalcJobTransform Type

Represents a collection of fields relating to a data transformation in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the batch calculation job transform.

#### droppedFields

- **Type:** [BatchCalcJobTransformDroppedField[]](#batchcalcjobtransformdroppedfield-type)
- **Required:** No
- **Description:** The collection of dropped fields in a data transformation. Available when the transformation type is `Slice`.

#### expressionFields

- **Type:** [BatchCalcJobTransformAddedField[]](#batchcalcjobtransformaddedfield-type)
- **Required:** No
- **Description:** The collection of formula fields in a data transformation. Available when the transformation type is `Expression`.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the batch calculation job transform.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the batch calculation job transform.

#### orderBy

- **Type:** [BatchCalcJobOrderByField[]](#batchcalcjoborderbyfield-type)
- **Required:** No
- **Description:** A collection of fields that’s used to sort the records within each partition group.

#### partitionBy

- **Type:** string[]
- **Required:** No
- **Description:** A group of fields that’s used to partition the source data into partition groups.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the source node.

#### transformationType

- **Type:** BatchCalcJobTransformType (enumeration of type string)
- **Required:** Yes

#### transformType

- **Type:** BatchCalcJobTransform​Type (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of transformation.
- **Possible values:**
  - **ComputeRelative—** — This transformation calculates values based on values of the same partition group.
  - **Expression** — This transformation calculates values based on existing values of fields in the same record.
  - **Slice** — This transformation removes fields from the source node.

## BatchCalcJobTransformAddedField Type

Represents a collection of fields relating to a formula in a data transformation of a data processing engine.

### Fields

#### alias

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name that subsequent nodes within the data processing engine use to the transform node.

#### dataType

- **Type:** BatchCalcJobDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Data type of the formula.
- **Possible values:**
  - **Boolean** — Available in API version 65.0 and later.
  - **Date**
  - **DateTime**
  - **MultiValue**
  - **Numeric**
  - **Text**

#### decimalPlaces

- **Type:** int
- **Required:** No
- **Description:** Number of digits to the right of a decimal point in the value. Required for the `Numeric` data type.

#### displayOrder

- **Type:** int
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** The order in which this expression is evaluated in its parent formula node. Values start at 1 and must be continuous. This field can be null for legacy formulas.

#### expression

- **Type:** string
- **Required:** Yes
- **Description:** Required. Formula defined by the user.

#### length

- **Type:** int
- **Required:** No
- **Description:** Total length of the value including the decimal places. Required for data types: `Text` and `Numeric`.

## BatchCalcJobTransformDroppedField Type

Represents a collection of fields relating to a dropped field in a data transformation of a data processing engine.

### Fields

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field that is dropped.

## BatchCalcJobUnion Type

Represents a collection of fields relating to the union of data from two nodes in a data processing engine.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** Description of the batch calculation job union.

#### isDisjointedSchema

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the union is of two disjointed datasets (`true`) or not (`false`). Set to `True` to allow joining of two datasets having no common fields.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Label of the batch calculation job union.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the batch calculation job union.

#### sources

- **Type:** string[]
- **Required:** No
- **Description:** Names of the source nodes.

## BatchCalcJobWritebackMapping Type

Represents a collection of fields relating to the mapping between results and the fields in the target object.

### Fields

#### fieldType

- **Type:** BatchCalcJobWritebackKeyType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Target field type on the writeback object.
- **Possible values:**
  - **EventTimeField** — Available in API version 67.0 and later.
  - **ParentRecordIdentifierField** — Available in API version 67.0 and later.
  - **PrimaryKey**
  - **QualifierKey**
  - **RecordIdentifierField** — Available in API version 67.0 and later.

#### isAutogenerated

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the target field value on the writeback object is autogenerated (`true`) or not (`false`).

#### parentName

- **Type:** string
- **Required:** No
- **Description:** Name of the lookup object. Required only when the `relationshipName` field is defined.

#### relationshipName

- **Type:** string
- **Required:** No
- **Description:** Name of the lookup relationship.

#### runtimeParameter

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether the source field from runtime parameter is `true` or `false`. The default value is `false`.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field in the source node that is written back.

#### targetFieldName

- **Type:** string
- **Required:** No
- **Description:** Name of the sObject field to which the results are written back.

## BatchCalcJobWritebackObject Type

Represents a collection of fields relating to the object in which the results of the data processing engine are written back.

### Parent Type

This type extends BatchCalcJobAbstractMetadataValue and inherits its fields.

### Fields

#### canWrtbckToNonEditableFields

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the non-editable fields are included in field mapping when the action type is upsert. The default value is `false`.

#### description

- **Type:** string
- **Required:** No
- **Description:** Descriptions of the batch calculation job writeback object.

#### externalIdFieldName

- **Type:** string
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Unique external field ID for the target object name.

#### fields

- **Type:** [BatchCalcJobWritebackMapping[]](#batchcalcjobwritebackmapping-type)
- **Required:** No
- **Description:** Collection of the writeback fields.

#### filterCondition

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The condition that filters the records from a writeback dataset for a user. Examples of a filter condition include a user ID, stage name, and a security policy that returns only the records that a user owns.

#### folderName

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The folder where the writeback dataset is saved.

#### groupBy

- **Type:** string
- **Required:** No
- **Description:** Reserved for future use.

#### isChangedRow

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a row in the write back object is changed. Set to `True` to write back the changed rows.

#### isExistingDataset

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether a CRM Application (CRMA) dataset or a Data Lake object is present (`true`) or will be created (`false`).

#### jsonStructureType

- **Type:** BatchCalcJobWbJsonStructType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** JSON structure type for the writeback object.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the write back object.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the batch calculation job write back object.

#### operationType

- **Type:** BatchCalcJobWritebackOpn (enumeration of type string)
- **Required:** No
- **Description:** Type of operation specified.
- **Possible values:**
  - **Delete** — This value is available in API version 56.0 and later.
  - **Insert**
  - **Overwrite** — Available only when `storageType` is `DataLakeObject`. This value is available in API version 60.0 and later.
  - **Update**
  - **Upsert**

#### sharingInheritanceObjectName

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The name of the source object from which the row-level sharing inheritance settings are applied.

#### shouldCreateTargetObject

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether target Data Lake Object or Salesforce Object is created in Salesforce (`true`) or not (`false`).

#### shouldMngRowLockForGroupedRec

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

#### sourceName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the source node associated with the write back object.

#### storageType

- **Type:** BatchCalcJobWritebackType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Specifies where you want to use the data stored in the source node. The default value is `sObject`.
- **Possible values:**
  - **Analytics**
  - **DataLakeObject**
  - **Json** — Available in API version 67.0 and later.
  - **sObject**

#### targetObjectCategory

- **Type:** BatchCalcJobWbTargetObjCateg (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Category of the target object for the writeback operation.

#### targetObjectName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Object that is inserted or upserted by the data processing engine.

#### writebackRecordMaxLimit

- **Type:** int
- **Required:** No

#### writebackSequence

- **Type:** int
- **Required:** No
- **Description:** Sequence in which the target object is updated by the data processing engine.

#### writebackUser

- **Type:** string
- **Required:** No
- **Description:** ID of the user whose permissions decide which objects and fields of the target object can be updated.

## BatchCalcJobWritebackType Type

Target where a data processing engine writes its results.

## BatchCalcProcessType Type

Process type of a data processing engine definition.

## BtchCalcJobFrcstAggrFld Type

Represents a list of fields to forecast in a forecast node.

### Fields

#### aggregateFunction

- **Type:** BatchCalcJobAggregateFunction (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The function of the aggregate field.
- **Possible values:**
  - **Avg**
  - **Count**
  - **Max**
  - **Min**
  - **Std**
  - **StdP**
  - **Sum**
  - **Unique**
  - **Var**
  - **VarP**

#### aggregationResultLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the aggregation result generated from the aggregation function that’s applied to the source node field.

#### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the source field.

## Declarative Metadata Sample Definition

The following is an example of a BatchCalcJobDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<BatchCalcJobDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <aggregates>
        <description>Aggregate Description</description>
        <fields>
            <aggregateFunction>Count</aggregateFunction>
            <alias>NameCount</alias>
            <sourceFieldName>Name</sourceFieldName>
        </fields>
        <groupBy>ContactId</groupBy>
        <groupBy>Name</groupBy>
        <label>AggregateOpportunities</label>
        <name>AggregateOpportunities</name>
        <sourceName>Opportunity</sourceName>
    </aggregates>
    <forecasts>
        <description>ForecastNode Description</description>
        <label>ContactForecast</label>
        <name>ContactForecast</name>
        <sourceName>Contact</sourceName>
        <dateFieldName>CreatedDate</dateFieldName>
        <forecastPeriodType>YearMonth</forecastPeriodType>
        <shouldExcludeLastPeriod>false</shouldExcludeLastPeriod>
        <forecastPeriodCount>12</forecastPeriodCount>
        <periodStartDateName>CreatedDateYM</periodStartDateName>
        <forecastModelType>Auto</forecastModelType>
        <seasonality>None</seasonality>
        <accuracyPercent>None</accuracyPercent>
        <aggregationFields>
            <aggregateFunction>Count</aggregateFunction>
            <aggregationResultLabel>CountOfLastName</aggregationResultLabel>
            <fieldName>LastName</fieldName>
        </aggregationFields>
        <groupFields>
            <fieldName>LastModifiedDate</fieldName>
            <groupBy>Week</groupBy>
        </groupFields>
    </forecasts>
    <appends>
        <description>Append desc</description>
        <isDisjointedSchema>true</isDisjointedSchema>
        <label>AppendAllAccounts</label>
        <name>AppendAllAccounts</name>
        <sources>AccountsOfManufacturingIndustry</sources>
        <sources>ComputeRelativeManufacturingIndustry</sources>
    </appends>
    <datasources>
        <description>Desc Contact</description>
        <fields>
            <alias>Id</alias>
            <name>Id</name>
            <isPrimaryKey>false</isPrimaryKey>
            <dataType>Text</dataType>
        </fields>
        <fields>
            <alias>LastName</alias>
            <name>LastName</name>
            <isPrimaryKey>false</isPrimaryKey>
            <dataType>Text</dataType>
        </fields>
        <fields>
            <alias>CreatedDate</alias>
            <name>CreatedDate</name>
            <isPrimaryKey>false</isPrimaryKey>
            <dataType>Date</dataType>
        </fields>
        <fields>
            <alias>LastModifiedDate</alias>
            <name>LastModifiedDate</name>
            <isPrimaryKey>false</isPrimaryKey>
            <dataType>Date</dataType>
        </fields>
        <label>Contact</label>
        <name>Contact</name>
        <sourceName>Contact</sourceName>
        <type>StandardObject</type>
        <fileSource>ContentManagement</fileSource>
        <fileIdentifier>069xx0000004CAeAAM</fileIdentifier>
        <CSVDelimiter>COMMA</CSVDelimiter>
        <filePath>parentFolder/childFolder</filePath>
    </datasources>
    <datasources>
        <fields>
            <alias>Name</alias>
            <name>Name</name>
            <isPrimaryKey>false</isPrimaryKey>
            <dataType>Text</dataType>
        </fields>
        <fields>
            <alias>ContactId</alias>
            <name>ContactId</name>
            <isPrimaryKey>false</isPrimaryKey>
            <dataType>Text</dataType>
        </fields>
        <label>Opportunity</label>
        <name>Opportunity</name>
        <sourceName>Opportunity</sourceName>
        <type>StandardObject</type>
        <fileSource>ContentManagement</fileSource>
        <fileIdentifier>069xx0000004CAeAAM</fileIdentifier>
        <CSVDelimiter>COMMA</CSVDelimiter>
        <filePath>parentFolder/childFolder</filePath>
    </datasources>
    <description>Calculates and creates transaction journal records based on the orders placed by the loyalty program members. The transaction journals are used to accrue points to the member.</description>
    <filters>
        <criteria>
            <operator>Equals</operator>
            <sequence>1</sequence>
            <sourceFieldName>LastName</sourceFieldName>
            <value>Salesforce</value>
        </criteria>
        <description>Filter Desc</description>
        <filterCondition>1</filterCondition>
        <isDynamicFilter>false</isDynamicFilter>
        <label>AccountsOfManufacturingIndustry</label>
        <name>AccountsOfManufacturingIndustry</name>
        <sourceName>AccountOpportunities</sourceName>
    </filters>
    <hierarchyPaths>
        <description>Hierarchy Path Node</description>
        <hierarchyFieldName>Hierarchy_Path</hierarchyFieldName>
        <isAggregationRequired>true</isAggregationRequired>
        <isSelfFieldValueIncluded>true</isSelfFieldValueIncluded>
        <label>Get Hierarchy</label>
        <name>Get_Hierarchy</name>
        <parentFieldName>ContactId</parentFieldName>
        <selfFieldName>LastName</selfFieldName>
        <sourceName>AppendAllAccounts</sourceName>
        <aggregateFields>
            <aggregateFunction>Count</aggregateFunction>
            <aggregationFieldName>*</aggregationFieldName>
            <aggregateFieldAliasName>CountOfLastName</aggregateFieldAliasName>
        </aggregateFields>
    </hierarchyPaths>
    <isTemplate>false</isTemplate>
    <executionPlatformObjectType>None</executionPlatformObjectType>
    <joins>
        <description>Left Outer Join</description>
        <fields>
            <alias>ContactId</alias>
            <sourceFieldName>Id</sourceFieldName>
            <sourceName>Contact</sourceName>
        </fields>
        <fields>
            <alias>LastName</alias>
            <sourceFieldName>LastName</sourceFieldName>
            <sourceName>Contact</sourceName>
        </fields>
        <fields>
            <alias>NameCount</alias>
            <sourceFieldName>NameCount</sourceFieldName>
            <sourceName>AggregateOpportunities</sourceName>
        </fields>
        <fields>
            <alias>OpportunityName</alias>
            <sourceFieldName>Name</sourceFieldName>
            <sourceName>AggregateOpportunities</sourceName>
        </fields>
        <joinKeys>
            <primarySourceFieldName>Id</primarySourceFieldName>
            <secondarySourceFieldName>ContactId</secondarySourceFieldName>
        </joinKeys>
        <label>AccountOpportunities</label>
        <name>AccountOpportunities</name>
        <primarySourceName>Contact</primarySourceName>
        <secondarySourceName>AggregateOpportunities</secondarySourceName>
        <type>LeftOuter</type>
    </joins>
    <label>Create Transaction Journals Based on Orders</label>
    <parameters>
        <dataType>Date</dataType>
        <defaultValue>2020-01-01</defaultValue>
        <description>Desc TextParameter</description>
        <isMultiValue>false</isMultiValue>
        <label>DateParameter</label>
        <name>DateParameter</name>
    </parameters>
    <parameters>
        <dataType>Filter</dataType>
        <defaultValue>{&quot;filterCondition&quot;: &quot;1 AND 2&quot;, &quot;criteria&quot;: [{&quot;sourceFieldName&quot;: &quot;NameCount&quot;,&quot;operator&quot;: &quot;GreaterThan&quot;,&quot;value&quot;: &quot;20&quot;,&quot;sequence&quot;: &quot;1&quot;}, {&quot;sourceFieldName&quot;: &quot;Name&quot;,&quot;operator&quot;: &quot;Equals&quot;,&quot;value&quot;: &quot;Salesforce&quot;,&quot;sequence&quot;: &quot;2&quot;}]}</defaultValue>
        <isMultiValue>false</isMultiValue>
        <label>FilterParameter</label>
        <name>FilterParameter</name>
    </parameters>
    <parameters>
        <dataType>Numeric</dataType>
        <defaultValue>5000</defaultValue>
        <description>Desc TextParameter</description>
        <isMultiValue>false</isMultiValue>
        <label>NumericParameter</label>
        <name>NumericParameter</name>
    </parameters>
    <parameters>
        <dataType>Text</dataType>
        <defaultValue>@salesforce.com</defaultValue>
        <description>Desc TextParameter</description>
        <isMultiValue>false</isMultiValue>
        <label>TextParameter</label>
        <name>TextParameter</name>
    </parameters>
    <processType>Rebates</processType>
    <definitionRunMode>Batch</definitionRunMode>
    <status>Inactive</status>
    <transforms>
        <description>transforms Desc</description>
        <expressionFields>
            <alias>NewLastName</alias>
            <dataType>Text</dataType>
            <expression>TODAY()</expression>
            <length>80</length>
        </expressionFields>
        <label>ManufacturingIndustry</label>
        <name>ManufacturingIndustry</name>
        <sourceName>AccountsOfManufacturingIndustry</sourceName>
        <transformationType>Expression</transformationType>
    </transforms>
    <transforms>
        <droppedFields>
            <sourceFieldName>NewLastName</sourceFieldName>
        </droppedFields>
        <label>MediaIndustry</label>
        <name>MediaIndustry</name>
        <sourceName>ManufacturingIndustry</sourceName>
        <transformationType>Slice</transformationType>
    </transforms>
    <transforms>
        <description>compute relative transforms Desc</description>
        <expressionFields>
            <alias>NewLastName</alias>
            <dataType>Text</dataType>
            <expression>rank()</expression>
            <length>80</length>
        </expressionFields>
        <label>ComputeRelativeManufacturingIndustry</label>
        <name>ComputeRelativeManufacturingIndustry</name>
        <orderBy>
            <name>LastName</name>
            <orderType>Ascending</orderType>
        </orderBy>
        <partitionBy>LastName</partitionBy>
        <sourceName>MediaIndustry</sourceName>
        <transformationType>ComputeRelative</transformationType>
    </transforms>
    <customNodes>
        <name>RebatesCustomNode</name>
        <label>Rebates Custom Node</label>
        <description>customNodes Desc</description>
        <sources>Get_Hierarchy</sources>
        <extensionName>RebatesExpression</extensionName>
        <extensionNamespace>industries_mfg</extensionNamespace>
        <parameters>
            <name>inputColumn</name>
            <value>LastName</value>
        </parameters>
        <parameters>
            <name>isFilterCriteria</name>
            <value>true</value>
        </parameters>
        <parameters>
            <name>outputColumn</name>
            <value>GenName</value>
        </parameters>
    </customNodes>
    <writebacks>
        <fields>
            <sourceFieldName>GenName</sourceFieldName>
            <targetFieldName>LastName</targetFieldName>
        </fields>
        <isChangedRow>false</isChangedRow>
        <label>exportToContact</label>
        <name>exportToContact</name>
        <description>Export To Contact</description>
        <operationType>Insert</operationType>
        <sourceName>RebatesCustomNode</sourceName>
        <targetObjectName>Contact</targetObjectName>
        <writebackSequence>1</writebackSequence>
        <canWrtbckToNonEditableFields>false</canWrtbckToNonEditableFields>
    </writebacks>
    <writebacks>
        <fields>
            <sourceFieldName>CreatedDateYM</sourceFieldName>
            <targetFieldName>CreatedDate</targetFieldName>
        </fields>
        <isChangedRow>false</isChangedRow>
        <isExistingDataset>false</isExistingDataset>
        <label>exportToContactFC</label>
        <name>exportToContactFC</name>
        <description>Export To Contact</description>
        <operationType>Insert</operationType>
        <sourceName>ContactForecast</sourceName>
        <targetObjectName>Contact</targetObjectName>
        <writebackSequence>2</writebackSequence>
        <canWrtbckToNonEditableFields>false</canWrtbckToNonEditableFields>
    </writebacks>
</BatchCalcJobDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<!--
   ~ Copyright 2020 Salesforce, Inc.
   ~ All Rights Reserved
   ~ Company Confidential
-->
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>BatchCalcJobDefinition</name>
   </types>
   <version>60.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

