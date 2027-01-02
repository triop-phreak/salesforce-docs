---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe26d08c118f0ec8a479e999e5d487c20d9f8187822cabef92b4dec29c8f2b51
title: AnalyticsDashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-analyticsdashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-analyticsdashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78b04cab3b115485da8392787a95c0a1e079f980b8c2489861a9e5b653e81c54
products:
  - Salesforce Platform
---

# AnalyticsDashboard

Represents a Tableau Next dashboard.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AnalyticsDashboard components have the suffix `.uadash` and are stored in the `analyticsDashboards` folder.

## Version

Introduced in API version 64.0.

## Limits

| Definition | Limit |
| --- | --- |
| The maximum number of AnalyticsDashboard components in a single deploy operation. | 50 |
| The maximum number of AnalyticsDashboard components in a single retrieve operation. | 100 |
| The maximum number of AnalyticsDashboard components across all deploy operations in a 24-hour window. | 100 |
| The maximum number of AnalyticsDashboard components across all retrieve operations in a 24-hour window. | 200 |

## Fields

### analyticsWorkspace

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The Tableau Next workspace the dashboard belongs to.

### backgroundSource

- **Type:** string
- **Required:** No
- **Description:** The source for the dashboard background.

### customConfig

- **Type:** string
- **Required:** No
- **Description:** A custom configuration for the dashboard.

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the dashboard.

### lastDraftModifiedDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date the dashboard draft was last modified.

### lastPublishedDate

- **Type:** dateTime
- **Required:** No
- **Description:** The date the dashboard was last published.

### layouts

- **Type:** [AnalyticsDashboardLayout[]](#analyticsdashboardlayout-type)
- **Required:** No
- **Description:** The layouts for the dashboard. A dashboard has 0 or more layouts.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the dashboard.

### style

- **Type:** string
- **Required:** No
- **Description:** The style of the dashboard. This is a JSON string.

Example:

```
{"widgetStyle":{"backgroundColor":"#ffffff","borderEdges":[],"borderColor":"#cccccc","borderWidth":1,"borderRadius":0}}
```

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** If the dashboard was created from a template, the name of the source dashboard in the template.

### templateSource

- **Type:** string
- **Required:** No
- **Description:** If the dashboard was created from a template, the name of the source template.

### type

- **Type:** AnalyticsDashboardType (enumeration of type string)
- **Required:** No

### version

- **Type:** double
- **Required:** No
- **Description:** The API version of the dashboard.

### widgets

- **Type:** [AnalyticsDashboardWidget[]](#analyticsdashboardwidget-type)
- **Required:** No
- **Description:** A list of widgets in the dashboard. A dashboard has 0 or more widgets.

### workspaceAssetRelationships

- **Type:** [AnalyticsWorkspaceAsset[]](./metadata-analyticsworkspace.md#analyticsworkspaceasset-type)
- **Required:** No
- **Description:** A list of analytics assets in the workspace this dashboard is associated with. A dashboard has 0 or more workspace asset relationships.

## AnalyticsAssetAction Type

Represents an action for a Tableau Next asset.

### Fields

#### actionType

- **Type:** AnalyticsActionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The action type.

Values are:
- **Possible values:**
  - **filter**
  - **flow**
  - **navigate**
  - **parameter**
  - **recordaction**

#### analyticsAssetVersion

- **Type:** string
- **Required:** No
- **Description:** Optional.

The version of the Analytics asset the action is associated with.

#### eventType

- **Type:** AnalyticsActionEventType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The action event type.

Values are:
- **Possible values:**
  - **click**
  - **select**

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameter for the action. This is a JSON string.

Example:

```
{"destination":{"type":"url","target":"www.salesforce.com"}}
```

#### version

- **Type:** double
- **Required:** No
- **Description:** The API version of the action.

## AnalyticsButtonWidgetDef Type

Represents a button widget definition for a Tableau Next dashboard.

### Fields

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the button widget. This is a JSON String.

Example:

```
{"text":"Button","alignmentX":"center","alignmentY":"center","fontSize":16}
```

## AnalyticsContainerWidgetDef Type

Represents a container widget definition for a Tableau Next dashboard.

### Fields

#### backgroundSource

- **Type:** string
- **Required:** No

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the container widget. This is a JSON String.

Example:

```
{"widgetStyle":{"backgroundColor":"#1295FF","borderEdges":[]}}
```

## AnalyticsDashboardLayout Type

Represents a layout for a Tableau Next dashboard. A dashboard can have multiple layouts, like Desktop and Mobile.

### Fields

#### analyticsDashboard

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the dashboard the layout is associated with.

#### analyticsDashboardVersion

- **Type:** string
- **Required:** No
- **Description:** The version of the dashboard the layout is associated with.

#### columnCount

- **Type:** string
- **Required:** No
- **Description:** The number of columns in the layout.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the layout.

#### layoutName

- **Type:** string
- **Required:** No
- **Description:** The name of the layout.

#### maxWidth

- **Type:** string
- **Required:** No
- **Description:** The max width of the layout, in pixels.

#### minWidth

- **Type:** string
- **Required:** No

#### pages

- **Type:** [AnalyticsDashboardPage[]](#analyticsdashboardpage-type)
- **Required:** No
- **Description:** The pages to display for this dashboard layout. A layout has 0 or more pages.

#### rowHeight

- **Type:** string
- **Required:** No
- **Description:** The row height for layout rows.

#### style

- **Type:** string
- **Required:** No
- **Description:** The style for the layout. This is a JSON string.

Example:

```
{"backgroundColor":"#ffffff","gutterColor":"#f3f3f3","cellSpacingX":8,"cellSpacingY":8
```

#### version

- **Type:** double
- **Required:** No
- **Description:** The API version of the dashboard layout.

## AnalyticsDashboardPage Type

Represents a page in a Tableau Next dashboard.

### Fields

#### index

- **Type:** int
- **Required:** No
- **Description:** The index of the page in the dashboard. An index of `0` is the first page of the dashboard. No index is required if there is only the default page of the dashboard.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the dashboard page.

#### pageName

- **Type:** string
- **Required:** No
- **Description:** The generated unique ID for the dashboard page.

#### pageWidgets

- **Type:** [AnalyticsDashPageWidget[]](#analyticsdashpagewidget-type)
- **Required:** No
- **Description:** A list of dashboard page widgets. A page has 0 or more page widgets.

## AnalyticsDashboardWidget Type

Represents a widget on a Tableau Next dashboard.

### Fields

#### analyticsDashboard

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the dashboard the widget is associated with.

#### analyticsDashboardVersion

- **Type:** string
- **Required:** No

#### buttonWidgetDefs

- **Type:** [AnalyticsButtonWidgetDef[]](#analyticsbuttonwidgetdef-type)
- **Required:** No
- **Description:** A list of button widget type definitions. A dashboard has 0 or more button widgets. Required if button widget are defined.

#### containerWidgetDefs

- **Type:** [AnalyticsContainerWidgetDef[]](#analyticscontainerwidgetdef-type)
- **Required:** No
- **Description:** A list of container widget type definitions. A dashboard has 0 or more container widgets. Required if container widgets are defined.

#### dynamicTokens

- **Type:** [AnlytDshbrdWdgtDynamicTkn[]](#anlytdshbrdwdgtdynamictkn-type)
- **Required:** No
- **Description:** A list of dynamic widget tokens. A dashboard has 0 or more dynamic tokens.

#### filterWidgetDefs

- **Type:** [AnalyticsFilterWidgetDef[]](#analyticsfilterwidgetdef-type)
- **Required:** No
- **Description:** A list of filter widget type definitions. A dashboard has 0 or more filter widgets. Required if filter widgets are defined.

#### imageWidgetDefs

- **Type:** [AnalyticsImageWidgetDef[]](#analyticsimagewidgetdef-type)
- **Required:** No
- **Description:** A list of image widget type definitions. A dashboard has 0 or more image widgets. Required if image widgets are defined.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the widget.

#### metricWidgetDefs

- **Type:** [AnalyticsMetricWidgetDef[]](#analyticsmetricwidgetdef-type)
- **Required:** No
- **Description:** A list of metric widget type defintions. A dashboard has 0 or more metric widgets. Required if metric widget are defined.

#### navigationWidgetDefs

- **Type:** [AnalyticsNavWidgetDef[]](#analyticsnavwidgetdef-type)
- **Required:** No
- **Description:** A list of navigation widget type definitions. A dashboard has 0 or more navigation widgets. Required if navigation widgets are defined.

#### parameterWidgetDefs

- **Type:** [AnalyticsParamWidgetDef[]](#analyticsparamwidgetdef-type)
- **Required:** No
- **Description:** A list of parameter widget type defintions. A dashboard has 0 or more parameter widgets. Required for parameter widgets are defined.

#### textWidgetDefs

- **Type:** [AnalyticsTextWidgetDef[]](#analyticstextwidgetdef-type)
- **Required:** No
- **Description:** TA list of text widget type definitions. A dashboard has 0 or more text widgets. Required if text widgets are defined.

#### type

- **Type:** AnalyticsWidgetType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The widget type.

Values are:
- **Possible values:**
  - **button**
  - **container**
  - **extension**
  - **filter**
  - **image**
  - **metric**
  - **parameter**
  - **navigation**
  - **text**
  - **summary**
  - **visualization**

#### vizWidgetDefs

- **Type:** [AnalyticsVizWidgetDef[]](#analyticsvizwidgetdef-type)
- **Required:** No
- **Description:** A list of visualization widget type definitions. A dashboard has 0 or more visualization widgets. Required if visualization widgets are defined.

#### widgetActions

- **Type:** [AnalyticsAssetAction[]](#analyticsassetaction-type)
- **Required:** No
- **Description:** The actions for the widget. A widget has 0 or more text widgets.

#### widgetName

- **Type:** string
- **Required:** No
- **Description:** The API name of the widget. Use this for the `analyticsDashboardWidget` value in `AnalyticsDashPageWidget`.

## AnalyticsDashPageWidget Type

Represents an dashboard page widget for a Tableau Next dashboard page.

### Fields

#### analyticsDashboardWidget

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of dashboard widget, defined in the list of widgets for the dashboard.

#### colspan

- **Type:** string
- **Required:** No
- **Description:** The column span for the widget on the page. This is a numeric value.

#### column

- **Type:** string
- **Required:** No
- **Description:** The column the widget is placed in on the page. This is a numeric value.

#### row

- **Type:** string
- **Required:** No
- **Description:** The row the widget is placed in on the page. This is a numeric value.

#### rowspan

- **Type:** string
- **Required:** No
- **Description:** The row span for the widget on the page. This is a numeric value.

## AnalyticsFilterWidgetDef Type

Represents a filter widget definition for a Tableau Next dashboard.

### Fields

#### initialValues

- **Type:** string
- **Required:** No
- **Description:** The initial values for the filter.

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the filter widget. This is a JSON String.

Example:

```
{"receiveFilterSource":{"filterMode":"all","widgetIds":[]},"filterOption":{"objectName":"Account","fieldName":"Account_Id","dataType":"Text","selectionType":"multiple"},"isLabelHidden":false}
```

#### source

- **Type:** string
- **Required:** No
- **Description:** The data source to apply the filter to.

## AnalyticsImageWidgetDef Type

Represents a image widget definition for a Tableau Next dashboard.

### Fields

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the image widget. This is a JSON String.

#### source

- **Type:** string
- **Required:** No
- **Description:** The data source the image is associated with.

## AnalyticsMetricWidgetDef Type

Represents a metric widget definition for a Tableau Next dashboard.

### Fields

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the filter widget. This is a JSON String.

Example:

```
{"metricOption":{"layout":{"componentVisibility":{"details":true,"title":true,"value":true,"comparison":true,"chart":true,"insights":false}},"sdmApiName":"AccountModel","sdmId":"2SMxx0000004CFUGA2"},"receiveFilterSource":{"filterMode":"all","widgetIds":[]}}
```

#### semanticModel

- **Type:** string
- **Required:** No
- **Description:** The semantic model the metric is associated with.

#### source

- **Type:** string
- **Required:** No
- **Description:** The data source the metric is associated with.

#### sourceDeprecated

- **Type:** string
- **Required:** No
- **Description:** Present if the data source the metric is associated with is deprecated.

#### version

- **Type:** double
- **Required:** No
- **Description:** The API version of the metric.

## AnalyticsNavWidgetDef Type

Represents a navigation widget definition for a Tableau Next dashboard.

### Fields

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the navigation widget. This is a JSON String.

## AnalyticsParamWidgetDef Type

Represents a parameters widget definition for a Tableau Next dashboard.

### Fields

#### initialValues

- **Type:** string
- **Required:** No
- **Description:** The initial values for the parameters.

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the filter widget. This is a JSON String.

Example:

```
{"parameterName":"AccountParameter_prm","isLabelHidden":false}
```

#### source

- **Type:** string
- **Required:** No
- **Description:** The data source the parameters are associated with.

## AnalyticsTextWidgetDef Type

Represents a text widget definition for a Tableau Next dashboard.

### Fields

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the filter widget. This is a JSON String.

Example:

```
{"content":[{"attributes":{"color":"#000000","size":"12px"},"insert":"full dashboard"},{"attributes":{"align":"left"},"insert":"\n"}]}
```

## AnalyticsVizWidgetDef Type

Represents a visualization widget definition for a Tableau Next dashboard.

### Fields

#### analyticsVisualization

- **Type:** string
- **Required:** No
- **Description:** The API name of the visualization.

#### analyticsVizVersion

- **Type:** string
- **Required:** No
- **Description:** The version of the visualization.

#### parameters

- **Type:** string
- **Required:** No
- **Description:** The parameters for the filter widget. This is a JSON String.

Example:

```
{"legendPosition":"Right","receiveFilterSource":{"filterMode":"all","widgetIds":[]}}
```

## AnlytDshbrdWdgtDynamicTkn Type

Represents a widget dynamic token for a Tableau Next dashboard.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** The description for the dynamic token.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label for the dynamic token.

#### source

- **Type:** string
- **Required:** No
- **Description:** The source object of the dynamic token.

#### tokenName

- **Type:** string
- **Required:** No
- **Description:** The name of the dynamic token.

#### tokenSpec

- **Type:** string
- **Required:** No
- **Description:** The specification for the dynamic token.

#### type

- **Type:** AnalyticsDynamicTokenType (enumeration of type string)
- **Required:** No
- **Description:** The type of dynamic token.

Values are:
- **Possible values:**
  - **query**
  - **insights**
  - **metric**
  - **reference**

## Declarative Metadata Sample Definition

The following is an example of an AnalyticsDashboard component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AnalyticsDashboard xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <analyticsWorkspace>My_Workspace</analyticsWorkspace>
    <description>A dashboard</description>
    <layouts>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <columnCount>36</columnCount>
        <layoutName>default</layoutName>
        <maxWidth>1200</maxWidth>
        <label>layoutLabel</label>
        <pages>
            <index>0</index>
            <label>Page 1</label>
            <pageName>e412bc11-d43b-4fba-ab44-b31bb842b49a</pageName>
            <pageWidgets>
                <analyticsDashboardWidget>visualization_1</analyticsDashboardWidget>
                <colspan>11</colspan>
                <column>1</column>
                <row>2</row>
                <rowspan>10</rowspan>
            </pageWidgets>
            <pageWidgets>
                <analyticsDashboardWidget>button_1</analyticsDashboardWidget>
                <colspan>9</colspan>
                <column>13</column>
                <row>8</row>
                <rowspan>2</rowspan>
            </pageWidgets>
            <pageWidgets>
                <analyticsDashboardWidget>container_1</analyticsDashboardWidget>
                <colspan>11</colspan>
                <column>23</column>
                <row>2</row>
                <rowspan>10</rowspan>
            </pageWidgets>
            <pageWidgets>
                <analyticsDashboardWidget>text_2</analyticsDashboardWidget>
                <colspan>9</colspan>
                <column>13</column>
                <row>5</row>
                <rowspan>2</rowspan>
            </pageWidgets>
            <pageWidgets>
                <analyticsDashboardWidget>metric_1</analyticsDashboardWidget>
                <colspan>11</colspan>
                <column>1</column>
                <row>13</row>
                <rowspan>10</rowspan>
            </pageWidgets>
            <pageWidgets>
                <analyticsDashboardWidget>list_4</analyticsDashboardWidget>
                <colspan>9</colspan>
                <column>13</column>
                <row>13</row>
                <rowspan>2</rowspan>
            </pageWidgets>
            <pageWidgets>
                <analyticsDashboardWidget>list_1</analyticsDashboardWidget>
                <colspan>9</colspan>
                <column>13</column>
                <row>2</row>
                <rowspan>2</rowspan>
            </pageWidgets>
        </pages>
        <rowHeight>24</rowHeight>
        <style>{&quot;backgroundColor&quot;:&quot;#ffffff&quot;,&quot;gutterColor&quot;:&quot;#f3f3f3&quot;,&quot;cellSpacingX&quot;:8,&quot;cellSpacingY&quot;:8}</style>
    </layouts>
    <masterLabel>My Dashboard</masterLabel>
    <style>{&quot;widgetStyle&quot;:{&quot;backgroundColor&quot;:&quot;#ffffff&quot;,&quot;borderEdges&quot;:[],&quot;borderColor&quot;:&quot;#cccccc&quot;,&quot;borderWidth&quot;:1,&quot;borderRadius&quot;:0}}</style>
    <version>64.0</version>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <type>visualization</type>
        <vizWidgetDefs>
            <analyticsVisualization>New_Visualization</analyticsVisualization>
            <parameters>{&quot;legendPosition&quot;:&quot;Right&quot;,&quot;receiveFilterSource&quot;:{&quot;filterMode&quot;:&quot;all&quot;,&quot;widgetIds&quot;:[]}}</parameters>
        </vizWidgetDefs>
        <widgetName>visualization_1</widgetName>
    </widgets>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <buttonWidgetDefs>
            <parameters>{&quot;text&quot;:&quot;Button&quot;,&quot;alignmentX&quot;:&quot;center&quot;,&quot;alignmentY&quot;:&quot;center&quot;,&quot;fontSize&quot;:16}</parameters>
        </buttonWidgetDefs>
        <type>button</type>
        <widgetActions>
            <actionType>navigate</actionType>
            <eventType>click</eventType>
            <parameters>{&quot;destination&quot;:{&quot;type&quot;:&quot;url&quot;,&quot;target&quot;:&quot;www.salesforce.com&quot;}}</parameters>
            <version>63.0</version>
        </widgetActions>
        <widgetName>button_1</widgetName>
    </widgets>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <containerWidgetDefs>
            <parameters>{&quot;widgetStyle&quot;:{&quot;backgroundColor&quot;:&quot;#1295FF&quot;,&quot;borderEdges&quot;:[]}}</parameters>
        </containerWidgetDefs>
        <type>container</type>
        <widgetName>container_1</widgetName>
    </widgets>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <textWidgetDefs>
            <parameters>{&quot;content&quot;:[{&quot;attributes&quot;:{&quot;color&quot;:&quot;#000000&quot;,&quot;size&quot;:&quot;12px&quot;},&quot;insert&quot;:&quot;full dashboard&quot;},{&quot;attributes&quot;:{&quot;align&quot;:&quot;left&quot;},&quot;insert&quot;:&quot;\n&quot;}]}</parameters>
        </textWidgetDefs>
        <type>text</type>
        <widgetName>text_2</widgetName>
    </widgets>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <metricWidgetDefs>
            <parameters>{&quot;metricOption&quot;:{&quot;layout&quot;:{&quot;componentVisibility&quot;:{&quot;details&quot;:true,&quot;title&quot;:true,&quot;value&quot;:true,&quot;comparison&quot;:true,&quot;chart&quot;:true,&quot;insights&quot;:false}},&quot;sdmApiName&quot;:&quot;AccountModel&quot;,&quot;sdmId&quot;:&quot;2SMxx0000004CFUGA2&quot;},&quot;receiveFilterSource&quot;:{&quot;filterMode&quot;:&quot;all&quot;,&quot;widgetIds&quot;:[]}}</parameters>
            <source>AccountMetric_mtc</source>
        </metricWidgetDefs>
        <type>metric</type>
        <widgetName>metric_1</widgetName>
    </widgets>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <filterWidgetDefs>
            <initialValues>null</initialValues>
            <parameters>{&quot;receiveFilterSource&quot;:{&quot;filterMode&quot;:&quot;all&quot;,&quot;widgetIds&quot;:[]},&quot;filterOption&quot;:{&quot;objectName&quot;:&quot;Account&quot;,&quot;fieldName&quot;:&quot;Account_Id&quot;,&quot;dataType&quot;:&quot;Text&quot;,&quot;selectionType&quot;:&quot;multiple&quot;},&quot;isLabelHidden&quot;:false}</parameters>
            <source>AccountModel</source>
        </filterWidgetDefs>
        <label>Account Id</label>
        <type>filter</type>
        <widgetName>list_4</widgetName>
    </widgets>
    <widgets>
        <analyticsDashboard>My_Dashboard</analyticsDashboard>
        <label>AccountParameter</label>
        <parameterWidgetDefs>
            <initialValues>null</initialValues>
            <parameters>{&quot;parameterName&quot;:&quot;AccountParameter_prm&quot;,&quot;isLabelHidden&quot;:false}</parameters>
            <source>AccountModel</source>
        </parameterWidgetDefs>
        <type>parameter</type>
        <widgetName>list_1</widgetName>
    </widgets>
    <templateSource></templateSource>
    <templateAssetSourceName></templateAssetSourceName>
    <workspaceAssetRelationships>
        <asset xsi:nil="true"/>
        <assetType>AnalyticsDashboard</assetType>
        <assetUsageType>Created</assetUsageType>
        <workspace>My_Workspace</workspace>
    </workspaceAssetRelationships>
</AnalyticsDashboard>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>My_Dashboard</members>
        <name>AnalyticsDashboard</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

