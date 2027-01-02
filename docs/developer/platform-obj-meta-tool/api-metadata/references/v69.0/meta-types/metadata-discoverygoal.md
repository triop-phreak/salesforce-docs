---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b0cc32f432f17a8f51e39d99bed7474cce76920be769307436ece6d44d88ba0
title: DiscoveryGoal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-discoverygoal.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-discoverygoal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b0d8d445d3c29c27023e9e1bb299b71396a74a9e46bc1fedd00257fed56bd47
products:
  - Salesforce Platform
---

# DiscoveryGoal

Represents the metadata associated with an Einstein Discovery prediction definition.

A prediction definition is a container object in Einstein Discovery that is associated with one or more deployed models. If a prediction definition contains multiple models, then each model produces predictions for a different segment of the data. A prediction definition can contain up to ten active models. In Package Manager, this type is listed as "Discovery Prediction".

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

A DiscoveryGoal is stored in the `discovery` folder. DiscoveryGoals have a `.goal` file suffix. Here is a sample `package.xml` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>employees_Tenure</members>
        <name>DiscoveryGoal</name>
    </types>
    <version>53.0</version>
</Package>
```

## Version

DiscoveryGoals are available in API version 51.0 and later.

## Fields

### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the prediction definition is active (True) or not (False).

### deployedModels

- **Type:** [DiscoveryDeployedModel[]](#discoverydeployedmodel-type)
- **Required:** No
- **Description:** One or more deployed models associated with this prediction definition.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Name of the prediction definition.

### modelCards

- **Type:** [DiscoveryModelCard[]](#discoverymodelcard-type)
- **Required:** No
- **Description:** Model card for this prediction definition.

### outcome

- **Type:** [DiscoveryGoalOutcome](#discoverygoaloutcome-type)
- **Required:** Yes
- **Description:** Outcome variable of this prediction definition.

### predictionType

- **Type:** [DiscoveryPredictionType (enumeration of type string)](#discoverypredictiontype-type)
- **Required:** Yes
- **Description:** Type of prediction: `Regression`, `Classification`, or `Unknown`.

### pushbackField

- **Type:** string
- **Required:** No
- **Description:** Automated writeback field for predictions. A custom field on the Salesforce object specified in `subscribedEntity`.

**note:** Removing a pushback field from the goal metadata causes the field to be deleted from the Salesforce object as well.

### pushbackType

- **Type:** [DiscoveryPushbackType (enumeration of type string)](#discoverypushbacktype-type)
- **Required:** No
- **Description:** Type of writeback field for predictions.

### subscribedEntity

- **Type:** string
- **Required:** No
- **Description:** Salesforce object associated with this model.

### terminalStateFilters

- **Type:** [DiscoveryFilter[]](#discoveryfilter-type)
- **Required:** No
- **Description:** If specified, one or more filter expressions that define the conditions under which an observation has attained its terminal state (the actual outcome has been reached). For performance monitoring, Einstein Discovery determines model accuracy by comparing a model’s predicted outcomes with actual (observed) outcomes.

## DiscoveryCustomPrescribableFieldDefinition Type

Represents a field definition in custom improvement text.

### Fields

#### filters

- **Type:** [DiscoveryFilter[]](#discoveryfilter-type)
- **Required:** No
- **Description:** Represents one or more filters associated with custom improvement text.

#### template

- **Type:** string
- **Required:** No
- **Description:** If specified, represents the user-provided template from which the custom text is computed. If not specified, then the default text is used.

## DiscoveryDeployedModel Type

Represents a model deployed in Salesforce.

### Fields

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates whether the deployed model is active (True) or inactive (False).

#### aiModel

- **Type:** string
- **Required:** Yes
- **Description:** Full name of the DiscoveryAIModel being deployed.

#### classificationThreshold

- **Type:** double
- **Required:** No
- **Description:** Threshold value. Applies only to binary classification models. For regression models, this is null.

#### fieldMappings

- **Type:** [DiscoveryFieldMap[]](#discoveryfieldmap-type)
- **Required:** No
- **Description:** One or more mappings between model variables and either fields (in Salesforce objects) or columns (in CRM Analytics datasets).

#### filters

- **Type:** [DiscoveryFilter[]](#discoveryfilter-type)
- **Required:** No
- **Description:** If specified, one or more segmentation filters for the deployed model. When making a prediction, the first model that has filters matching a specific input row will be used to make the prediction. No filters indicates that the model matches all input rows.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Label for the deployed model. Appears in Model Manager.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Name of the deployed model.

#### prescribableFields

- **Type:** [DiscoveryPrescribableField[]](#discoveryprescribablefield-type)
- **Required:** No
- **Description:** Actionable fields associated with improvements.

## DiscoveryFieldMap Type

Represents a mapping between model variables and field values.

### Fields

#### mappedField

- **Type:** string
- **Required:** Yes
- **Description:** Field in a Salesforce object or column in a CRM Analytics dataset.

#### modelField

- **Type:** string
- **Required:** Yes
- **Description:** Model variable.

#### sobjectFieldJoinKey

- **Type:** string
- **Required:** No
- **Description:** Join key for a Salesforce object. Null if `sourceType` is `AnalyticsDatasetField`.

#### source

- **Type:** string
- **Required:** No
- **Description:** If the mapping is to a CRM Analytics dataset, this is the name of the dataset. Otherwise, null.

#### sourceFieldJoinKey

- **Type:** string
- **Required:** No
- **Description:** If the mapping is to a CRM Analytics dataset, this is the lookup column on that dataset used to perform the join. Otherwise, null.

#### sourceType

- **Type:** [DiscoveryFieldMapSourceType (enumeration of type string)](#discoveryfieldmapsourcetype-type)
- **Required:** Yes
- **Description:** Data source type for field mapping.

## DiscoveryFieldMapSourceType Type

Represents the data source type for field mapping: `SalesforceField` or `AnalyticsDatasetField`.

## DiscoveryFilter Type

Represents a field filter.

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Name of the field to filter.

#### operator

- **Type:** [DiscoveryFilterOperator (enumeration of type string)](#discoveryfilteroperator-type)
- **Required:** Yes
- **Description:** Operator used to calculate the filter.

#### type

- **Type:** [DiscoveryFilterFieldType (enumeration of type string)](#discoveryfilterfieldtype-type)
- **Required:** No
- **Description:** Type of filter value.

#### values

- **Type:** [DiscoveryFilterValue[]](#discoveryfiltervalue-type)
- **Required:** No
- **Description:** One or more values selected for the filter.

## DiscoveryFilterFieldType Type

Represents the data type of the filter field.

## DiscoveryFilterOperator Type

Represents a filter operator.

## DiscoveryFilterValue Type

Represents a filter value.

### Fields

#### type

- **Type:** [DiscoveryFilterValueType (enumeration of type string)](#discoveryfiltervaluetype-type)
- **Required:** Yes
- **Description:** Type of filter value.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Value.

## DiscoveryFilterValueType Type

Represents the type of filter value.

## DiscoveryGoalOutcome Type

Represents the outcome variable of the model.

### Fields

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Name of the outcome variable.

#### fieldLabel

- **Type:** string
- **Required:** Yes
- **Description:** Label for the outcome variable.

#### goal

- **Type:** [DiscoveryOutcomeGoal (enumeration of type string)](#discoveryoutcomegoal-type)
- **Required:** Yes
- **Description:** Goal for the outcome variable.

#### mappedField

- **Type:** string
- **Required:** No
- **Description:** Mapped field.

## DiscoveryModelCard Type

Represents a model card associated with an Einstein Discovery prediction definition.

### Fields

#### contactEmail

- **Type:** string
- **Required:** No
- **Description:** Contact email for this model card.

#### contactName

- **Type:** string
- **Required:** No
- **Description:** Contact name for this model card.

#### label

- **Type:** string
- **Required:** No
- **Description:** Title for this model card.

#### sections

- **Type:** string
- **Required:** No
- **Description:** Sections in the model card.

## DiscoveryOutcomeGoal Type

Represents the goal for an outcome.

## DiscoveryPredictionType Type

Represents the prediction type for a model.

## DiscoveryPrescribableField Type

Represents custom improvement text.

### Fields

#### customDefinitions

- **Type:** [DiscoveryCustomPrescribableFieldDefinition[]](#discoverycustomprescribablefielddefinition-type)
- **Required:** No
- **Description:** One or more strings for custom improvement text. Uses the default improvement text if none are specified.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Name of the model field that is actionable.

## DiscoveryPushbackType Type

Represents the type of writeback field. Must be set to `AiRecordInsight`.

## Declarative Metadata Sample Definitions

Here is a sample DiscoveryGoal:

```
<?xml version="1.0" encoding="UTF-8"?>
<DiscoveryGoal xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
   <active>true</active>
   <deployedModels>
      <active>true</active>
      <aiModel>Maximize_Tenure</aiModel>
      <fieldMappings>
         <mappedField>Opportunity.Amount</mappedField>
         <modelField>PTO</modelField>
         <sourceType>SalesforceField</sourceType>
      </fieldMappings>
      <fieldMappings>
         <mappedField>Opportunity.ExpectedRevenue</mappedField>
         <modelField>Salary</modelField>
         <sourceType>SalesforceField</sourceType>
      </fieldMappings>
      <fieldMappings>
         <mappedField>Level</mappedField>
         <modelField>Level</modelField>
         <sobjectFieldJoinKey>Opportunity.Name</sobjectFieldJoinKey>
         <source>employees</source>
         <sourceFieldJoinKey>Name</sourceFieldJoinKey>
         <sourceType>AnalyticsDatasetField</sourceType>
      </fieldMappings>
      <fieldMappings>
         <mappedField>Opportunity.StageName</mappedField>
         <modelField>Field</modelField>
         <sourceType>SalesforceField</sourceType>
      </fieldMappings>
      <filters>
         <field>Opportunity.StageName</field>
         <operator>Equal</operator>
         <values>
            <type>Constant</type>
            <value>Qualification</value>
         </values>
      </filters>
      <label>employees</label>
      <name>employees</name>
      <prescribableFields>
         <customDefinitions>
           <filters>
              <field>Salary</field>
              <operator>LessThan</operator>
              <type>Number</type>
              <values>
                 <type>PlaceHolder</type>
                 <value>[value_low]</value>
              </values>
           </filters>
           <template>Increase [field_name] by [diff]</template>
         </customDefinitions>
         <customDefinitions>
            <filters>
               <field>Salary</field>
               <operator>GreaterThan</operator>
               <type>Number</type>
               <values>
                   <type>PlaceHolder</type>
                   <value>[value_low]</value>
                </values>
             </filters>
             <template xsi:nil="true"/>
          </customDefinitions>
          <name>Salary</name>
      </prescribableFields>
      <prescribableFields>
          <customDefinitions>
             <filters>
                <field>Level</field>
                <operator>LessThan</operator>
                <type>Number</type>
                <values>
                   <type>PlaceHolder</type>
                   <value>[value_low]</value>
                </values>
            </filters>
            <template xsi:nil="true"/>
          </customDefinitions>
          <customDefinitions>
             <filters>
                <field>Level</field>
                <operator>GreaterThan</operator>
                <type>Number</type>
                <values>
                   <type>PlaceHolder</type>
                   <value>[value_low]</value>
                 </values>
              </filters>
              <template xsi:nil="true"/>
          </customDefinitions>
          <name>Level</name>
      </prescribableFields>
      <prescribableFields>
         <name>Field</name>
      </prescribableFields>
   </deployedModels>
   <label>employees_Tenure</label>
   <outcome>
      <field>Tenure</field>
      <fieldLabel>Tenure</fieldLabel>
      <goal>Maximize</goal>
      <mappedField>Opportunity.Amount</mappedField>
   </outcome>
   <predictionType>Regression</predictionType>
   <pushbackField>My_Pushback_Field__c</pushbackField>
   <subscribedEntity>Opportunity</subscribedEntity>
   <terminalStateFilters>
      <field>Opportunity.Amount</field>
      <operator>GreaterThan</operator>
      <values>
         <type>Constant</type>
         <value>5</value>
      </values>
   </terminalStateFilters>
   <terminalStateFilters>
      <field>Opportunity.Amount</field>
      <operator>LessThan</operator>
      <values>
         <type>Constant</type>
         <value>10</value>
      </values>
   </terminalStateFilters>
</DiscoveryGoal>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

