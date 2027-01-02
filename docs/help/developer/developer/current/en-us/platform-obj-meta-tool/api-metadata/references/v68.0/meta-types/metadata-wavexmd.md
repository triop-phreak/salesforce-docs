---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bd2654da88195710e3e2567367aafe9b006f7c280340d5f4d07f609c8fd16ab
title: WaveXmd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-wavexmd.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-wavexmd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5df8d35460f8ab2f945b3163154780187faa93f48ba9fa191c26711dc00c630
products:
  - Salesforce Platform
---
# WaveXmd

Represents the WaveXmd object in the Analytics application.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

WaveXmd components have the suffix `.xmd` and are stored in the `wave` folder.

## Version

Introduced in API version 39.0.

## Fields

### application

- **Type:** string
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** The name of the Analytics application the XMD is associated with.

### dataset

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the dataset associated with this XMD.

### datasetConnector

- **Type:** string
- **Required:** No
- **Description:** The name of the connector source for the dataset.

### datasetFullyQualifiedName

- **Type:** string
- **Required:** No
- **Description:** Specifies the fully qualified name of the dataset version associated with this XMD.

### dates

- **Type:** [WaveXmdDate[]](#wavexmddate-type)
- **Required:** No
- **Description:** List of dates, with formatting information.

### dimensions

- **Type:** [WaveXmdDimension[]](#wavexmddimension-type)
- **Required:** No
- **Description:** List of dimensions, with formatting information.

### measures

- **Type:** [WaveXmdMeasure[]](#wavexmdmeasure-type)
- **Required:** No
- **Description:** List of measures, with formatting information.

### organizations

- **Type:** [WaveXmdOrganization[]](#wavexmdorganization-type)
- **Required:** No
- **Description:** List of organizations, for multi-organization support.

### origin

- **Type:** string
- **Required:** No
- **Description:** The origin of the dataset version.

### type

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The XMD type. Available in API version 43.0 and later.
- **Possible values:**
  - **System**
  - **User**
  - **Main**
  - **Asset**

### waveVisualization

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The visualization behavior for Analytics assets. Available in API version 43.0 and later.
- **Possible values:**
  - **dashboard**
  - **lens**

## WaveXmdDate Type

WaveXmdDate represents a date.

### Fields

#### alias

- **Type:** string
- **Required:** Yes
- **Description:** Required. Alias of the Date column.

#### compact

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the date is displayed in compact form (`true`) or not (`false`).

#### dateFieldDay

- **Type:** string
- **Required:** No
- **Description:** The day field.

#### dateFieldEpochDay

- **Type:** string
- **Required:** No
- **Description:** The epoch day field.

#### dateFieldEpochSecond

- **Type:** string
- **Required:** No
- **Description:** The epoch second field.

#### dateFieldFiscalMonth

- **Type:** string
- **Required:** No
- **Description:** The fiscal month field.

#### dateFieldFiscalQuarter

- **Type:** string
- **Required:** No
- **Description:** The fiscal quarter field.

#### dateFieldFiscalWeek

- **Type:** string
- **Required:** No
- **Description:** The fiscal week field.

#### dateFieldFiscalYear

- **Type:** string
- **Required:** No
- **Description:** The fiscal year field.

#### dateFieldFullYear

- **Type:** string
- **Required:** No
- **Description:** The full year field.

#### dateFieldHour

- **Type:** string
- **Required:** No
- **Description:** The hour field.

#### dateFieldMinute

- **Type:** string
- **Required:** No
- **Description:** The minute field.

#### dateFieldMonth

- **Type:** string
- **Required:** No
- **Description:** The month field.

#### dateFieldQuarter

- **Type:** string
- **Required:** No
- **Description:** The quarter field.

#### dateFieldSecond

- **Type:** string
- **Required:** No
- **Description:** The second field.

#### dateFieldWeek

- **Type:** string
- **Required:** No
- **Description:** The week field.

#### dateFieldYear

- **Type:** string
- **Required:** No
- **Description:** The year field.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the date column.

#### firstDayOfWeek

- **Type:** int
- **Required:** Yes
- **Description:** Required. Represents the first day of the week.

#### fiscalMonthOffset

- **Type:** int
- **Required:** Yes
- **Description:** Required. Offset number of months for the fiscal year in relation to the calendar year.

#### isYearEndFiscalYear

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the year end is the fiscal year (`true`) or not (`false`).

#### label

- **Type:** string
- **Required:** No
- **Description:** The label of the date column.

#### showInExplorer

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the date is displayed in the explorer (`true`) or not (`false`).

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

#### type

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of date.
- **Possible values:**
  - **Date** — A legacy date type. Available when the time zone isn’t enabled.
  - **DateOnly** — A date type without an associated time. Available when the time zone is enabled.
  - **DateTime** — A date type that contains both date and time parts. Available when the time zone is enabled.

## WaveXmdDimension Type

WaveXmdDimension represents a dimension.

### Fields

#### conditionalFormatting

- **Type:** [WaveXmdFormattingProperty[]](#wavexmdformattingproperty-type)
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** The conditional formatting property for the dimension.

#### customActions

- **Type:** [WaveXmdDimensionCustomAction[]](#wavexmddimensioncustomaction-type)
- **Required:** No
- **Description:** Custom actions linked to this dimension.

#### customActionsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the dimension has custom actions enabled (`true`) or not (`false`).

#### dateFormat

- **Type:** string
- **Required:** No
- **Description:** The format used for a date that is a dimension.

#### defaultAction

- **Type:** string
- **Required:** No
- **Description:** The default action assigned to a dimension. An action for a dimension can be `openSfdcRecord`, `openActionsMenu`, `none`, or a valid API name with dot notation like `Global.LogACall` or `FeedItem.Post`.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the dimension.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field name of the dimension (used in queries).

#### fullyQualifiedName

- **Type:** string
- **Required:** No
- **Description:** The fully qualified name of the dimension.

#### imageTemplate

- **Type:** string
- **Required:** No
- **Description:** The image template.

#### isDerived

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the dimension is derived (`true`) or not (`false`).

#### isMultiValue

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the dimension is multi-value (`true`) or not (`false`).

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the dimension.

#### linkTemplate

- **Type:** string
- **Required:** No
- **Description:** The template for formatting a link.

#### linkTemplateEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the dimension has link templates enabled (`true`) or not (`false`).

#### linkTooltip

- **Type:** string
- **Required:** No
- **Description:** The tooltip to be displayed for links.

#### members

- **Type:** [WaveXmdDimensionMember[]](#wavexmddimensionmember-type)
- **Required:** No
- **Description:** The member overrides for a dimension.

#### origin

- **Type:** string
- **Required:** No
- **Description:** The origin of this dimension.

#### recordDisplayFields

- **Type:** [WaveXmdRecordDisplayLookup[]](#wavexmdrecorddisplaylookup-type)
- **Required:** No
- **Description:** Ordered list of dimensions. The list defines the default order in which to display the dimensions in the user interface.

#### recordIdField

- **Type:** string
- **Required:** No
- **Description:** The record ID for this dimension.

#### recordOrganizationIdField

- **Type:** string
- **Required:** No
- **Description:** The record organization ID for this dimension.

#### salesforceActions

- **Type:** [WaveXmdDimensionSalesforceAction[]](#wavexmddimensionsalesforceaction-type)
- **Required:** No
- **Description:** Salesforce actions linked to this dimension.

#### salesforceActionsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the dimension has Salesforce actions enabled (`true`) or not (`false`).

#### showDetailsDefaultFieldIndex

- **Type:** int
- **Required:** No
- **Description:** Default order in which to show the dimensions in the user interface.

#### showInExplorer

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the dimension is displayed in the explorer (`true`) or not (`false`).

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## WaveXmdDimensionCustomAction Type

WaveXmdDimensionCustomAction represents a custom action in a dimension.

### Fields

#### customActionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of this custom action.

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the action is enabled for a specific dimension (`true`) or not (`false`).

#### icon

- **Type:** string
- **Required:** No
- **Description:** The icon for the action.

#### method

- **Type:** string
- **Required:** No
- **Description:** The method for the action.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

#### target

- **Type:** string
- **Required:** No
- **Description:** The target for the action.

#### tooltip

- **Type:** string
- **Required:** No
- **Description:** The tooltip for the action.

#### url

- **Type:** string
- **Required:** No
- **Description:** The URL for the action.

## WaveXmdDimensionMember Type

WaveXmdDimensionMember represents a dimension.

### Fields

#### color

- **Type:** string
- **Required:** No
- **Description:** The color for the member.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the member.

**note:** Multi-line text isn't supported

#### member

- **Type:** string
- **Required:** Yes
- **Description:** Required. The member value.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## WaveXmdDimensionSalesforceAction Type

WaveXmdDimensionSalesforceAction represents an action in a dimension.

### Fields

#### enabled

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the action is enabled for a specific dimension (`true`) or not (`false`).

#### salesforceActionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the action.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## WaveXmdFormattingBin Type

WaveXmdFormatttingBin represents an XMD formatting bin for conditional formatting.

### Fields

#### bin

- **Type:** string
- **Required:** Yes
- **Description:** Required. The formatting bin.

#### formatValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. The format value for the bin.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the bin.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## WaveXmdFormattingPredicate Type

WaveXmdFormattingPredicate represents an XMD formatting predicate for conditional formatting.

### Fields

#### formatValue

- **Type:** string
- **Required:** Yes
- **Description:** Required. The format value for the predicate.

#### operator

- **Type:** string
- **Required:** Yes
- **Description:** Required. The operator for the predicate.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The value for the predicate.

## WaveXmdFormattingProperty Type

WaveXmdFormattingProperty represents an XMD formatting property for conditional formatting.

### Fields

#### formattingBins

- **Type:** [WaveXmdFormattingBin[]](#wavexmdformattingbin-type)
- **Required:** No
- **Description:** The formatting bins for this property.

#### formattingPredicates

- **Type:** [WaveXmdFormattingPredicate[]](#wavexmdformattingpredicate-type)
- **Required:** No
- **Description:** The formatting predicates for this property.

#### property

- **Type:** string
- **Required:** Yes
- **Description:** Required. The property name.

#### referenceField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The reference field for this property.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

#### type

- **Type:** string
- **Required:** Yes
- **Description:** Required. The property type.

## WaveXmdMeasure Type

WaveXmdMeasure represents a measure.

### Fields

#### conditionalFormatting

- **Type:** [WaveXmdFormattingProperty[]](#wavexmdformattingproperty-type)
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** The conditional formatting for the measure.

#### currencies

- **Type:** [WaveXmdMeasure[]](#wavexmdmeasure-type)
- **Required:** No
- **Description:** The list of currency formats for multiple currencies. Use this field to set the format for each currency used in the dataset.

#### currencyCode

- **Type:** string
- **Required:** No
- **Description:** The default currency code for the dataset.

#### dateFormat

- **Type:** string
- **Required:** No
- **Description:** The format used for a date that is a measure.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the measure.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field name of the measure (used in queries).

#### formatCustomFormat

- **Type:** string
- **Required:** No
- **Description:** The original (XMD 1.1) format array as a single string.

#### formatDecimalDigits

- **Type:** int
- **Required:** No
- **Description:** The number of digits displayed after the decimal place.

#### formatDecimalSeparator

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** The custom separator for the decimal place.

#### formatIsNegativeParens

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to display negative numbers with parentheses, rather than a minus sign (`true`) or not (`false`).

#### formatPrefix

- **Type:** string
- **Required:** No
- **Description:** The prefix placed before the field value.

#### formatSuffix

- **Type:** string
- **Required:** No
- **Description:** The suffix placed after the field value.

#### formatThousandsSeparator

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** The custom separator for the thousands place.

#### formatUnit

- **Type:** string
- **Required:** No
- **Description:** The unit string for the measure. For example, '`cm`'.

#### formatUnitMultiplier

- **Type:** double
- **Required:** No
- **Description:** The multiplier for the unit.

#### fullyQualifiedName

- **Type:** string
- **Required:** No
- **Description:** The fully qualified name of the measure.

#### isDerived

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the measure is derived (`true`) or not (`false`).

#### isMultiCurrency

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether multiple currencies are available for this dataset (`true`) or not (`false`).

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the measure.

#### origin

- **Type:** string
- **Required:** No
- **Description:** The origin of the measure.

#### showDetailsDefaultFieldIndex

- **Type:** int
- **Required:** No
- **Description:** Default order in which to show the measures in the user interface.

#### showInExplorer

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the measure is displayed in the explorer (`true`) or not (`false`).

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## WaveXmdOrganization Type

WaveXmdOrganization represents a Salesforce organization.

### Fields

#### instanceUrl

- **Type:** string
- **Required:** Yes
- **Description:** Required. The instance URL for the organization.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the organization.

#### organizationIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the organization.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## WaveXmdRecordDisplayLookup Type

WaveXmdDimensionRecordDisplayLookup represents a record display field.

### Fields

#### recordDisplayField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field to display.

#### sortIndex

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value the system assigns to indicate where the item appears in a list.

## Declarative Metadata Sample Definition

The following is an example of a WaveXmd component for an Asset XMD belonging to a dashboard.

```
<WaveXmd>
    <dataset xsi:nil="true"/>
    <dimesions>
        <conditionalFormatting>
            <formattingBins>
                <bin>*</bin>
                <formatValue>#FFFFFF</formatValue>
                <label xsi:nil="true"/>
                <sortIndex>0</sortIndex>
            </formattingBins>
            <formattingBins>
                <bin>0</bin>
                <formatValue>#000000</formatValue>
                <label xsi:nil="true"/>
                <sortIndex>1</sortIndex>
            </formattingBins>
            <property>chartColor</property>
            <referenceField>count</referenceField>
            <sortIndex xsi:nil="true"/>
            <type>multiple</type>
        </conditionalFormatting>
        <field>all_1.ALL</field>
        <isDerived>false</isDerived>
        <sortIndex>0</sortIndex>
    </dimensions>
    <measures>
        <conditionalFormatting>
            <formattingBins>
                <bin>*</bin>
                <formatValue>#FFFFFF</formatValue>
                <label xsi:nil="true"/>
                <sortIndex>0</sortIndex>
            </formattingBins>
            <formattingBins>
                <bin>0</bin>
                <formatValue>#000000</formatValue>
                <label xsi:nil="true"/>
                <sortIndex>1</sortIndex>
            </formattingBins>
            <property>chartColor</property>
            <referenceField>count</referenceField>
            <sortIndex xsi:nil="true"/>
            <type>multiple</type>
        </conditionalFormatting>
        <field>all_1.count</field>
        <formatCustomFormat>[&quot;#,###.##%&quot;,1]</formatCustomFormat>
        <isDerived>false</isDerived>
        <sortIndex>0</sortIndex>
    </measures>
    <type>Asset</type>
    <waveVisualization>dashboard</waveVisualization>
</WaveXmd>
```

