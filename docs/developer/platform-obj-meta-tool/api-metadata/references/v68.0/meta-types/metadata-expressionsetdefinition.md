---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcf1d081006e2331590cf3922f140ec83bede99f07e5a609b6a4fd248e7ea19d
title: ExpressionSetDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-expressionsetdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-expressionsetdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f52552500fdf341d1135d96734ecf3b72a8eefc1a3012a9503a56930e7805c3
products:
  - Salesforce Platform
---
# ExpressionSetDefinition

Represents an expression set definition.

**note:** Before deploying an expression set or an expression set version to a target org, review these [Expression Set Migration Considerations](https://help.salesforce.com/s/articleView?id=ind.considerations_for_migrating_expression_sets.htm&type=5).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExpressionSetDefinition components have the suffix `.expressionSetDefinition` and are stored in the `expressionSetDefinition` folder.

## Version

Introduced in API version 55.0.

## Fields

### additionalAttribute

- **Type:** string
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Supplementary attribute stored with the expression set definition.

### contextDefinitions

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** The context definition associated with the expression set definition.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of an expression set definition.

### executionMode

- **Type:** ExpsSetExecutionMode (enumeration of type string)
- **Required:** No
- **Description:** Specifies the execution mode for the expression set definition.
- **Possible values:**
  - **Cloud**
  - **Local**

### executionScale

- **Type:** ExpsSetExecutionScale (enumeration of type string)
- **Required:** No
- **Description:** Specifies the scale of the inputs that an expression set processes. The scale determines where the expression set is executed.
- **Possible values:**
  - **High**
  - **Low**

### interfaceSourceType

- **Type:** ExpsSetInterfaceSourceType (enumeration of type string)
- **Required:** No
- **Description:** The interface source type designed by the consuming cloud that's making a customized expression set builder available to its users.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

### processType

- **Type:** ExpsSetProcessType (enumeration of type string)
- **Required:** No
- **Description:** The process type that uses the expression set rule.

### resourceInitializationType

- **Type:** ResourceInitializationType (enumeration of type string)
- **Required:** No
- **Description:** Indicates whether the initial value of expression set variables and context tags is null or a default value.

### template

- **Type:** boolean
- **Required:** No
- **Description:** Defines whether an expression set is a template or not.

### type

- **Type:** ExpsSetType (enumeration of type string)
- **Required:** No
- **Description:** The type of the expression set definition.
- **Possible values:**
  - **Custom**
  - **IntelligentDecision** — (Available in API version 68.0 and later.)
  - **Standard**

### usageSubtype

- **Type:** ExpsSetUsageSubtype (enumeration of type string)
- **Required:** No
- **Description:** The subtype of the industry that's using the expression set definition. If no value is specified, the field defaults to null.

### versions

- **Type:** [ExpressionSetDefinitionVersion[]](#expressionsetdefinitionversion-type)
- **Required:** No
- **Description:** Represents an array of expression set version definitions in an expression set.

This array must contain at least one version.

## BusinessKnowledgeModel Type

Action that an expression set step runs.

## ExplainabilityMessageTemplateTokenMapping Type

### Fields

#### expressionSetMessageToken

- **Type:** string
- **Required:** Yes

#### resourceReference

- **Type:** string
- **Required:** Yes

## ExpressionSetAdvancedCondition Type

Represents an advanced condition step.

### Fields

#### conditionLogic

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### criteria

- **Type:** [ExpressionSetConditionCriteria[]](#expressionsetconditioncriteria-type)
- **Required:** No
- **Description:** Represents an array of criteria defined in the advanced condition.

#### errorMessage

- **Type:** string
- **Required:** No
- **Description:** An error message for a failed advanced condition.

#### resultParameter

- **Type:** string
- **Required:** No
- **Description:** An expression set definition version variable associated with the result of a step.

#### successMessage

- **Type:** string
- **Required:** No
- **Description:** A success message for a successful advanced condition.

## ExpressionSetAggregation Type

Represents an aggregation step.

### Fields

#### aggergatedParameter

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### aggregateFunction

- **Type:** ExpsSetAggregationFunction (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### expression

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## ExpressionSetAssignment Type

Represents an assignment step.

### Fields

#### assignedParameter

- **Type:** string
- **Required:** Yes

#### expression

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## ExpressionSetConditionCriteria Type

Represents a criterion defined in an advanced condition.

### Fields

#### operator

- **Type:** ExpsSetConditionOperator (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

#### sourceFieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### value

- **Type:** string
- **Required:** No
- **Description:** Specifies the condition of a criterion.

#### valueType

- **Type:** ExpsSetValueType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the type of value.

## ExpressionSetConditionExpression Type

Represents a condition in a condition step.

### Fields

#### errorMessage

- **Type:** string
- **Required:** No
- **Description:** An error message for a failed condition.

#### expression

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### resultParameter

- **Type:** string
- **Required:** No
- **Description:** The expression set definition version variable associated with the result of a step.

#### successMessage

- **Type:** string
- **Required:** No
- **Description:** A success message for a successful condition.

## ExpressionSetCustomElement Type

Represents a custom element in an expression set.

### Version

Introduced in API version 56.0.

### Fields

#### parameters

- **Type:** [ExpressionSetElementParameter[]](#expressionsetelementparameter-type)
- **Required:** No
- **Description:** Represents the list of parameters in the custom element.

## ExpressionSetDecisionTable Type

Represents a decision table or decision matrix in a step.

### Fields

#### decisionTableName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### mappings

- **Type:** [ExpressionSetElementParameter[]](#expressionsetelementparameter-type)
- **Required:** No
- **Description:** The mapping information between various parameters in an ExpressionSetDecisionTable.

#### type

- **Type:** string
- **Required:** Yes
- **Description:** Required.

## ExpressionSetDefinitionVersion Type

Represents a definition of an expression set version.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### decimalScale

- **Type:** int
- **Required:** No
- **Description:** Number of decimal places to be used in the results of calculation steps that involve context variables.

#### description

- **Type:** string
- **Required:** No
- **Description:** Describes the version of an expression set definition.

#### endDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date until which the expression set definition is available for use.

#### expressionSetDefinition

- **Type:** string
- **Required:** No
- **Description:** The full name of an expression set definition.

#### interfaceSourceType

- **Type:** ExpsSetInterfaceSourceType (enumeration of type string)
- **Required:** No
- **Description:** The interface source type designed by the consuming cloud that's making a customized expression set builder available to its users.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### processType

- **Type:** ExpsSetProcessType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** The process type that uses the expression set rule.

#### rank

- **Type:** int
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** The rank of the `Expression Set Definition Version`. When more than one enabled version matches an expression set call, and the start date time to end date time spans overlap, the version with the highest rank is chosen.

#### shouldShowExplExternally

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether the decision explanation is exposed to external users (`true`) or not (`false`). The default value is `false`.

#### startDate

- **Type:** dateTime
- **Required:** Yes
- **Description:** Required.

#### status

- **Type:** ExpsSetStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### steps

- **Type:** [ExpressionSetStep[]](#expressionsetstep-type)
- **Required:** No
- **Description:** Represents an array of steps created in an expression set version.

#### uiTier

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the API call originated from the design time builder or a package.

**note:** This field is for internal use only.

#### variables

- **Type:** [ExpressionSetVariable[]](#expressionsetvariable-type)
- **Required:** No
- **Description:** Represents an array of variables in an expression set version.

#### versionNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

## ExpressionSetElementParameter Type

Represents a parameter within a custom element of an expression set.

### Version

Introduced in API version 56.0.

### Fields

#### dataType

- **Type:** string
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Data type of the custom element parameter.

#### input

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether the custom element parameter is input (`true`) or not (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the custom element parameter.

#### output

- **Type:** boolean
- **Required:** Yes
- **Description:** Required.

Indicates whether the custom element parameter is output (`true`) or not (`false`).

#### type

- **Type:** ExpsSetValueType (enumeration of type string)
- **Required:** No
- **Description:** The type of custom element parameter.

Values are:
- **Possible values:**
  - **Formula**
  - **Literal**
  - **Lookup**
  - **Parameter**
  - **PickList**

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the expression set variable.

## ExpressionSetStep Type

Represents a step in an expression set version.

### Fields

#### actionType

- **Type:** BusinessKnowledgeModel (enumeration of type string)
- **Required:** No
- **Description:** Specifies the type of action this step executes.
- **Possible values:**
  - **AdvancedPromotionExecution** — (Available in API version 68.0 and later.)
  - **AiAcceleratorSubscriberChurnPrediction**
  - **ApexAction**
  - **ApexListAction** — (Available in API version 64.0 and later.)
  - **AssetDiscovery**
  - **AssignBadgeToMember**
  - **AssignParameterValues**
  - **AssignmentElement**
  - **AssignmentRuleCustomQueue** — (Available in API version 65.0 and later.)
  - **AssignmentRuleCustomUser** — (Available in API version 65.0 and later.)
  - **AteprlRecordCreator** — (Available in API version 65.0 and later.)
  - **AttributeAdjustmentMatrix**
  - **AttributeDiscount**
  - **AutomatedClaimsProcessingValidation**
  - **BaseRate**
  - **BindingObjectRateAdjustmentResolution** — (Available in API version 64.0 and later.)
  - **BindingObjectRateCardEntryResolution** — (Available in API version 64.0 and later.)
  - **BreAggregator**
  - **BreAggregatorAssignment**
  - **BreakdownLineMapping** — (Available in API version 64.0 and later.)
  - **BundleDiscount**
  - **CalculateQuantity** — (Available in API version 64.0 and later.)
  - **ChangeMemberTier**
  - **CheckMemberBadgeAssignment**
  - **CommercePricing** — (Available in API version 62.0 and later.)
  - **CommitmentAdjustment** — (Available in API version 65.0 and later.)
  - **ComplianceCheck**
  - **ComplianceControlLog** — (Available in API version 62.0 and later.)
  - **Constraint** — (Available in API version 64.0 and later.)
  - **CreditPoints**
  - **Crud**
  - **DebitPoints**
  - **DerivedPricing**
  - **DiscountDistributionService**
  - **DiscoverySettings** — (Available in API version 64.0 and later.)
  - **DynamicRulesExecutor** — (Available in API version 65.0 and later.)
  - **EvaluateCatalogDisqualification** — (Available in API version 68.0 and later.)
  - **EvaluateCatalogQualification** — (Available in API version 68.0 and later.)
  - **EvaluateCategoryDisqualification** — (Available in API version 62.0 and later.)
  - **EvaluateCategoryQualification** — (Available in API version 62.0 and later.)
  - **EvaluateDisqualification**
  - **EvaluateQualification**
  - **FormulaBasedPricing**
  - **FormulaBasedRating** — (Available in API version 62.0 and later.)
  - **GPMPromotionExecution** — (Available in API version 68.0 and later.)
  - **GetCustomerPromotionAttrValue** — (Available in API version 64.0 and later.)
  - **GetMemberAttributesValues**
  - **GetMemberPartnerLinkageStatus**
  - **GetMemberPointBalance**
  - **GetMemberPromotions**
  - **GetMemberTier**
  - **GetOutputsFromDecisionMatrix**
  - **GetOutputsFromDecisionTable**
  - **GetUserData**
  - **GroupingAndAggregatePricing**
  - **GroupingAndAggregateRating** — (Available in API version 62.0 and later.)
  - **IncreaseUsageForCumulativePromotion**
  - **IntegrationOrchestration**
  - **InterNodeDataCopy** — (Available in API version 67.0 and later.)
  - **IssueExtendedReward** — (Available in API version 64.0 and later.)
  - **IssueVoucher**
  - **ListGroup**
  - **ListGroupCalculation**
  - **ListPrice**
  - **ManualDiscount**
  - **ManualRatingDiscount** — (Available in API version 62.0 and later.)
  - **MapProduct**
  - **MinimumPrice** — (Available in API version 62.0 and later.)
  - **MultiRecipientProductQualification** — (Available in API version 64.0 and later.)
  - **NegotiatedBaseRate** — (Available in API version 64.0 and later.)
  - **NegotiatedRateCardEntryResolution** — (Available in API version 64.0 and later.)
  - **NegotiatedTierAdjustment** — (Available in API version 64.0 and later.)
  - **NegotiatedVolumeAdjustment** — (Available in API version 64.0 and later.)
  - **PennyPerfectPricingComputation** — (Available in API version 68.0 and later.)
  - **PredictiveAI** — (Available in API version 68.0 and later.)
  - **PriceAdjustmentMatrix**
  - **PriceGuidance** — (Available in API version 64.0 and later.)
  - **PriceRevision** — (Available in API version 65.0 and later.)
  - **PricingCalculationSchemaStep** — (Available in API version 68.0 and later.)
  - **PricingKeyType** — (Available in API version 68.0 and later.)
  - **PricingPropagation** — (Available in API version 65.0 and later.)
  - **PricingSearchStrategyStep** — (Available in API version 68.0 and later.)
  - **PricingSettings**
  - **PricingSpecification** — (Available in API version 68.0 and later.)
  - **PromotionExecution** — (Available in API version 65.0 and later.)
  - **PromotionsDiscount**
  - **Proration**
  - **RateAdjustmentByAttributeResolution** — (Available in API version 62.0 and later.)
  - **RateAdjustmentByTierResolution** — (Available in API version 62.0 and later.)
  - **RateAdjustmentMatrix** — (Available in API version 62.0 and later.)
  - **RateAssignment** — (Available in API version 62.0 and later.)
  - **RateCardEntryResolution** — (Available in API version 62.0 and later.)
  - **RateCardResolution** — (Available in API version 62.0 and later.)
  - **RatingAttributeDiscount**
  - **RatingBreakdownLineMapping** — (Available in API version 65.0 and later.)
  - **RatingRoundingValues** — (Available in API version 62.0 and later.)
  - **RatingSetting**
  - **RatingTierDiscount**
  - **RatingVolumeDiscount**
  - **RecordAction**
  - **RecordAlert**
  - **RedeemVoucher**
  - **RoundingValues**
  - **RuleFetch**
  - **RunFlow**
  - **RunProgramProcess**
  - **SampleBusinessElementWithContext**
  - **SampleCustomElementWithExpressionAndListFilter**
  - **SampleDynamicCustomElement**
  - **SampleJavaBasedTaxCalculatorCustomElement** — (Available in API version 68.0 and later.)
  - **SampleOrderLineNetPriceCustomElement** — (Available in API version 68.0 and later.)
  - **SampleSalesContextValidationJavaCustomElement** — (Available in API version 68.0 and later.)
  - **SampleSalesContextValidationJsCustomElement** — (Available in API version 68.0 and later.)
  - **SampleTaxCalculatorCustomElement** — (Available in API version 68.0 and later.)
  - **SendMail**
  - **StopPricing**
  - **StopRating** — (Available in API version 62.0 and later.)
  - **SubscriptionPricing**
  - **TermGpaCalculation** — (Available in API version 64.0 and later.)
  - **TermGpaReporting** — (Available in API version 64.0 and later.)
  - **TestCustomElement**
  - **UpdateCurrentValueForMemberAttribute**
  - **UpdateCustomerPromotionAttrValue** — (Available in API version 64.0 and later.)
  - **UpdatePointBalance**
  - **UpdateUsageForCumulativePromotion**
  - **UpsertRecord** — (Available in API version 64.0 and later.)
  - **VolumeDiscount**
  - **VolumeTierDiscount**

#### advancedCondition

- **Type:** [ExpressionSetAdvancedCondition](#expressionsetadvancedcondition-type)
- **Required:** No
- **Description:** Represents an advanced condition step.

#### aggregation

- **Type:** [ExpressionSetAggregation](#expressionsetaggregation-type)
- **Required:** No
- **Description:** Represents an aggregation step.

#### assignment

- **Type:** [ExpressionSetAssignment](#expressionsetassignment-type)
- **Required:** No
- **Description:** Represents an assignment step.

#### conditionExpression

- **Type:** [ExpressionSetConditionExpression](#expressionsetconditionexpression-type)
- **Required:** No
- **Description:** Represents a condition step.

#### customElement

- **Type:** [ExpressionSetCustomElement](#expressionsetcustomelement-type)
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Represents a custom element step that contains the input and output mappings.

#### decisionTable

- **Type:** [ExpressionSetDecisionTable](#expressionsetdecisiontable-type)
- **Required:** No
- **Description:** Represents a decision matrix or decision table step.

#### description

- **Type:** string
- **Required:** No
- **Description:** Describes an expression set definition version step.

#### failedExplainerTemplate

- **Type:** string
- **Required:** No
- **Description:** The explainability message template that’s used when the result type of a condition step in an expression set is Failed.

#### failedMessageTokenMappings

- **Type:** [ExplainabilityMessageTemplateTokenMapping[]](#explainabilitymessagetemplatetokenmapping-type)
- **Required:** No
- **Description:** List of the token resource mappings of the failed explainability message template.

Available in API version 59.0 and later.
- **Possible values:**
  - **expressionSetMessageToken**
  - **resourceReference**

#### hasNestedExplainability

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the step has nested explainability (

```
true
```

) or not (

```
false
```

).

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### noResultExplainerTemplate

- **Type:** string
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** The explainability message template that’s used when the result type of a condition step in an expression set is No Result.

#### noResultMessageTokenMappings

- **Type:** [ExplainabilityMessageTemplateTokenMapping[]](#explainabilitymessagetemplatetokenmapping-type)
- **Required:** No
- **Description:** List of the token resource mappings of the no result explainability message template.

Available in API version 59.0 and later.
- **Possible values:**
  - **expressionSetMessageToken**
  - **resourceReference**

#### parentStep

- **Type:** string
- **Required:** No
- **Description:** The name of the parent step in an expression set definition version that’s associated with a step.

#### passedExplainerTemplate

- **Type:** string
- **Required:** No
- **Description:** The explainability message template that’s used when the result type of a condition step in an expression set is Passed.

#### passedMessageTokenMappings

- **Type:** [ExplainabilityMessageTemplateTokenMapping[]](#explainabilitymessagetemplatetokenmapping-type)
- **Required:** No
- **Description:** List of the token resource mappings of the passed explainability message template.

Available in API version 59.0 and later.
- **Possible values:**
  - **expressionSetMessageToken**
  - **resourceReference**

#### resultIncluded

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the step output must be included in the expression result (true) or not (false).

#### sequenceNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required.

#### shouldExposeConditionDetails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the details of the condition are shown in the decision explanation.

#### shouldExposExecPathMsgOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the message in the explainability message template is exposed for only the branch path that was run.

#### shouldShowExplExternally

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the decision explanations are shown to external users.

#### stepType

- **Type:** ExpsSetStepType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### subExpression

- **Type:** [ExpressionSetSubExpression](#expressionsetsubexpression-type)
- **Required:** No
- **Description:** Represents a sub expression step.

## ExpressionSetSubExpression Type

Represents a sub expression in a step.

### Fields

#### expressionSet

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### mappings

- **Type:** [ExpressionSetElementParameter[]](#expressionsetelementparameter-type)
- **Required:** No
- **Description:** The mapping information between various parameters in an ExpressionSetDecisionTable.

## ExpressionSetVariable Type

Represents a definition of an expression set variable.

### Fields

#### collection

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a variable stores a collection of values (`true`) or not (`false`).

#### dataType

- **Type:** ExpsSetDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### decimalPlaces

- **Type:** int
- **Required:** No
- **Description:** The decimal digits in the currency, number, or percent data type for an expression set variable.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the variable used in an expression set.

#### fields

- **Type:** [ExpressionSetVariableField[]](#expressionsetvariablefield-type)
- **Required:** No
- **Description:** Represents an array of fields in an object that's used as a variable in an expression set.

#### input

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an expression set variable is used as an input (`true`) in an expression or not (`false`).

#### lookupName

- **Type:** string
- **Required:** No
- **Description:** The API name of a decision matrix, a decision table, or a sub expression.

#### lookupType

- **Type:** ExpsSetVariableLookupType (enumeration of type string)
- **Required:** No
- **Description:** The type of the lookup used in an expression set definition.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### objectName

- **Type:** string
- **Required:** No
- **Description:** The name of the sObject.

#### output

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an expression set variable is used as an output in an expression(`true`) or not (`false`).

#### parentContextNode

- **Type:** string
- **Required:** No
- **Description:** The name of the parent node in the standard context definition for the local context node or attribute.

#### parentLocalNodeName

- **Type:** string
- **Required:** No
- **Description:** The name of the parent local node for a local context node or attribute.

#### resultStep

- **Type:** string
- **Required:** No
- **Description:** The step that produces the expression set variable.

#### type

- **Type:** ExpsSetVariableType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### value

- **Type:** string
- **Required:** No
- **Description:** Represents a constant value or a formula.

## ExpressionSetVariableField Type

Represents a definition of a field in an object that's used as a variable in an expression set.

### Fields

#### dataType

- **Type:** ExpsSetDataType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

#### decimalPlaces

- **Type:** int
- **Required:** No
- **Description:** The decimal digits in the currency, number, or percent data type for an expression set variable.

#### fields

- **Type:** [ExpressionSetVariableField[]](#expressionsetvariablefield-type)
- **Required:** No
- **Description:** Represents an array of fields in an object that's used as a variable in an expression set.

#### lookupName

- **Type:** string
- **Required:** No
- **Description:** The API name of a decision matrix, a decision table, or a sub expression.

#### lookupType

- **Type:** ExpsSetVariableLookupType (enumeration of type string)
- **Required:** No
- **Description:** Required.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

#### objectName

- **Type:** string
- **Required:** No
- **Description:** The name of the sObject.

## ExpsSetProcessType Type

Process type of an expression set. The values you can use depend on the industry solution and the permission sets in the org.

## ExpsSetStepType Type

Type of a step in an expression set.

## ExpsSetType Type

Type of an expression set definition.

## ExpsSetUsageSubtype Type

Usage subtype of an expression set definition.

## Declarative Metadata Sample Definition

The following is an example of an ExpressionSetDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExpressionSetDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>ExpSetWithAllSteps</label>
    <processType>Bre</processType>
    <template>false</template>
    <description></description>
    <interfaceSourceType>Sample</interfaceSourceType>
    <executionScale>Low</executionScale>
    <versions>
        <fullName>ExpSetWithAllSteps_V1</fullName>
        <expressionSetDefinition>ExpSetWithAllSteps</expressionSetDefinition>
        <label>ExpSetWithAllSteps V1</label>
        <shouldShowExplExternally>false</shouldShowExplExternally>
        <startDate>2022-08-09T22:04:56.000Z</startDate>
        <endDate>2023-08-09T22:04:56.000Z</endDate>
        <status>Draft</status>
        <uiTier>false</uiTier>
        <rank>1</rank>
        <description>ExpSetWithAllSteps_V1</description>
        <steps>
            <description>Aggregate</description>
            <actionType>BreAggregator</actionType>
            <aggregation>
                <aggergatedParameter>result</aggergatedParameter>
                <aggregateFunction>Avg</aggregateFunction>
                <expression>AVG ( result )</expression>
            </aggregation>
            <label>Aggregate</label>
            <name>Aggregate</name>
            <resultIncluded>true</resultIncluded>
            <sequenceNumber>5</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <steps>
            <label>Branch</label>
            <name>Branch</name>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>4</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>Branch</stepType>
        </steps>
        <steps>
            <actionType>AssignParameterValues</actionType>
            <assignment>
                <assignedParameter>b</assignedParameter>
                <expression>SUM ( a , 10 )</expression>
            </assignment>
            <label>Calculation</label>
            <name>Calculation</name>
            <resultIncluded>true</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <steps>
            <actionType>AssignParameterValues</actionType>
            <assignment>
                <assignedParameter>result</assignedParameter>
                <expression>b * 100</expression>
            </assignment>
            <label>Calculation</label>
            <name>Calculation10</name>
            <parentStep>DefaultLane</parentStep>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <steps>
            <actionType>AssignParameterValues</actionType>
            <assignment>
                <assignedParameter>result</assignedParameter>
                <expression>b * 1</expression>
            </assignment>
            <label>Calculation</label>
            <name>Calculation3</name>
            <parentStep>Condition</parentStep>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <steps>
            <actionType>AssignParameterValues</actionType>
            <assignment>
                <assignedParameter>result</assignedParameter>
                <expression>SUM ( b , 10 )</expression>
            </assignment>
            <label>Calculation</label>
            <name>Calculation5</name>
            <parentStep>Condition4</parentStep>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <steps>
            <actionType>AssignParameterValues</actionType>
            <assignment>
                <assignedParameter>result</assignedParameter>
                <expression>b * 10</expression>
            </assignment>
            <label>Calculation</label>
            <name>Calculation8</name>
            <parentStep>Condition7</parentStep>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <steps>
            <conditionExpression>
                <successMessage>success</successMessage>
                <errorMessage>error</errorMessage>
                <expression>IS10 == b</expression>
                <resultParameter>condition_output__1</resultParameter>
            </conditionExpression>
            <label>Condition</label>
            <name>Condition</name>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>2</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>Condition</stepType>
        </steps>
        <steps>
            <advancedCondition>
                <successMessage>success</successMessage>
                <errorMessage>error</errorMessage>
                <conditionLogic>1</conditionLogic>
                <criteria>
                    <operator>Equals</operator>
                    <sequenceNumber>1</sequenceNumber>
                    <sourceFieldName>condition_output__1</sourceFieldName>
                    <value>true</value>
                    <valueType>Literal</valueType>
                </criteria>
                <resultParameter>condition_output__3</resultParameter>
            </advancedCondition>
            <label>Condition</label>
            <name>Condition4</name>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>3</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>AdvancedCondition</stepType>
        </steps>
        <steps>
            <conditionExpression>
                <expression>IS10 == b</expression>
                <resultParameter>condition_output__2</resultParameter>
            </conditionExpression>
            <label>Condition</label>
            <name>Condition7</name>
            <parentStep>Branch</parentStep>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>Condition</stepType>
        </steps>
        <steps>
            <label>Default Lane</label>
            <name>DefaultLane</name>
            <parentStep>Branch</parentStep>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>2</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>false</shouldShowExplExternally>
            <stepType>DefaultPath</stepType>
        </steps>
        <steps>
            <actionType>AssignParameterValues</actionType>
            <assignment>
                <assignedParameter>a</assignedParameter>
                <expression>3</expression>
            </assignment>
            <failedExplainerTemplate>CalculationFailure</failedExplainerTemplate>
            <failedMessageTokenMappings>
                <expressionSetMessageToken>y2</expressionSetMessageToken>
                <resourceReference>a</resourceReference>
            </failedMessageTokenMappings>
            <label>CalculationStepWithTokensAndMappings</label>
            <name>CalculationStepWithTokensAndMappings</name>
            <passedExplainerTemplate>CalculationSuccess</passedExplainerTemplate>
            <passedMessageTokenMappings>
                <expressionSetMessageToken>y1</expressionSetMessageToken>
                <resourceReference>a</resourceReference>
            </passedMessageTokenMappings>
            <resultIncluded>false</resultIncluded>
            <sequenceNumber>1</sequenceNumber>
            <shouldExposExecPathMsgOnly>true</shouldExposExecPathMsgOnly>
            <shouldExposeConditionDetails>false</shouldExposeConditionDetails>
            <shouldShowExplExternally>true</shouldShowExplExternally>
            <stepType>BusinessKnowledgeModel</stepType>
        </steps>
        <variables>
            <collection>false</collection>
            <dataType>Boolean</dataType>
            <description>condition_output__3</description>
            <input>false</input>
            <name>condition_output__3</name>
            <output>false</output>
            <resultStep>Condition4</resultStep>
            <type>Variable</type>
            <value>False</value>
        </variables>
        <variables>
            <collection>false</collection>
            <dataType>Numeric</dataType>
            <decimalPlaces>2</decimalPlaces>
            <description>a</description>
            <input>true</input>
            <name>a</name>
            <output>false</output>
            <type>Variable</type>
            <value>10</value>
        </variables>
        <variables>
            <collection>false</collection>
            <dataType>Boolean</dataType>
            <description>condition_output__1</description>
            <input>false</input>
            <name>condition_output__1</name>
            <output>false</output>
            <resultStep>Condition</resultStep>
            <type>Variable</type>
            <value>False</value>
        </variables>
        <variables>
            <collection>false</collection>
            <dataType>Boolean</dataType>
            <description>condition_output__2</description>
            <input>false</input>
            <name>condition_output__2</name>
            <output>false</output>
            <resultStep>Condition7</resultStep>
            <type>Variable</type>
            <value>False</value>
        </variables>
        <variables>
            <collection>false</collection>
            <dataType>Numeric</dataType>
            <decimalPlaces>2</decimalPlaces>
            <description>IS10</description>
            <input>false</input>
            <name>IS10</name>
            <output>false</output>
            <type>Constant</type>
            <value>10</value>
        </variables>
        <variables>
            <collection>false</collection>
            <dataType>Numeric</dataType>
            <decimalPlaces>2</decimalPlaces>
            <description>b</description>
            <input>false</input>
            <name>b</name>
            <output>true</output>
            <type>Variable</type>
        </variables>
        <variables>
            <collection>false</collection>
            <dataType>Numeric</dataType>
            <decimalPlaces>2</decimalPlaces>
            <description>result</description>
            <input>false</input>
            <name>result</name>
            <output>true</output>
            <type>Variable</type>
        </variables>
        <versionNumber>1</versionNumber>
    </versions>
</ExpressionSetDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>*</members>
		<name>ExpressionSetDefinition</name>
	</types>
	<version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

