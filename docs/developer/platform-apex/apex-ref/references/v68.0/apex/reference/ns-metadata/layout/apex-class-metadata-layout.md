---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0500325279138a7f486602a7a419d339120ae46858397e46cddd302374c75297
title: Layout Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/layout/apex-class-metadata-layout.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec13ff575ed18022aeb8b80ddc4cfcbb4cfa7f6b05f98add05a3c0a3e4834d15
products:
  - Salesforce Platform
---

# Layout Class

Represents the metadata associated with a page layout.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class to access layout metadata components. For more information, see [Layout](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_layouts.htm) in the *Metadata API Developer Guide*.

-   **[Layout Properties](#layout-properties)**  

-   **[Layout Methods](#layout-methods)**  


## Layout Properties

The following are properties for `Layout`.

-   **[customButtons](#custombuttons)**  


    The custom buttons for this layout.

-   **[customConsoleComponents](#customconsolecomponents)**  


    Represents custom console components (Visualforce pages, lookup fields, or related lists) on a page layout.

-   **[emailDefault](#emaildefault)**  


    Default value for the email checkbox. Only relevant if the `showEmailCheckbox` property is set.

-   **[excludeButtons](#excludebuttons)**  


    List of standard buttons to exclude from this layout.

-   **[feedLayout](#feedlayout)**  


    Represents the values that define the feed view of a feed-based page layout.

-   **[headers](#headers)**  


    Represents the layout headers used for tagging.

-   **[layoutSections](#layoutsections)**  


    The main sections of the layout containing fields, s-controls, and custom links. The order here determines the layout order.

-   **[miniLayout](#minilayout)**  


    Represents a minilayout, which is used in the mini view of a record in the Console tab, hover details, and event overlays.

-   **[multilineLayoutFields](#multilinelayoutfields)**  


    Fields for special multiline layout fields which appear in OpportunityProduct layouts.

-   **[platformActionList](#platformactionlist)**  


    The list of actions, and their order, that display in the Salesforce mobile action bar for the layout.

-   **[quickActionList](#quickactionlist)**  


    The list of quick actions that display in the full Salesforce site for the page layout.

-   **[relatedContent](#relatedcontent)**  


    The Related Content section of the page layout.

-   **[relatedLists](#relatedlists)**  


    The related lists for the layout, listed in the order they appear in the user interface.

-   **[relatedObjects](#relatedobjects)**  


    The list of related objects that appears in the mini view of the console.

-   **[runAssignmentRulesDefault](#runassignmentrulesdefault)**  


    Default value for the “run assignment rules” checkbox. Only relevant if the `showRunAssignmentRulesCheckbox` property is set.

-   **[showEmailCheckbox](#showemailcheckbox)**  


    Controls whether to show the email checkbox. Only allowed on Case, CaseClose, and Task layouts. The default state of checkbox is controlled by the `emailDefault` property.

-   **[showHighlightsPanel](#showhighlightspanel)**  


    If set, the highlights panel displays on pages in the Salesforce console.

-   **[showInteractionLogPanel](#showinteractionlogpanel)**  


    If set, the interaction log displays on pages in the Salesforce console.

-   **[showKnowledgeComponent](#showknowledgecomponent)**  


    Only allowed on Case layouts. If set, the Knowledge sidebar displays on cases in the Salesforce console.

-   **[showRunAssignmentRulesCheckbox](#showrunassignmentrulescheckbox)**  


    Controls whether to show the Run Assignment Rules checkbox. Only allowed on Lead and Case layouts. The default state of checkbox is controlled by the `runAssignmentRulesDefault` property.

-   **[showSolutionSection](#showsolutionsection)**  


    Only allowed on CaseClose layout. If set, the built-in solution information section shows up on the page.

-   **[showSubmitAndAttachButton](#showsubmitandattachbutton)**  


    For Cast layouts only. If set, the Submit & Add Attachment button displays on case edit pages to portal users in the Customer Portal.

-   **[summaryLayout](#summarylayout)**  


    The summary layout for this layout.


### customButtons

The custom buttons for this layout.

#### Signature

`public List<String> customButtons {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### customConsoleComponents

Represents custom console components (Visualforce pages, lookup fields, or related lists) on a page layout.

#### Signature

`public Metadata.CustomConsoleComponents customConsoleComponents {get; set;}`



#### Property Value

Type: [CustomConsoleComponents Class](https://developer.salesforce.com/docs/platform/apex-ref/references/customconsolecomponents/apex-class-metadata-customconsolecomponents.md#customconsolecomponents-class)

### emailDefault

Default value for the email checkbox. Only relevant if the `showEmailCheckbox` property is set.

#### Signature

`public Boolean emailDefault {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### excludeButtons

List of standard buttons to exclude from this layout.

#### Signature

`public List<String> excludeButtons {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### feedLayout

Represents the values that define the feed view of a feed-based page layout.

#### Signature

`public Metadata.FeedLayout feedLayout {get; set;}`



#### Property Value

Type: [Metadata.FeedLayout](https://developer.salesforce.com/docs/platform/apex-ref/references/feedlayout/apex-class-metadata-feedlayout.md#feedlayout-class)

### headers

Represents the layout headers used for tagging.

#### Signature

`public List<Metadata.LayoutHeader> headers {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.LayoutHeader](https://developer.salesforce.com/docs/platform/apex-ref/references/layoutheader/apex-enum-metadata-layoutheader.md#layoutheader-enum)>

### layoutSections

The main sections of the layout containing fields, s-controls, and custom links. The order here determines the layout order.

#### Signature

`public List<Metadata.LayoutSection> layoutSections {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.LayoutSection](https://developer.salesforce.com/docs/platform/apex-ref/references/layoutsection/apex-class-metadata-layoutsection.md#layoutsection-class)>

### miniLayout

Represents a minilayout, which is used in the mini view of a record in the Console tab, hover details, and event overlays.

#### Signature

`public Metadata.MiniLayout miniLayout {get; set;}`



#### Property Value

Type: [Metadata.MiniLayout](https://developer.salesforce.com/docs/platform/apex-ref/references/minilayout/apex-class-metadata-minilayout.md#minilayout-class)

### multilineLayoutFields

Fields for special multiline layout fields which appear in OpportunityProduct layouts.

#### Signature

`public List<String> multilineLayoutFields {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### platformActionList

The list of actions, and their order, that display in the Salesforce mobile action bar for the layout.

#### Signature

`public Metadata.PlatformActionList platformActionList {get; set;}`



#### Property Value

Type: [Metadata.PlatformActionList](https://developer.salesforce.com/docs/platform/apex-ref/references/platformactionlist/apex-class-metadata-platformactionlist.md#platformactionlist-class)

### quickActionList

The list of quick actions that display in the full Salesforce site for the page layout.

#### Signature

`public Metadata.QuickActionList quickActionList {get; set;}`



#### Property Value

Type: [Meatadata.QuickActionL](https://developer.salesforce.com/docs/platform/apex-ref/references/quickactionlist/apex-class-metadata-quickactionlist.md#quickactionlist-class).

### relatedContent

The Related Content section of the page layout.

#### Signature

`public Metadata.RelatedContent relatedContent {get; set;}`



#### Property Value

Type: [Metadata.RelatedContent](https://developer.salesforce.com/docs/platform/apex-ref/references/relatedcontent/apex-class-metadata-relatedcontent.md#relatedcontent-class)

### relatedLists

The related lists for the layout, listed in the order they appear in the user interface.

#### Signature

`public List<Metadata.RelatedListItem> relatedLists {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Metadata.RelatedListItem](https://developer.salesforce.com/docs/platform/apex-ref/references/relatedlistitem/apex-class-metadata-relatedlistitem.md#relatedlistitem-class)>

### relatedObjects

The list of related objects that appears in the mini view of the console.

#### Signature

`public List<String> relatedObjects {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### runAssignmentRulesDefault

Default value for the “run assignment rules” checkbox. Only relevant if the `showRunAssignmentRulesCheckbox` property is set.

#### Signature

`public Boolean runAssignmentRulesDefault {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showEmailCheckbox

Controls whether to show the email checkbox. Only allowed on Case, CaseClose, and Task layouts. The default state of checkbox is controlled by the `emailDefault` property.

#### Signature

`public Boolean showEmailCheckbox {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showHighlightsPanel

If set, the highlights panel displays on pages in the Salesforce console.

#### Signature

`public Boolean showHighlightsPanel {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showInteractionLogPanel

If set, the interaction log displays on pages in the Salesforce console.

#### Signature

`public Boolean showInteractionLogPanel {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showKnowledgeComponent

Only allowed on Case layouts. If set, the Knowledge sidebar displays on cases in the Salesforce console.

#### Signature

`public Boolean showKnowledgeComponent {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showRunAssignmentRulesCheckbox

Controls whether to show the Run Assignment Rules checkbox. Only allowed on Lead and Case layouts. The default state of checkbox is controlled by the `runAssignmentRulesDefault` property.

#### Signature

`public Boolean showRunAssignmentRulesCheckbox {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showSolutionSection

Only allowed on CaseClose layout. If set, the built-in solution information section shows up on the page.

#### Signature

`public Boolean showSolutionSection {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showSubmitAndAttachButton

For Cast layouts only. If set, the Submit & Add Attachment button displays on case edit pages to portal users in the Customer Portal.

#### Signature

`public Boolean showSubmitAndAttachButton {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### summaryLayout

The summary layout for this layout.

#### Signature

`public Metadata.SummaryLayout summaryLayout {get; set;}`



#### Property Value

Type: [Metadata.SummaryLayout](https://developer.salesforce.com/docs/platform/apex-ref/references/summarylayout/apex-class-metadata-summarylayout.md#summarylayout-class)

## Layout Methods

The following are methods for `Layout`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.Layout`.


### clone()

Makes a duplicate copy of the `Metadata.Layout`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

