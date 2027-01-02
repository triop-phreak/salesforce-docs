---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06e2b63fb9cf57eaeaa69c2b3ff56368a6504497e14a7a920de387cd1728d73c
title: DescribeQuickActionResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-quickaction/describequickactionresult/apex-class-quickaction-describequickactionresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-describequickactionresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bc6072c5304ae53694472389c14ad8baad9823c640a89297cdfc35b273e395c
products:
  - Salesforce Platform
---

# DescribeQuickActionResult Class

Contains describe metadata information for a quick action.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

The QuickAction `describeQuickActions` method returns an array of quick action describe result objects (`QuickAction.DescribeQuickActionResult`).

-   **[DescribeQuickActionResult Properties](#describequickactionresult-properties)**  

-   **[DescribeQuickActionResult Methods](#describequickactionresult-methods)**  


## DescribeQuickActionResult Properties

The following are properties for `DescribeQuickActionResult`.

-   **[canvasapplicationname](#canvasapplicationname)**  


    The name of the Canvas application invoked by the custom action.

-   **[colors](#colors)**  


    Array of color information. Each color is associated with a theme.

-   **[contextsobjecttype](#contextsobjecttype)**  


    The object used for the action. Was `getsourceSobjectType()` in API version 29.0 and earlier.

-   **[defaultvalues](#defaultvalues)**  


    The action’s default values.

-   **[flowdevname](#flowdevname)**  


    If the custom action invokes a flow, the fully qualified name of the flow.

-   **[flowrecordidvar](#flowrecordidvar)**  


    If the custom action invokes a flow, the input variable that the custom action passes the record’s ID to.

-   **[height](#height)**  


    The height in pixels of the action pane.

-   **[iconname](#iconname)**  


    The name of the icon used for the action. If a custom icon is not used, this value isn’t set.

-   **[icons](#icons)**  


    Array of icons. Each icon is associated with a theme.

-   **[iconurl](#iconurl)**  


    The URL of the icon used for the action. This icon URL corresponds to the 32x32 icon used for the current Salesforce theme, introduced in Spring ’10, or the custom icon, if there is one.

-   **[layout](#layout)**  


    The section of the layout where the action resides.

-   **[lightningcomponentbundleid](#lightningcomponentbundleid)**  


    If the custom action invokes an Aura component, the ID of the Aura component bundle to which the component belongs.

-   **[lightningcomponentbundlename](#lightningcomponentbundlename)**  


    If the custom action invokes an Aura component, the name of the Aura component bundle to which the component belongs.

-   **[lightningcomponentqualifiedname](#lightningcomponentqualifiedname)**  


    The fully qualified name of the Aura component invoked by the custom action.

-   **[lightningwebcomponentbundleid](#lightningwebcomponentbundleid)**  


    If the custom action invokes a Lightning web component, the ID of the Lightning web component bundle to which the component belongs.

-   **[lightningwebcomponentbundlename](#lightningwebcomponentbundlename)**  


    If the custom action invokes a Lightning web component, the name of the Lightning web component bundle to which the component belongs.

-   **[lightningwebcomponentqualifiedname](#lightningwebcomponentqualifiedname)**  


    The fully qualified name of the Lightning web component invoked by the custom action.

-   **[miniiconurl](#miniiconurl)**  


    The icon’s URL. This icon URL corresponds to the 16x16 icon used for the current Salesforce theme, introduced in Spring ‘10, or the custom icon, if there is one.

-   **[modalsize](#modalsize)**  


    The size of the modal for a screen flow launched from a quick action. On desktop, the modal opens at 60% (Small), 70% (Medium), or 90% (Large) of the screen width. On mobile devices, the modal always opens full screen.

-   **[showquickactionlcheader](#showquickactionlcheader)**  


    Indicates whether the Lightning component quick action header and footer are shown. If `false`, then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.

-   **[showquickactionvfheader](#showquickactionvfheader)**  


    Indicates whether the Visualforce quick action header and footer should be shown. If `false`, then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.

-   **[targetparentfield](#targetparentfield)**  


    The parent object type of the action. Links the target object to the parent object. For example, the value is Account if the target object is Contact and the parent object is Account.

-   **[targetrecordtypeid](#targetrecordtypeid)**  


    The record type of the target record.

-   **[targetsobjecttype](#targetsobjecttype)**  


    The action’s target object type.

-   **[visualforcepagename](#visualforcepagename)**  


    The name of the Visualforce page associated with the custom action.

-   **[visualforcepageurl](#visualforcepageurl)**  


    The URL of the Visualforce page associated with the action.

-   **[width](#width)**  


    The width in pixels of the action pane, for custom actions that call Visualforce pages, Canvas apps, or Lightning components.


### canvasapplicationname

The name of the Canvas application invoked by the custom action.

#### Signature

`public String canvasapplicationname {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### colors

Array of color information. Each color is associated with a theme.

#### Signature

`public List<Schema.DescribeColorResult> colors {get; set;}`



#### Property Value

Type: [List\<Schema.DescribeColorResult>](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describecolorresult/apex-class-schema-describecolorresult.md#describecolorresult-class)

### contextsobjecttype

The object used for the action. Was `getsourceSobjectType()` in API version 29.0 and earlier.

#### Signature

`public String contextsobjecttype {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### defaultvalues

The action’s default values.

#### Signature

`public List<QuickAction.DescribeQuickActionDefaultValue> defaultvalues {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeQuickActionDefaultValue](https://developer.salesforce.com/docs/platform/apex-ref/references/describequickactiondefaultvalue/apex-class-quickaction-describequickactiondefaultvalue.md#describequickactiondefaultvalue-class)>

### flowdevname

If the custom action invokes a flow, the fully qualified name of the flow.

#### Signature

`public String flowdevname {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### flowrecordidvar

If the custom action invokes a flow, the input variable that the custom action passes the record’s ID to.

#### Signature

`public String flowrecordidvar {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Valid values are `null` or `recordId`.

### height

The height in pixels of the action pane.

#### Signature

`public Integer height {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### iconname

The name of the icon used for the action. If a custom icon is not used, this value isn’t set.

#### Signature

`public String iconname {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### icons

Array of icons. Each icon is associated with a theme.

#### Signature

`public List<Schema.DescribeIconResult> icons {get; set;}`



#### Property Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DescribeIconResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describeiconresult/apex-class-schema-describeiconresult.md#describeiconresult-class)>

If no custom icon was associated with the quick action and the quick action creates a specific object, the icons will correspond to the icons used for the created object. For example, if the quick action creates an Account, the icon array will contain the icons used for Account.

If a custom icon was associated with the quick action, the array will contain that custom icon.

### iconurl

The URL of the icon used for the action. This icon URL corresponds to the 32x32 icon used for the current Salesforce theme, introduced in Spring ’10, or the custom icon, if there is one.

#### Signature

`public String iconurl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### layout

The section of the layout where the action resides.

#### Signature

`public QuickAction.DescribeLayoutSection layout {get; set;}`



#### Property Value

Type: [QuickAction.DescribeLayoutSection](https://developer.salesforce.com/docs/platform/apex-ref/references/describelayoutsection/apex-class-quickaction-describelayoutsection.md#describelayoutsection-class)

### lightningcomponentbundleid

If the custom action invokes an Aura component, the ID of the Aura component bundle to which the component belongs.

#### Signature

`public String lightningcomponentbundleid {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### lightningcomponentbundlename

If the custom action invokes an Aura component, the name of the Aura component bundle to which the component belongs.

#### Signature

`public String lightningcomponentbundlename {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### lightningcomponentqualifiedname

The fully qualified name of the Aura component invoked by the custom action.

#### Signature

`public String lightningcomponentqualifiedname {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lightningwebcomponentbundleid`

If the custom action invokes a Lightning web component, the ID of the Lightning web component bundle to which the component belongs.

#### Signature

`public String lightningwebcomponentbundleid {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lightningwebcomponentbundlename`

If the custom action invokes a Lightning web component, the name of the Lightning web component bundle to which the component belongs.

#### Signature

`public String lightningwebcomponentbundlename {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lightningwebcomponentqualifiedname`

The fully qualified name of the Lightning web component invoked by the custom action.

#### Signature

`public String lightningwebcomponentqualifiedname {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### miniiconurl

The icon’s URL. This icon URL corresponds to the 16x16 icon used for the current Salesforce theme, introduced in Spring ’10, or the custom icon, if there is one.

#### Signature

`public String miniiconurl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### modalsize

The size of the modal for a screen flow launched from a quick action.

#### Signature

`public String modalsize {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The modal size configured for the screen flow quick action: Small, Medium, or Large on desktop; full screen on mobile.

### showquickactionlcheader

Indicates whether the Lightning component quick action header and footer are shown. If `false`, then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.

#### Signature

`public Boolean showquickactionlcheader {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### showquickactionvfheader

Indicates whether the Visualforce quick action header and footer should be shown. If `false`, then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.

#### Signature

`public Boolean showquickactionvfheader {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### targetparentfield

The parent object type of the action. Links the target object to the parent object. For example, the value is Account if the target object is Contact and the parent object is Account.

#### Signature

`public String targetparentfield {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### targetrecordtypeid

The record type of the target record.

#### Signature

`public String targetrecordtypeid {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### targetsobjecttype

The action’s target object type.

#### Signature

`public String targetsobjecttype {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### visualforcepagename

The name of the Visualforce page associated with the custom action.

#### Signature

`public String visualforcepagename {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### visualforcepageurl

The URL of the Visualforce page associated with the action.

#### Signature

`public String visualforcepageurl {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### width

The width in pixels of the action pane, for custom actions that call Visualforce pages, Canvas apps, or Lightning components.

#### Signature

`public Integer width {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

## DescribeQuickActionResult Methods

The following are methods for `DescribeQuickActionResult`. All are instance methods.

-   **[getActionEnumOrId()](#getactionenumorid)**  


    Returns the unique ID for the action. If the action doesn’t have an ID, its API name is used.

-   **[getCanvasApplicationName()](#getcanvasapplicationname)**  


    Returns the name of the Canvas application, if used.

-   **[getColors()](#getcolors)**  


    Returns an array of color information. Each color is associated with a theme.

-   **[getContextSobjectType()](#getcontextsobjecttype)**  


    Returns the object used for the action. Replaces `getsourceSobjectType()` in API version 30.0 and later.

-   **[getDefaultValues()](#getdefaultvalues)**  


    Returns the default values for a action.

-   **[getFlowDevName()](#getflowdevname)**  


    If the custom action invokes a flow, returns the fully qualified name of the flow invoked by the custom action.

-   **[getFlowRecordIdVar()](#getflowrecordidvar)**  


    If the custom action invokes a flow, returns the input variable that the custom action passes the record’s ID to.

-   **[getHeight()](#getheight)**  


    Returns the height in pixels of the action pane.

-   **[getIconName()](#geticonname)**  


    Returns the actions’ icon name.

-   **[getIconUrl()](#geticonurl)**  


    Returns the URL of the 32x32 icon used for the action.

-   **[getIcons()](#geticons)**  


    Returns a list of `Schema.DescribeIconResult` objects that describe colors used in a tab.

-   **[getLabel()](#getlabel)**  


    Returns the action label.

-   **[getLayout()](#getlayout)**  


    Returns the layout sections that comprise an action.

-   **[getLightningComponentBundleId()](#getlightningcomponentbundleid)**  


    If the custom action invokes an Aura component, returns the ID of the Aura component bundle to which the component belongs.

-   **[getLightningComponentBundleName()](#getlightningcomponentbundlename)**  


    If the custom action invokes an Aura component, returns the name of the Aura component bundle to which the component belongs.

-   **[getLightningComponentQualifiedName()](#getlightningcomponentqualifiedname)**  


    If the custom action invokes an Aura component, returns the fully qualified name of the Aura component invoked by the custom action.

-   **[getLightningWebComponentBundleId()](#getlightningwebcomponentbundleid)**  


    If the custom action invokes a Lightning web component, returns the ID of the Lightning web component bundle to which the component belongs.

-   **[getLightningWebComponentBundleName()](#getlightningwebcomponentbundlename)**  


    If the custom action invokes a Lightning web component, returns the name of the Lightning web component bundle to which the component belongs.

-   **[getLightningWebComponentQualifiedName()](#getlightningwebcomponentqualifiedname)**  


    If the custom action invokes a Lightning web component, returns the fully qualified name of the Lightning web component invoked by the custom action.

-   **[getMiniIconUrl()](#getminiiconurl)**  


    Returns the 16x16 icon URL.

-   **[getModalSize()](#getmodalsize)**  


    Returns the size of the modal for a screen flow launched from a quick action.

-   **[getName()](#getname)**  


    Returns the action name.

-   **[getShowQuickActionLcHeader()](#getshowquickactionlcheader)**  


    Returns an indication of whether the Lightning component quick action header and footer are shown.

-   **[getShowQuickActionVfHeader()](#getshowquickactionvfheader)**  


    Returns an indication of whether the Visualforce quick action header and footer should be shown.

-   **[getSourceSobjectType()](#getsourcesobjecttype)**  


    Returns the object type used for the action.

-   **[getTargetParentField()](#gettargetparentfield)**  


    Returns the parent object’s type for the action.

-   **[getTargetRecordTypeId()](#gettargetrecordtypeid)**  


    Returns the record type of the targeted record.

-   **[getTargetSobjectType()](#gettargetsobjecttype)**  


    Returns the action’s target object type.

-   **[getType()](#gettype)**  


    Returns a create or custom Visualforce action.

-   **[getVisualforcePageName()](#getvisualforcepagename)**  


    If Visualforce is used, returns the name of the associated page for the action.

-   **[getVisualforcePageUrl()](#getvisualforcepageurl)**  


    Returns the URL of the Visualforce page associated with the action.

-   **[getWidth()](#getwidth)**  


    If a custom action is created, returns the width in pixels of the action pane.


### getActionEnumOrId()

Returns the unique ID for the action. If the action doesn’t have an ID, its API name is used.

#### Signature

`public String getActionEnumOrId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getCanvasApplicationName()

Returns the name of the Canvas application, if used.

#### Syntax

`public String getCanvasApplicationName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getColors()

Returns an array of color information. Each color is associated with a theme.

#### Signature

`public List<Schema.DescribeColorResult> getColors()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class) \<[Schema.DescribeColorResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describecolorresult/apex-class-schema-describecolorresult.md#describecolorresult-class)>

### getContextSobjectType()

Returns the object used for the action. Replaces `getsourceSobjectType()` in API version 30.0 and later.

#### Signature

`public String getContextSobjectType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDefaultValues()

Returns the default values for a action.

#### Signature

`public List<QuickAction.DescribeQuickActionDefaultValue> getDefaultValues()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[QuickAction.DescribeQuickActionDefaultValue](https://developer.salesforce.com/docs/platform/apex-ref/references/describequickactiondefaultvalue/apex-class-quickaction-describequickactiondefaultvalue.md#describequickactiondefaultvalue-class)>

### getFlowDevName()

If the custom action invokes a flow, returns the fully qualified name of the flow invoked by the custom action.

#### Signature

`public String getFlowDevName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getFlowRecordIdVar()

If the custom action invokes a flow, returns the input variable that the custom action passes the record’s ID to.

#### Signature

`public String getFlowRecordIdVar()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getHeight()

Returns the height in pixels of the action pane.

#### Signature

`public Integer getHeight()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getIconName()

Returns the actions’ icon name.

#### Signature

`public String getIconName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getIconUrl()

Returns the URL of the 32x32 icon used for the action.

#### Signature

`public String getIconUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getIcons()

Returns a list of `Schema.DescribeIconResult` objects that describe colors used in a tab.

#### Signature

`public List<Schema.DescribeIconResult> getIcons()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Schema.DescribeIconResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-schema/describeiconresult/apex-class-schema-describeiconresult.md#describeiconresult-class)>

### getLabel()

Returns the action label.

#### Signature

`public String getLabel()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLayout()

Returns the layout sections that comprise an action.

#### Signature

`public QuickAction.DescribeLayoutSection getLayout()`



#### Return Value

Type: [QuickAction.DescribeLayoutSection](https://developer.salesforce.com/docs/platform/apex-ref/references/describelayoutsection/apex-class-quickaction-describelayoutsection.md#describelayoutsection-class)

### getLightningComponentBundleId()

If the custom action invokes an Aura component, returns the ID of the Aura component bundle to which the component belongs.

#### Signature

`public String getLightningComponentBundleId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLightningComponentBundleName()

If the custom action invokes an Aura component, returns the name of the Aura component bundle to which the component belongs.

#### Signature

`public String getLightningComponentBundleName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLightningComponentQualifiedName()

If the custom action invokes an Aura component, returns the fully qualified name of the Aura component invoked by the custom action.

#### Signature

`public String getLightningComponentQualifiedName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getLightningWebComponentBundleId()`

If the custom action invokes a Lightning web component, returns the ID of the Lightning web component bundle to which the component belongs.

#### Signature

`public String getLightningWebComponentBundleId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getLightningWebComponentBundleName()`

If the custom action invokes a Lightning web component, returns the name of the Lightning web component bundle to which the component belongs.

#### Signature

`public String getLightningWebComponentBundleName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getLightningWebComponentQualifiedName()`

If the custom action invokes a Lightning web component, returns the fully qualified name of the Lightning web component invoked by the custom action.

#### Signature

`public String getLightningWebComponentQualifiedName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getMiniIconUrl()

Returns the 16x16 icon URL.

#### Signature

`public String getMiniIconUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getModalSize()

Returns the size of the modal for a screen flow launched from a quick action.

#### Signature

`public String getModalSize()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The modal size configured for the screen flow quick action: Small, Medium, or Large on desktop; full screen on mobile.

### getName()

Returns the action name.

#### Signature

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getShowQuickActionLcHeader()

Returns an indication of whether the Lightning component quick action header and footer are shown.

#### Signature

`public Boolean getShowQuickActionLcHeader()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

If `false`, then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.

### getShowQuickActionVfHeader()

Returns an indication of whether the Visualforce quick action header and footer should be shown.

#### Signature

`public Boolean getShowQuickActionVfHeader()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

If `false`, then both the header containing the quick action title and the footer containing the Save and Cancel buttons aren’t displayed.

### getSourceSobjectType()

Returns the object type used for the action.

#### Signature

`public String getSourceSobjectType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getTargetParentField()

Returns the parent object’s type for the action.

#### Signature

`public String getTargetParentField()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getTargetRecordTypeId()

Returns the record type of the targeted record.

#### Signature

`public String getTargetRecordTypeId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getTargetSobjectType()

Returns the action’s target object type.

#### Signature

`public String getTargetSobjectType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getType()

Returns a create or custom Visualforce action.

#### Signature

`public String getType()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getVisualforcePageName()

If Visualforce is used, returns the name of the associated page for the action.

#### Signature

`public String getVisualforcePageName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getVisualforcePageUrl()

Returns the URL of the Visualforce page associated with the action.

#### Signature

`public String getVisualforcePageUrl()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getWidth()

If a custom action is created, returns the width in pixels of the action pane.

#### Signature

`public Integer getWidth()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

