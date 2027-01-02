---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a61b8f4e8597b20ad8faa252f2278047d9094dbd9f5d18905451b82842012dcc
title: PlatformAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-platformaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-platformaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2322067c20eca86bccfa387c871915dc376a45718a7cfcf48475d6c436a4d63
products:
  - Salesforce Platform
---
# PlatformAction

PlatformAction is a virtual read-only object. It enables you to query for actions displayed in the UI, given a user, a context, device format, and a record ID. Examples include standard and custom buttons, quick actions, and productivity actions.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ActionListContext

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Required. The list context this action applies to.
- **Possible values:**
  - **Assistant** — Assistant
  - **BannerPhoto** — BannerPhoto
  - **Chatter** — Chatter
  - **Dockable** — Dockable
  - **FeedElement** — FeedElement
  - **Flexipage** — Flexipage
  - **Global** — Global
  - **ListView** — ListView
  - **ListViewDefinition** — ListViewDefinition
  - **ListViewRecord** — ListViewRecord
  - **Lookup** — Lookup
  - **MruList** — MruList
  - **MruRow** — MruRow
  - **ObjectHomeChart** — ObjectHomeChart
  - **Photo** — Photo
  - **Record** — Record
  - **RecordEdit** — RecordEdit
  - **RelatedList** — RelatedList
  - **RelatedListRecord** — RelatedListRecord

### ActionTarget

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 35.0
- **Description:** The URL to invoke or describe the action when the action is invoked. If the action is a standard button overridden by a Visualforce page, the ActionTarget returns the URL of the Visualforce page, such as `/apex/pagename`.

### ActionTargetType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the target when this action is triggered.
- **Possible values:**
  - **Describe** — Describe — applies to actions with a user interface, such as quick actions
  - **Invoke** — Invoke — applies to actions with no user interface, such as action links or invocable actions
  - **Visualforce** — Visualforce — applies to standard buttons overridden by a Visualforce page

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Category

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Applies only to action links. Denotes whether the action link shows up in the feed item list of actions or the overflow list of actions.
- **Possible values:**
  - **Primary** — Primary
  - **Overflow** — Overflow

### ConfirmationMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Applies only to action links. The message to display before the action is invoked. Field is null if no confirmation is required before invoking the action.

### DeviceFormat

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies which action icon the PlatformAction query returns. If this field isn’t specified, it defaults to Phone.
- **Possible values:**
  - **Aloha** — Aloha
  - **Desktop** — Desktop
  - **Phone** — Phone
  - **Tablet** — Tablet

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID for the PlatformAction. If the action doesn’t have an ID, its API name is used.

### GroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a group of action links.

### IconContentType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The content type—such as .jpg, .gif, or .png—of the icon for this action. Applies to both custom and standard icons assigned to actions.

### IconHeight

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The height of the icon for this action. Applies only to standard icons.

### IconUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The URL of the icon for this action.

### IconWidth

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The width of the icon for this action. Applies only to standard icons.

### InvocationStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the action within the feed item. Applies to action links only.
- **Possible values:**
  - **Failed** — Failed
  - **New** — New
  - **Pending** — Pending
  - **Successful** — Successful

### InvokedByUserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who most recently invoked this action within the current feed item. Applies to action links only.

This is a relationship field.
- **Relationship name:** InvokedByUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### IsGroupDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Denotes whether this action is the default in an action link group. False for other action types. Applies to action links only.

### IsMassAction

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 38.0
- **Description:** Indicates whether the action can be performed on multiple records.

### Label

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The label to display for this action.

### OpenType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 47.0

### PrimaryColor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The primary color of the icon for this action.

### RelatedListRecordId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** Represents the ID of a record in an object’s related list.

### RelatedSourceEntity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** When the `ActionListContext` is RelatedList or RelatedListRecord, this field represents the API name of the related list to which the action belongs.

### RetrievalMode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 49.0

### Section

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 35.0
- **Description:** The section of the user interface the action resides in. Applicable only to Lightning Experience. Valid values are:

- ActivityComposer
- CollaborateComposer
- NotesComposer
- Page
- SingleActionLinks

This field is available in API version 35.0 and later.
- **Possible values:**
  - **ActivityComposer** — ActivityComposer
  - **CollaborateComposer** — CollaborateComposer
  - **NotesComposer** — NotesComposer
  - **Page** — Page
  - **SingleActionLinks** — SingleActionLinks

### SourceEntity

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. The object or record with which this action is associated.

### Subtype

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The subtype of the action. For quick actions, the subtype is `QuickActionType`. For custom buttons, the subtype is `WebLinkTypeEnum`. For action links, subtypes are `Api`, `ApiAsync`, `Download`, and `Ui`. Standard buttons and productivity actions have no subtype.

### TargetObject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** The type of object record the action creates, such as a contact or opportunity.

### TargetUrl

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** The URL that a custom button or link points to.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of the action.
- **Possible values:**
  - **ActionLink** — ActionLink — An indicator on a feed element that targets an API, a web page, or a file, represented by a button in the Salesforce Chatter feed UI.
  - **CustomButton** — CustomButton — When clicked, opens a URL or a Visualforce page in a window or executes JavaScript.
  - **InvocableAction** — InvocableAction
  - **ProductivityAction** — ProductivityAction — Productivity actions are predefined and attached to a limited set of objects. Productivity actions include Send Email, Call, Map, View Website, and Read News. Except for the Call action, you can’t edit productivity actions.
  - **QuickAction** — QuickAction — A global or object-specific action.
  - **StandardButton** — StandardButton — A predefined Salesforce button such as New, Edit, and Delete.

## Usage

PlatformAction can be described using describeSObject().

You can directly query for PlatformAction. For example, this query returns all fields for actions associated with each of the records of the listed objects:

```
SELECT ExternalId, ActionTargetType, ActionTargetUrl, ApiName, Category,
      ConfirmationMessage, ExternalId, GroupId, UiTheme, IconUrl, IconContentType, 
      IconHeight, IconWidth, PrimaryColor, InvocationStatus, InvokedByUserId, 
      IsGroupDefault, Label, LastModifiedDate, Subtype, SourceEntity, Type 
FROM PlatformAction 
WHERE SourceEntity IN ('001xx000003DGsH', '001xx000003DHBq', ‘Task’) AND 
      ActionListContext = ‘Record’;
```

**note:** To query PlatformAction, provide the `ActionListContext` and `SourceEntity`. If you query for `ActionListContext` with a value of `RelatedList`, and don't specify a `RelatedSourceEntity`, the query returns the API name of the related list. In API v43.0 and before, `SourceEntity = 'Object API Name' and ActionListContext = 'ListView'` is an invalid combination to fetch quick actions in a SOQL query. Use `SourceEntity = 'Object ID' and ActionListContext = 'ListView'` instead.

This query uses multiple `ActionListContext` values in its `WHERE` clause to return all actions in the Lightning Experience user interface (`DeviceFormat = 'Desktop'`) for the specified object:

```
SELECT ActionListContext, Label, Type, Subtype, Section, SourceEntity,
     RelatedSourceEntity, ActionTarget, ActionTargetType, ApiName, Category, 
     ConfirmationMessage, DeviceFormat, ExternalId, GroupId, IconContentType, 
     IconHeight, IconUrl, IconWidth, Id, InvocationStatus, InvokedByUserId, 
     IsGroupDefault, LastModifiedDate, PrimaryColor 
FROM PlatformAction 
WHERE ActionListContext IN ('Record','Chatter','RelatedList') AND 
      SourceEntity = '001xx000003DlvX' AND 
      DeviceFormat = 'Desktop'
```

