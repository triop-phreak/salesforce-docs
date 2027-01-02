---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 985548fba63f4788124c2acf5dd9938093306a2750de71d6f035970f74a64847
title: User Interface API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/references/generated-api-specs/user-interface.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/references/user-interface
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285c8283e90903fd787d7b3866c291a368f5a175a3e3c17a47a9f5217493307e
products:
  - Salesforce Platform
---
User Interface API

# User Interface API

**Version:** 69.0

## Servers

*   `https://{MyDomainName}.my.salesforce.com/services/data/v69.0` API server for your Salesforce org.
    *   ``MyDomainName (default None) Your org's My Domain name, which is used as a subdomain for the URLs that Salesforce uses to serve your org. For example, if your Lightning URL is `https://yourcompanyname.lightning.force.com`, then your My Domain name is `yourcompanyname`. Find your My Domain name and login URL on the My Domain page in Setup, or use the `getMyDomainName()` method in the Apex Domain class.``

## Tags

### Actions

Use these resources to get data and metadata about actions displayed in the Salesforce UI. Examples include standard and custom buttons, quick actions, and productivity actions.

### Apps

Use these resources to get data and metadata for apps displayed in the Salesforce UI.

### Favorites

Use these resources to create and update a single favorite or a collection of favorites, and to get favorites usage information. These resources make it easy to build UI for favorites.

### Lists

Use these resources to get data and metadata about list views and related lists displayed in the Salesforce UI.

### Records

Use these resources to get metadata and data about objects and records. These resources make it easy to build Salesforce UI.

### Sessions

Use these resources to get session information, such as the Cross-Site Request Forgery (CSRF) token for your session.

### Themes

Use these resources to get theme and branding information for your Salesforce org.

### ⚠️ Deprecated

These User Interface API resources are deprecated and should not be used in new implementations.

## Operations

### GET Get Lightning Page Actions

`GET /ui-api/actions/flexipage/{flexipageNames}`

Operation ID: `getFlexipageActions`. Tags: Actions.

Exposes presentation-ready action data about specific flexipageNames.

Get the actions on Lightning pages (FlexiPages).

_Available in: v41.0_

#### Parameters

*   `flexipageNames` (path, array of string, required) A Lightning page name, or a comma-delimited list of Lightning page names.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a Lightning page named
# `{MyNewLightningPage}`. The page has quick actions for logging a call and
# creating an account. To get information about all the actions on this page,
# make this request:

GET /services/data/v68.0/ui-api/actions/flexipage/MyNewLightningPage
```

### GET Get Global Actions

`GET /ui-api/actions/global`

Operation ID: `getGlobalActions`. Tags: Actions.

Exposes presentation-ready action data for Global context.

Get the actions in the Global Actions menu.

_Available in: v41.0_

#### Parameters

*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, ActionRetrievalMode)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a **New Opportunity** global action, among
# other actions. To get information about global actions, make this request:

GET /services/data/v68.0/ui-api/actions/global
```

### GET Get a Quick Action Layout

`GET /ui-api/actions/layout/{actionApiName}`

Operation ID: `getActionLayout`. Tags: Actions.

Returns a Quick Action layout.

Get information about the record layout used by a Create a Record or Update a Record quick action.

_Available in: v58.0_

#### Parameters

*   `actionApiName` (path, string, required) The API name of a quick action.
*   `objectApiName` (query, string)
    
    API name of the object.
    
    _Available in: v60.0_
    
*   `recordTypeId` (query, string)
    
    ID of the record type.
    
    _Available in: v60.0_
    

#### Responses

*   **200** _Quick Action Layout_ The record layout used by the quick action.
    
    Media type: `application/json`. Schema: `QuickActionLayout`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example returns information about the record layout used by the Create
# Case quick action on the Account object.

GET /services/data/v68.0/ui-api/actions/layout/Account.CreateCase
```

### GET Get List View Chart Actions

`GET /ui-api/actions/list-view-chart/{objectApiName}`

Operation ID: `getActionListViewChart`. Tags: Actions.

Exposes presentation-ready action data about specific list-view-chart objectApiNames.

Get the chart actions on list views.

_Available in: v41.0_

**Note**: Currently, only ListViewChartInstance is valid for `${objectApiName}`.

#### Parameters

*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets the chart actions on a list view.

GET /services/data/v68.0/ui-api/actions/list-view-chart/ListViewChartInstance

# The request returns a list of chart actions on the list view and the URLs of
# the request and subrequests.
```

### GET Get List View Record Actions

`GET /ui-api/actions/list-view-record/{recordIds}`

Operation ID: `getListViewRecordActions`. Tags: Actions.

Exposes presentation-ready action data about specific list view recordIds.

Get the record actions on list views.

_Available in: v41.0_

#### Parameters

*   `recordIds` (path, array of string, required) A single record ID, or a comma-delimited list of record IDs.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Account lists view containing several
# Account records. Each Account record has an Edit and Delete record action. In
# Lightning, these actions display in a drop-down list for each record. To get
# information about the actions on a particular record with an ID of
# `001R0000003IDlwIAG`, make this request:

GET /services/data/v68.0/ui-api/actions/list-view-record/001R0000003IDlwIAG

# The request returns a list of the record actions for the record and the URLs
# of the request and subrequests.
```

### GET Get List View Header Actions

`GET /ui-api/actions/list-view/{listViewIds}`

Operation ID: `getActionListView`. Tags: Actions.

Exposes presentation-ready action data about specific list-view listViewIds.

Get the header actions on list views.

_Available in: v41.0_

#### Parameters

*   `listViewIds` (path, array of string, required) A single list view ID, or a comma-delimited list of list view IDs.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Accounts list view with an ID of
# `00BR0000000WYY9MAO`. This list view has Sort and New header actions, among
# other actions. To get information about the header actions on this list view,
# make this request:

GET /services/data/v68.0ui-api/actions/list-view/00BR0000000WYY9MAO

# The request returns a list of header actions on the list view and the URLs of
# the request and subrequests.
```

### GET Get Lookup Field Actions

`GET /ui-api/actions/lookup/{objectApiNames}`

Operation ID: `getLookupActions`. Tags: Actions.

Exposes presentation-ready action data about specific lookup objectApiNames.

Get the actions on lookup fields.

_Available in: v41.0_

#### Parameters

*   `objectApiNames` (path, array of string, required) A lookup field name, or a comma-delimited list of lookup field names.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a lookup field on a New Account dialog box.
# To get information about the actions on this lookup field, make this request:

GET /services/data/v68.0/ui-api/actions/lookup/Account
```

### GET Get MRU List View Actions

`GET /ui-api/actions/mru-list/{objectApiNames}`

Operation ID: `getActionMruList`. Tags: Actions.

Exposes presentation-ready action data about specific mru-list objectApiNames.

Get the header actions on the most recently used (MRU) list view for objects.

_Available in: v41.0_

#### Parameters

*   `objectApiNames` (path, array of string, required) An object name, or a comma-delimited list of object names.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a most recently used Accounts list view. To
# get information about the header actions on this list view, make this request:

GET /services/data/v68.0/ui-api/actions/mru-list/Account

# The request returns a list of header actions on the list view and the URLs of
# the request and subrequests.
```

### POST Perform Quick Actions

`POST /ui-api/actions/perform-quick-action/{actionApiName}`

Operation ID: `performQuickAction`. Tags: Actions.

UI API resource for performing quick actions.

Perform a quick action that creates or updates a record.

_Available in: v57.0_

#### Parameters

*   `actionApiName` (path, string, required) The API name of a quick action.

#### Request body (required)

Perform a quick action that creates or updates a record.

_Available in: v57.0_

Media type: `application/json`. Schema: `PerformActionInput`.

#### Responses

*   **200** _Quick Action Execution_ The results that are returned when a quick action executes.
    
    Media type: `application/json`. Schema: `QuickActionExecution`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example uses a request body to create a Contact for an Account.

POST /services/data/v68.0/ui-api/actions/perform-quick-action/Account.CreateContact

{
  "apiName": "Contact",
  "contextId": "001RO000003zKtEYAU",  
  "fields": {
    "LastName": "Rogers"
    "Title": "VP, Facilities"
  }
}
```

### PATCH Update a Record with a Quick Action

`PATCH /ui-api/actions/perform-quick-action/{actionApiName}`

Operation ID: `performUpdateRecordQuickAction`. Tags: Actions.

UI API resource for performing quick actions.

Perform an Update a Record quick action. To perform a quick action that creates or updates a record, you can also use the POST method.

_Available in: v58.0_

#### Parameters

*   `actionApiName` (path, string, required) The API name of a quick action.

#### Request body (required)

Perform a quick action that creates or updates a record.

_Available in: v58.0_

Media type: `application/json`. Schema: `PerformActionInput`.

#### Responses

*   **200** _Quick Action Execution_ The results that are returned when a quick action executes.
    
    Media type: `application/json`. Schema: `QuickActionExecution`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example updates fields on an Account.

PATCH /services/data/v68.0/ui-api/actions/perform-quick-action/Account.UpdateAccount

{
  "apiName": "Account",
  "contextId": "001RO000003zKsYYAU",
  "fields": {
    "Type": "Prospect",
    "Phone": "(785) 241-6200"
  }
}
```

### GET Get Photo Actions

`GET /ui-api/actions/photo/{recordIds}`

Operation ID: `getPhotoActions`. Tags: Actions.

Exposes presentation-ready action data for photo of recordIds.

Get the photo actions for pages. Currently, only group and user pages support photo actions.

_Available in: v41.0_

#### Parameters

*   `recordIds` (path, array of string, required) A single record ID, or a comma-delimited list of record IDs.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a Group tab with a record ID of
# `0F9R00000000182KAA`. To get information about the photo actions on the tab,
# make this request:

GET /services/data/v68.0/ui-api/actions/photo/0F9R00000000182KAA
```

### GET Get Record Detail Actions

`GET /ui-api/actions/record/{recordIds}`

Operation ID: `getRecordActions`. Tags: Actions.

Exposes presentation-ready action data about specific recordIds.

Get the actions on record detail pages.

_Available in: v41.0_

#### Parameters

*   `recordIds` (path, array of string, required) A single record ID, or a comma-delimited list of record IDs.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, ActionRetrievalMode)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Account record detail page with a record
# ID of `001R0000003IDlwIAG`. The page has some standard buttons and quick
# actions. To get information about all the actions on this page, make this
# request:

GET /services/data/v68.0/ui-api/actions/record/001R0000003IDlwIAG

# The request returns a list of actions on the page and the URLs of the request
# and subrequests.
```

### POST Get a Batch of Related List Actions with a Request Body

`POST /ui-api/actions/record/{recordIds}/related-list/batch`

Operation ID: `postRelatedListsActions`. Tags: Actions.

Exposes presentation-ready action data about specific recordId for the RelatedList subcontexts relatedListIds.

Get the actions on a batch of related lists for a record. This resource uses the POST method so you can enter request parameters in the request body instead using complex URL parameters.

_Available in: v57.0_

#### Parameters

*   `recordIds` (path, array of string, required) The 15 or 18 character ID of a record.

#### Request body

Get the actions on a batch of related lists for a record.

_Available in: v57.0_

Media type: `application/json`. Schema: `ActionRelatedListsBatchInput`.

_Example: example\_1_ Payload 1

```
{
  "relatedListsActionParameters": [
    {
      "relatedListId": "Contacts",
      "apiNames": [
        "New"
      ],
      "retrievalMode": "All"
    },
    {
      "relatedListId": "Opportunities",
      "apiNames": [
        "New"
      ],
      "retrievalMode": "All"
    }
  ]
}
```

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
{
  "relatedListsActionParameters": [
    {
      "relatedListId": "Contacts",
      "apiNames": [
        "New"
      ],
      "retrievalMode": "All"
    },
    {
      "relatedListId": "Opportunities",
      "apiNames": [
        "New"
      ],
      "retrievalMode": "All"
    }
  ]
}
```

### GET Get a Batch of Related List Actions with URL Parameters

`GET /ui-api/actions/record/{recordIds}/related-list/batch/{relatedListIds}`

Operation ID: `getRelatedListsActionsByRelatedListIds`. Tags: Actions.

Exposes presentation-ready action data about specific recordId for the RelatedList subcontexts relatedListIds.

Get the actions on a batch of related lists for a record via URL parameters.

_Available in: v50.0_

#### Parameters

*   `recordIds` (path, array of string, required) The 15 or 18 character ID of a record.
*   `relatedListIds` (path, array of string, required) (Optional) A comma-delimited list of related list IDs. When this parameter isn’t specified, the request returns all related list actions for the specified record.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, ActionRetrievalMode)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Account record detail page with a record
# ID of `001R0000003IDlwIAG`. The page has some related lists, including tasks
# and events. To get information about all the related list actions on this
# page, make this request.

GET /services/data/v68.0/ui-api/actions/record/001R0000003IDlwIAG/related-list/batch
```

### GET Get Related List Actions with URL Parameters

`GET /ui-api/actions/record/{recordIds}/related-list/{relatedListId}`

Operation ID: `getRelatedListActionsByRelatedListId`. Tags: Actions.

Exposes presentation-ready action data about specific recordId for the RelatedList subcontexts relatedListIds.

Get the actions on related lists on a record detail page via URL parameters.

_Available in: v41.0_

#### Parameters

*   `recordIds` (path, array of string, required) The 15 or 18 character ID of a record.
*   `relatedListId` (path, string, required) (Optional) A related list ID. If this parameter isn’t specified, the request returns all related list actions for the specified record. To get actions for a batch of related lists, see [Get a Batch of Related List Actions with URL Parameters](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Actions/operation/getRelatedListsActionsByRelatedListIds) or [Get a Batch of Related List Actions with a Request Body](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Actions/operation/postRelatedListsActions).
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `retrievalMode` (query, ActionRetrievalMode)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Account record detail page with a record
# ID of `001R0000003IDlwIAG`. The page has some related lists, including tasks
# and events. To get information about all the related list actions on this
# page, make this request.

GET /services/data/v68.0/ui-api/actions/record/001R0000003IDlwIAG/related-list
```

### POST Get Related List Actions with a Request Body

`POST /ui-api/actions/record/{recordIds}/related-list/{relatedListId}`

Operation ID: `postRelatedListActionsByRelatedListId`. Tags: Actions.

Exposes presentation-ready action data about specific recordId for the RelatedList subcontexts relatedListIds.

Get the actions on related lists for a record detail page. This resource uses the POST method so you can enter request parameters in the request body instead using complex URL parameters.

_Available in: v57.0_

#### Parameters

*   `recordIds` (path, array of string, required) The 15 or 18 character ID of a record.
*   `relatedListId` (path, string, required) (Optional) A related list ID. If this parameter isn’t specified, the request returns all related list actions for the specified record. To get actions for a batch of related lists, see [Get a Batch of Related List Actions with URL Parameters](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Actions/operation/getRelatedListsActionsByRelatedListIds) or [Get a Batch of Related List Actions with a Request Body](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Actions/operation/postRelatedListsActions).

#### Request body

Get the actions on related lists on a record detail page.

_Available in: v57.0_

Media type: `application/json`. Schema: `ActionInput`.

_Example: example\_1_ Payload 1

```
{
  "apiNames": [
    "New"
  ],
  "retrievalMode": "All"
}
```

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
{
  "apiNames": [
    "New"
  ],
  "retrievalMode": "All"
}
```

### GET Get Record Edit Actions

`GET /ui-api/actions/record/{recordId}/record-edit`

Operation ID: `getRecordEditActions`. Tags: Actions.

Exposes presentation-ready action data about specific recordId under the RecordEdit subcontext.

Get the actions on a record edit page.

_Available in: v41.0_

#### Parameters

*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Account page with a record ID of
# `001R0000003IDlwIAG`. To get information about all the actions on the edit
# page for this record, make this request:

GET /services/data/v68.0/ui-api/actions/record/001R0000003IDlwIAG/record-edit
```

### GET Get Related List Record Actions

`GET /ui-api/actions/record/{recordId}/related-list-record/{relatedListRecordIds}`

Operation ID: `getRelatedListRecordActions`. Tags: Actions.

Exposes presentation-ready action data about specific recordId under the related-list-record relatedListRecordIds.

Get the actions on records in related lists.

_Available in: v41.0_

#### Parameters

*   `relatedListRecordIds` (path, array of string, required) A related list record ID, or a comma-delimited list of related list record IDs.
*   `actionTypes` (query, array of string)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
*   `apiNames` (query, array of string)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v49.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.
*   `retrievalMode` (query, string)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v49.0_
    
*   `sections` (query, array of string)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Action_ The actions for a single record or a collection of records.
    
    Media type: `application/json`. Schema: `Action`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have an Account record detail page with a record
# ID of `001R0000003IDlwIAG`. The page has a Contacts related list, and one of
# the Contacts has a record ID of `003R0000007qfC7`. To get information about
# the actions for this contact, make this request:

GET /services/data/v68.0/ui-api/actions/record/001R0000003IDlwIAG/related-list-record/003R0000007qfC7
```

### GET Get Apps

`GET /ui-api/apps`

Operation ID: `getAccessibleApps`. Tags: Apps.

Retrieves the list of apps accessible for current user

Get metadata for all the apps a user has access to. Metadata for the selected app includes tabs on the app’s navigation bar. Metadata for other apps doesn’t include tabs on the navigation bar.

_Available in: v43.0_

#### Parameters

*   `formFactor` (query, FormFactorEnum, required)
    
    The form factor for each app that the user has access to.
    
    *   `Large` —App supports the desktop display size.
    *   `Medium` —App supports the tablet display size.
    *   `Small` —App supports the phone display size.
    
    _Available in: v43.0_
    
*   `userCustomizations` (query, boolean)
    
    If `true`, gets custom and standard navigation tabs. If false, gets only standard navigation tabs.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _Apps_ A list of apps that the current user has access to.
    
    Media type: `application/json`. Schema: `Apps`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say that the user has access to three apps: Service,
# Marketing, and Bolt Solutions. To get metadata for all the apps, make this
# request:

GET /services/data/v68.0/ui-api/apps?formFactor=Large

# The request returns metadata for the apps and their associated navigation
# tabs.
```

### GET Get Last Selected App

`GET /ui-api/apps/selected`

Operation ID: `getSelectedApp`. Tags: Apps.

Retrieves an app current user last selected or should see by default

Retrieves the app the current user last selected or the app the user sees by default.

_Available in: v43.0_

#### Parameters

*   `formFactor` (query, FormFactorEnum, required)
    
    The form factor for each app that the user has access to.
    
    *   `Large` —App supports the desktop display size.
    *   `Medium` —App supports the tablet display size.
    *   `Small` —App supports the phone display size.
    
    _Available in: v43.0_
    
*   `userCustomizations` (query, boolean)
    
    If `true`, gets custom and standard navigation tabs. If false, gets only standard navigation tabs.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _App_ The metadata for a single app.
    
    Media type: `application/json`. Schema: `App`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get metadata for the last selected app, make this request:

GET /services/data/v68.0/ui-api/apps/selected?formFactor=Large

# The request returns metadata for the app and its associated navigation items.
```

### GET Get an App

`GET /ui-api/apps/{appId}`

Operation ID: `getAppByID`. Tags: Apps.

Endpoint to perform actions on a given app like fetching metadata for the given app and setting an app as selected app for the user

Get the metadata for an app.

_Available in: v43.0_

#### Parameters

*   `appId` (path, string (Id), required) The ID of an app.  
    Pattern: ^(06m)\\w\*.
*   `formFactor` (query, FormFactorEnum, required)
    
    The form factor for each app that the user has access to.
    
    *   `Large` —App supports the desktop display size.
    *   `Medium` —App supports the tablet display size.
    *   `Small` —App supports the phone display size.
    
    _Available in: v43.0_
    
*   `userCustomizations` (query, boolean)
    
    If `true`, gets custom and standard navigation tabs. If false, gets only standard navigation tabs.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _App_ The metadata for a single app.
    
    Media type: `application/json`. Schema: `App`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say that the user has an app with an ID of
# `06mRM000000AFIrYAO`. To get metadata for this app, make this request:

GET /services/data/v68.0/ui-api/apps/06mRM000000AFIrYAO?formFactor=Large

# The request returns metadata for the app and its associated navigation tabs.
```

### PATCH Update Last Selected App

`PATCH /ui-api/apps/{appId}`

Operation ID: `setSelectedApp`. Tags: Apps.

Endpoint to perform actions on a given app like fetching metadata for the given app and setting an app as selected app for the user

Returns metadata for an app, and saves an app as the last selected for a user.

_Available in: v43.0_

#### Parameters

*   `appId` (path, string (Id), required) The ID of an app.  
    Pattern: ^(06m)\\w\*.
*   `formFactor` (query, FormFactorEnum, required)
    
    The form factor for each app that the user has access to.
    
    *   `Large` —App supports the desktop display size.
    *   `Medium` —App supports the tablet display size.
    *   `Small` —App supports the phone display size.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _App_ The metadata for a single app.
    
    Media type: `application/json`. Schema: `App`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say that the user has an app with an ID of
# `06mRM000000AFIrYAO`. To get metadata for this app, make this request:
#
# The PATCH request doesn’t require a request body.

PATCH /services/data/v68.0/ui-api/apps/06mRM000000AFIrYAO?formFactor=Large

# The request returns metadata for the app and its associated navigation tabs.
# It also updates the last selected app to be this app.
```

### GET Get Personalized Navigation Items

`GET /ui-api/apps/{appId}/user-nav-items`

Operation ID: `getUserNavItems`. Tags: Apps.

Exposes presentation data for personalize my nav.

Get a user’s personalized navigation items (tabs).

_Available in: v43.0_

#### Parameters

*   `appId` (path, string (Id), required) The ID of an app.  
    Pattern: ^(06m)\\w\*.
*   `formFactor` (query, FormFactorEnum)
    
    The form factor for each app that the user has access to.
    
    *   `Large` —App supports the desktop display size.
    *   `Medium` —App supports the tablet display size.
    *   `Small` —App supports the phone display size.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _Navigation Items_ An ordered list of navigation items (tabs) for the current user.
    
    Media type: `application/json`. Schema: `NavItems`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get a user’s personalized navigation tabs for an app, make this request
# using the app ID:

GET /services/data/v68.0/ui-api/apps/06mRM000000AFIrYAO/user-nav-items
```

### PUT Update Personalized Navigation Items

`PUT /ui-api/apps/{appId}/user-nav-items`

Operation ID: `setUserNavItems`. Tags: Apps.

Exposes presentation data for personalize my nav.

Updates the order of a user’s personalized navigation items (tabs) and adds a navigation item to the list in the order specified.

_Available in: v47.0_

#### Parameters

*   `appId` (path, string (Id), required) The ID of an app.  
    Pattern: ^(06m)\\w\*.

#### Request body (required)

Media type: `application/json`. Schema: `NavItemsInput`.

#### Responses

*   **200** _Navigation Items_ An ordered list of navigation items (tabs) for the current user.
    
    Media type: `application/json`. Schema: `NavItems`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To update the order that navigation items display in an app and add an item to
# the list, make this request using the app’s ID.

PUT /services/data/v68.0/ui-api/apps/06mRM000000U6pOYAS/user-nav-items

# The request body contains the list of navigation items in the order they
# should appear. To add a navigation item, include a `pageReference` describing
# the item.

{
  "navItems": [
    {
      "id": "0QkRM00000058lN0AQ"
    },
    {
      "id": "0QkRM00000058lR0AQ",
      "label": "My Top Account"
    },
    {
      "pageReference": {
        "type": "standard__objectPage",
        "attributes": {
          "objectApiName": "Dashboard",
          "actionName": "home"
        },
        "state": {}
      }
    }
  ]
}
```

_Example: Example 2 · HTTP_

```
# The request returns metadata for the navigation items associated with this
# app.

{
  "currentPageUrl": "/services/data/v68.0/ui-api/apps/06mRM000000U6pOYAS/user-nav-items?formFactor=large",
  "navItems": [
    {
      "availableInClassic": true,
      "availableInLightning": true,
      "color": "2ECBBE",
      "content": "https://yourinstance.salesforce.com/00O/o",
      "custom": false,
      "developerName": "standard-report",
      "iconUrl": "https://yourinstance.salesforce.com/img/icon/t4v35/standard/report_120.png",
      "id": "0QkRM00000058lN0AQ",
      "itemType": "Entity",
      "label": "Cars",
      "objectApiName": "Car__c",
      "objectLabel": "Car",
      "objectLabelPlural": "Cars",
      "pageReference": {
        "attributes": {
          "objectApiName": "Car__c",
          "actionName": "home"
        },
        "state": {},
        "type": "standard__objectPage"
      },
      "standardType": null
    },
    {
      "availableInClassic": false,
      "availableInLightning": true,
      "color": "7F8DE1",
      "content": "001RM000004QlpqYAC",
      "custom": true,
      "developerName": null,
      "iconUrl": "https://yourinstance.salesforce.com/img/icon/t4v35/standard/account_120.png",
      "id": "0QkRM00000058lR0AQ",
      "itemType": "Record",
      "label": "My Top Account",
      "objectApiName": "Account",
      "objectLabel": "Account",
      "objectLabelPlural": "Accounts",
      "pageReference": {
        "attributes": {
          "recordId": "001RM000004QlpqYAC",
          "objectApiName": "Account",
          "actionName": "view"
        },
        "state": {},
        "type": "standard__recordPage"
      },
      "standardType": null
    },
    {
      "availableInClassic": true,
      "availableInLightning": true,
      "color": "EF6E64",
      "content": "https://yourinstance.salesforce.com/01Z/o",
      "custom": false,
      "developerName": "standard-Dashboard",
      "iconUrl": "https://yourinstance.salesforce.com/img/icon/t4v35/standard/dashboard_120.png",
      "id": "0QkRM00000058ll0AA",
      "itemType": "Standard",
      "label": "Dashboards",
      "objectApiName": "Dashboard",
      "objectLabel": "Dashboard",
      "objectLabelPlural": "Dashboards",
      "pageReference": {
        "attributes": {
          "objectApiName": "Dashboard",
          "actionName": "home"
        },
        "state": {},
        "type": "standard__objectPage"
      },
      "standardType": "Dashboards"
    }
  ],
  "nextPageUrl": null
}
```

### GET Get Duplicate Management Configuration for a Specified Object

`GET /ui-api/duplicates/{objectApiName}`

Operation ID: `getDedupeConfig`. Tags: Records.

Get duplicate management configuration for a specific entity object

Learn whether duplicate management is configured for the specified object. If duplicate management is configured, learn about the object's duplicate rules and matching rules. Use the information in the response to know when to check for duplicate records.

_Available in: v50.0_

#### Parameters

*   `objectApiName` (path, string, required) The API name of a [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object.
*   `recordTypeId` (query, string)
    
    The record type ID (RecordType object) used to return the correct duplicate configuration. This field is optional, except for the Person Account object. If you’re searching for duplicate Person Account records, you must specify the Person Account record type ID here.
    
    _Available in: v52.0_
    

#### Responses

*   **200** _Duplicates Configuration_ Contains information about duplicate management configuration for an object. Learn whether duplicate management is configured, which fields are used to determine whether duplicate records exist, and which duplicate rules are active.
    
    Media type: `application/json`. Schema: `DuplicatesConfiguration`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# Use the following request to learn what duplicate management is configured for
# the custom object Movie.

GET /ui-api/duplicates/Movie__c

# The response tells you that duplicate management is configured, and that the
# fields `Name` and `Year` are used to check for duplicates.

// duplicate rules and matching rules are configured for Movie
dedupeEnabled: true

// these fields are used to check for duplicate records
dedupeFields
0: Name
1: Year__c
...

# From the preceding response, you know to check the `Name` and `Year` fields
# when adding or updating a Movie record. For example, you can check if a movie
# with the name "Aliens" and the release year "1986" already exists.

ui-api/predupe{
"apiName" : "Movie__c",
"fields" :
{"Name": "Aliens",
  "Year__c": "1986"
}
```

### GET Get Favorites

`GET /ui-api/favorites`

Operation ID: `getFavorites`. Tags: Favorites.

Use these resources to create and update a single favorite or a collection of favorites, and to get favorites usage information. These resources make it easy to build UI for favorites.

Get all of a user’s favorites.

_Available in: v41.0_

#### Responses

*   **200** _Favorite Collection_ A list of favorites.
    
    Media type: `application/json`. Schema: `FavoriteCollection`.
    

### POST Create a Favorite

`POST /ui-api/favorites`

Operation ID: `addFavorite`. Tags: Favorites.

Use these resources to create and update a single favorite or a collection of favorites, and to get favorites usage information. These resources make it easy to build UI for favorites.

Create a favorite.

_Available in: v41.0_

#### Parameters

*   `name` (query, string)
    
    The name of the favorite.
    
    _Available in: v41.0_
    
*   `sortOrder` (query, integer)
    
    The sort order of the favorite, from 1 to N.
    
    _Available in: v41.0_
    
*   `target` (query, string, required)
    
    The record, API name, or content being favorited.
    
    _Available in: v41.0_
    
*   `targetType` (query, FavoriteTargetTypeEnum, required)
    
    The type of favorite. One of these values:
    
    *   `ListView` —A favorited list view.
    *   `ObjectHome` —A favorited object home.
    *   `Record` —A favorited record.
    *   `Tab` —A favorited tab.
    
    _Available in: v41.0_
    

#### Request body

A favorite to create or update.

_Available in: v41.0_

Media type: `application/json`. Schema: `FavoriteInput`.

#### Responses

*   **200** _Favorite_ A single favorite.
    
    Media type: `application/json`. Schema: `Favorite`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
POST /ui-api/favorites/

{
  name: "Most Important Accounts",
  sortOrder: 1
  target: "00BR0000000tTTwMAM",
  targetType: "ListView"
}
```

### PUT Update a Batch of Favorites

`PUT /ui-api/favorites/batch`

Operation ID: `updateFavorites`. Tags: Favorites.

Modifies all favorites in a batch.

Update all favorites at once. The sort order is updated to the given relative ordering. Any favorites missing from the request body are deleted.

_Available in: v41.0_

#### Request body (required)

Media type: `application/json`. Schema: `FavoriteBatchCollectionInput`.

#### Responses

*   **200** _Favorite Collection_ A list of favorites.
    
    Media type: `application/json`. Schema: `FavoriteCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
{
  favorites: [
  {
    id: "0MVR00000004DhnOAE",
    name: "Q4 Perf"
  }, { 
    id: "0MVR00000004DhsOAE"
  }, {
    id: "0MVR00000004DiGOAU"
  }, {
    id: "0MVR000000001e2OAA",
    name: "Office Group"
  }, {
    id: "0MVR00000004GGlOAM"
  }}]
}
```

### GET Get a Favorite

`GET /ui-api/favorites/{favoriteId}`

Operation ID: `getFavorite`. Tags: Favorites.

Access to individual favorites.

Get a favorite.

_Available in: v41.0_

#### Parameters

*   `favoriteId` (path, string (Id), required) The ID of a favorite.  
    Pattern: ^(0MV)\\w\*.

#### Responses

*   **200** _Favorite_ A single favorite.
    
    Media type: `application/json`. Schema: `Favorite`.
    

### DELETE Delete a Favorite

`DELETE /ui-api/favorites/{favoriteId}`

Operation ID: `unfavorite`. Tags: Favorites.

Access to individual favorites.

Delete a favorite.

_Available in: v41.0_

#### Parameters

*   `favoriteId` (path, string (Id), required) The ID of a favorite.  
    Pattern: ^(0MV)\\w\*.

#### Responses

*   **200** Deleting a record returns a 200 HTTP status code.

### PATCH Update a Favorite

`PATCH /ui-api/favorites/{favoriteId}`

Operation ID: `reorderFavorite`. Tags: Favorites.

Access to individual favorites.

Update a favorite.

_Available in: v41.0_

#### Parameters

*   `favoriteId` (path, string (Id), required) The ID of a favorite.  
    Pattern: ^(0MV)\\w\*.
*   `name` (query, string)
    
    The name of the favorite.
    
    _Available in: v41.0_
    
*   `sortOrder` (query, integer)
    
    The sort order of the favorite, from 1 to N.
    
    _Available in: v41.0_
    

#### Request body

A favorite to create or update.

_Available in: v41.0_

Media type: `application/json`. Schema: `FavoriteInput`.

#### Responses

*   **200** _Favorite_ A single favorite.
    
    Media type: `application/json`. Schema: `Favorite`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example uses a request body to update a favorite.

{
  name: "Red Accounts",
  sortOrder: 1
}
```

### PATCH Update Usage of a Favorite

`PATCH /ui-api/favorites/{favoriteId}/usage`

Operation ID: `markUsage`. Tags: Favorites.

Updates the usage of an individual favorite.

Update the usage of an individual favorite. Increments the `accessCount` and sets the `lastAccessDate` to the current system time.

_Available in: v41.0_

#### Parameters

*   `favoriteId` (path, string (Id), required) The ID of a favorite.  
    Pattern: ^(0MV)\\w\*.

#### Responses

*   **200** _Favorite_ A single favorite.
    
    Media type: `application/json`. Schema: `Favorite`.
    

### GET Get Record Layout Metadata

`GET /ui-api/layout/{objectApiName}`

Operation ID: `getLayout`. Tags: Records.

Returns a specific layout.

Get metadata about page layouts for the specified object type.

_Available in: v41.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object.
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size for the record. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `layoutType` (query, LayoutType)
    
    The layout type for the record. One of these values:
    
    *   `Compact` —Use this value to get a layout that contains a record’s key fields.
    *   `Full` —(Default) Use this value to get a full layout.
    
    _Available in: v41.0_
    
*   `mode` (query, Mode)
    
    The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. One of these values:
    
    *   `Create` —Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
    *   `Edit` —Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
    *   `View` —(Default) Use this mode to build UI that displays a record.
    
    _Available in: v41.0_
    
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the new record. If not provided, the default record type is used.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Record Layout_ The layout information for a record.
    
    Media type: `application/json`. Schema: `RecordLayout`.
    

### GET Get a Batch of List View Metadata

`GET /ui-api/list-info/batch`

Operation ID: `getListInfosById`. Tags: Lists.

Returns metadata about a list of objects.

Get metadata for a batch of list views.

_Available in: v55.0_

#### Parameters

*   `ids` (query, array of string (Id))
    
    A comma-delimited list of list view IDs. A list view ID starts with `00B`, like `00Bxx0000029Y0NEAU`
    
    Either `ids` or `names` is required.
    
    _Available in: v55.0_
    
*   `names` (query, array of string)
    
    A comma-delimited list of list view names. A list view name starts with an entity name, a dot, and then the name of the list view, like `Account.AllAccounts`.
    
    Either `ids` or `names` is required.
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets metadata for a batch of list views by ID:

GET /services/data/v68.0/ui-api/list-info/batch?ids=00Bxx0000029Y0OEAU,00Bxx0000029Y0NEAU
```

_Example: Example 2 · HTTP_

```
# This example gets metadata for a batch of list views by name:

GET /services/data/v68.0/ui-api/list-info/batch?names=Account.AllAccounts,Accounts,Account.NewLastWeek
```

### GET Get List View Metadata

`GET /ui-api/list-info/{listViewId}`

Operation ID: `getListInfoById`. Tags: Lists.

Returns list info.

Get list view metadata.

_Available in: v42.0_

#### Parameters

*   `listViewId` (path, string (Id), required) The ID of a list view, such as `00BR0000000Wc0rMAC`.  
    Pattern: ^(00B)\\w\*.

#### Responses

*   **200** _List Info_ Metadata that describes a list.
    
    Media type: `application/json`. Schema: `ListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a list view named All Accounts with a list
# view ID of `00BR0000000Wc0rMAC`. To get information about the metadata for
# this list view, make this request:

GET /services/data/v68.0/ui-api/list-info/00BR0000000Wc0rMAC
```

### GET Get List Views for an Object

`GET /ui-api/list-info/{objectApiName}`

Operation ID: `getListInfosByObjectName`. Tags: Lists.

Returns the collection of lists associated with the given object.

Get list views associated with an object.

_Available in: v61.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `pageSize` (query, integer)
    
    Number of list records viewed at one time. The default value is 20. Value can be 1–2000.
    
    _Available in: v61.0_
    
*   `pageToken` (query, string)
    
    Token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v61.0_
    
*   `q` (query, string)
    
    Search term to filter the results. Wildcards are supported.
    
    _Available in: v61.0_
    
*   `recentListsOnly` (query, boolean)
    
    Indicates whether to get recent lists only (`true`) or not (`false`). Default is `false`.
    
    _Available in: v61.0_
    

#### Responses

*   **200** _List Info Summary Collection_ List info summary collection.
    
    Media type: `application/json`. Schema: `ListInfoSummaryCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets all the list views associated with accounts.

GET /services/data/v68.0/ui-api/list-info/Account
```

_Example: Example 2 · HTTP_

```
# This example gets the most recently used list views associated with accounts
# using the `recentListsOnly` request parameter.

GET /services/data/v68.0/ui-api/list-info/Account?recentListsOnly=true
```

### POST Create a List View for an Object

`POST /ui-api/list-info/{objectApiName}`

Operation ID: `createListInfo`. Tags: Lists.

Returns the collection of lists associated with the given object.

Create a list view associated with an object.

_Available in: v61.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.

#### Request body (required)

Info to create a list.

_Available in: v61.0_

Media type: `application/json`. Schema: `ListInfoPostInput`.

#### Responses

*   **200** _List Info_ Metadata that describes a list.
    
    Media type: `application/json`. Schema: `ListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example uses a request body to create the metadata for an account list
# view.

POST /services/data/v68.0/ui-api/list-info/Account

{
  "listViewApiName": "MyAccountListView",
  "filteredByInfo": [
    {
      "fieldApiName": "Name",
      "operandLabels": [
        "This",
        "That"
      ],
      "operator": "Equals"
    },
    {
      "fieldApiName": "Phone",
      "operandLabels": [
        "919"
      ],
      "operator": "StartsWith"
    },
    {
      "fieldApiName": "AnnualRevenue",
      "operandLabels": [
        "1000000"
      ],
      "operator": "GreaterThan"
    }
  ],
  "filterLogicString": "(1 OR 2) AND 3",
  "label": "Accounts opened this year",
  "scope": {
    "apiName": "entity",
    "entityId": "00Gxx000000sjI8",
    "relatedEntityId": "701xx000003HZ7X"
  },
  "visibility": "Public"
}
```

### GET Get List View Metadata (By Object API Name and List View API Name)

`GET /ui-api/list-info/{objectApiName}/{listViewApiName}`

Operation ID: `getListInfoByIdByListViewApiName`. Tags: Lists.

Returns list info.

Get list view metadata.

_Available in: v42.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as `AllAccounts`, `__Recent`, or `__SearchResult`.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as `Account`.

#### Responses

*   **200** _List Info_ Metadata that describes a list.
    
    Media type: `application/json`. Schema: `ListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# Use the object API name and list view API name of the list view to make a
# request.

GET /services/data/v68.0/ui-api/list-info/Account/AllAccounts
```

_Example: Example 2 · HTTP_

```
# To get the most recently used (MRU) list view metadata for accounts, use the
# special `__Recent` list view API name.

GET /services/data/v68.0/ui-api/list-info/Account/__Recent
```

_Example: Example 3 · HTTP_

```
# To get the search layout list view metadata for accounts, use the special
# `__SearchResult` list view API name.

GET /services/data/v68.0/ui-api/list-info/Account/__SearchResult
```

### DELETE Delete List View Metadata

`DELETE /ui-api/list-info/{objectApiName}/{listViewApiName}`

Operation ID: `deleteListInfoByListViewApiName`. Tags: Lists.

Returns list info.

Delete list view metadata.

_Available in: v61.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as `AllAccounts`, `__Recent`, or `__SearchResult`.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as `Account`.

#### Responses

*   **204** Success

#### Code samples

_Example: Example 1 · HTTP_

```
# This example deletes the metadata for a list view. The object API name is
# `Account` and the list view API name is `AllAccounts`.

DELETE /services/data/v68.0/ui-api/list-info/Account/AllAccounts
```

### PATCH Update List View Metadata

`PATCH /ui-api/list-info/{objectApiName}/{listViewApiName}`

Operation ID: `updateListInfoByApiNameByListViewApiName`. Tags: Lists.

Returns list info.

Update list view metadata.

_Available in: v61.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as `AllAccounts`, `__Recent`, or `__SearchResult`.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as `Account`.

#### Request body (required)

Info to update a list.

_Available in: v61.0_

Media type: `application/json`. Schema: `ListInfoInput`.

#### Responses

*   **200** _List Info_ Metadata that describes a list.
    
    Media type: `application/json`. Schema: `ListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example uses a request body to update the metadata for a list view. The
# object API name is `Account` and the list view API name is `AllAccounts`.

PATCH /services/data/v68.0/ui-api/list-info/Account/AllAccounts

{
  "filteredByInfo": [
    {
      "fieldApiName": "Name",
      "operandLabels": [
        "This",
        "That"
      ],
      "operator": "Equals"
    },
    {
      "fieldApiName": "Phone",
      "operandLabels": [
        "919"
      ],
      "operator": "StartsWith"
    },
    {
      "fieldApiName": "AnnualRevenue",
      "operandLabels": [
        "1000000"
      ],
      "operator": "GreaterThan"
    }
  ],
  "filterLogicString": "(1 OR 2) AND 3",
  "label": "Accounts opened this year",
  "scope": {
    "apiName": "entity",
    "entityId": "00Gxx000000sjI8",
    "relatedEntityId": "701xx000003HZ7X"
  },
  "visibility": "Public"
}
```

### GET Get Metadata for a List View Object

`GET /ui-api/list-object-info/{objectApiName}`

Operation ID: `getListObjectInfo`. Tags: Lists.

Returns entity level metadata about lists.

Get metadata for a list view object.

_Available in: v61.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.

#### Responses

*   **200** _List Object Info_ List object info.
    
    Media type: `application/json`. Schema: `ListObjectInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# Get metadata for a list object, such as account.

GET /services/data/v68.0/ui-api/list-object-info/Account
```

### GET Get List View Preferences

`GET /ui-api/list-preferences/{objectApiName}/{listViewApiName}`

Operation ID: `getListPreferences`. Tags: Lists.

Returns list preferences

Get list view preferences.

_Available in: v61.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as AllAccounts.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.

#### Responses

*   **200** _List Preferences_ List preferences.
    
    Media type: `application/json`. Schema: `ListPreferences`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets list preferences for the All Accounts list view.

GET /services/data/v68.0/ui-api/list-preferences/Account/AllAccounts
```

### PATCH Update List View Preferences

`PATCH /ui-api/list-preferences/{objectApiName}/{listViewApiName}`

Operation ID: `updateListPreferences`. Tags: Lists.

Returns list preferences

Update list view preferences.

_Available in: v61.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as AllAccounts.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.

#### Request body (required)

List preferences to update.

_Available in: v61.0_

Media type: `application/json`. Schema: `ListPreferencesInput`.

#### Responses

*   **200** _List Preferences_ List preferences.
    
    Media type: `application/json`. Schema: `ListPreferences`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example updates list preferences for the All Accounts list view.

PATCH /services/data/v68.0/ui-api/list-preferences/Account/AllAccounts

{
  "columnWidths": {
    "Name": 200
  },
  "columnWrap": {
    "Name": false
  },
  "orderedBy": [
    {
      "fieldApiName": "Name",
      "isAscending": true
    }
  ]
}
```

### GET Get List View Records with URL Parameters

`GET /ui-api/list-records/{listViewId}`

Operation ID: `getListRecordsById`. Tags: Lists.

Returns record data to populate a list.

Get record data for a list view using URL parameters.

_Available in: v42.0_

#### Parameters

*   `listViewId` (path, string (Id), required) The ID of a list view, such as `00BR0000000Wc0rMAC`.  
    Pattern: ^(00B)\\w\*.
*   `fields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v42.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v42.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v42.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v42.0_
    
*   `searchTerm` (query, string)
    
    Search term to filter the results. Wildcards are supported.
    
    _Available in: v61.0_
    
*   `sortBy` (query, array of string)
    
    The API names of the fields the list view is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v42.0_
    
*   `where` (query, string)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v61.0_
    

#### Responses

*   **200** _List Record Collection_ A collection of list view records.
    
    Media type: `application/json`. Schema: `ListRecordCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a list view named All Accounts with a list
# view ID of `00BR0000000Wc0rMAC`. To get information about all the records on
# this list view, make this request.

GET /services/data/v68.0/ui-api/list-records/00BR0000000Wc0rMAC
```

_Example: Example 2 · HTTP_

```
# To get record data for the most recently used (MRU) list view for accounts,
# use the special `__Recent` list view API name.

GET /services/data/v68.0/ui-api/list-records/Account/__Recent
```

### GET Get List View Records with URL Parameters (By Object API Name and List View API Name)

`GET /ui-api/list-records/{objectApiName}/{listViewApiName}`

Operation ID: `getListRecordsByIdByListViewApiName`. Tags: Lists.

Returns record data to populate a list.

Get record data for a list view using URL parameters.

_Available in: v42.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as `AllAccounts` or `__Recent`.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as `Account`.
*   `fields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v42.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v42.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v42.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v42.0_
    
*   `searchTerm` (query, string)
    
    Search term to filter the results. Wildcards are supported.
    
    _Available in: v61.0_
    
*   `sortBy` (query, array of string)
    
    The API names of the fields the list view is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v42.0_
    
*   `where` (query, string)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v61.0_
    

#### Responses

*   **200** _List Record Collection_ A collection of list view records.
    
    Media type: `application/json`. Schema: `ListRecordCollection`.
    

### POST Get List View Records with a Request Body

`POST /ui-api/list-records/{objectApiName}/{listViewApiName}`

Operation ID: `postListRecordsByNameByListViewApiName`. Tags: Lists.

Returns record data to populate a list.

Get record data for a list view using a request body.

_Available in: v61.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as `AllAccounts` or `__Recent`.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as `Account`.

#### Request body (required)

Record data to query for a list view.

_Available in: v61.0_

Media type: `application/json`. Schema: `ListRecordsInput`.

#### Responses

*   **200** _List Record Collection_ A collection of list view records.
    
    Media type: `application/json`. Schema: `ListRecordCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example uses a request body to query a list view named All Accounts.

POST /services/data/v68.0/ui-api/list-records/Account/AllAccounts

{
  "fields": [
    "Name",
    "Type",
    "AnnualRevenue",
    "CreatedDate"
  ],
  "pageSize": 10,
  "sortBy": [
    "CreatedDate"
  ],
  "searchTerm": "United",
  "where": "{AnnualRevenue: { gt: 1000000}}"
}
```

### GET Get List View Records and Metadata

`GET /ui-api/list-ui/{listViewId}`

Operation ID: `getListUiById`. Tags: ⚠️ Deprecated, Lists. **Deprecated**.

Returns list data and info.

Get record data and metadata for a list view.

**Note**: This resource is deprecated. To get list view records, use Get List View Records with URL Parameters or Get List View Records with a Request Body. To get list view metadata, use Get List View Metadata.

_Available in: v42.0_

#### Parameters

*   `listViewId` (path, string (Id), required) The ID of a list view, such as `00BR0000000Wc0rMAC`.  
    Pattern: ^(00B)\\w\*.
*   `fields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v42.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v42.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v42.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v42.0_
    
*   `searchTerm` (query, string)
    
    Search term to filter the results. Wildcards are supported.
    
    _Available in: v61.0_
    
*   `sortBy` (query, array of string)
    
    The API names of the fields the list view is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v42.0_
    
*   `where` (query, string)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v61.0_
    

#### Responses

*   **200** _List UI_ The record data and metadata for a list view.
    
    Media type: `application/json`. Schema: `ListUi`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# As an example, let’s say we have a list view named All Accounts with a list
# view ID of `00BR0000000Wc0rMAC`. To get information about all the records and
# metadata for this list view, make this request.

GET /services/data/v68.0/ui-api/list-ui/00BR0000000Wc0rMAC
```

### GET Get List Views for an Object

`GET /ui-api/list-ui/{objectApiName}`

Operation ID: `getListsByObjectName`. Tags: ⚠️ Deprecated, Lists. **Deprecated**.

Returns the collection of lists associatd with the given object.

Get a collection of list views associated with an object.

**Note**: This resource is deprecated. To get list views for an object, use the [`GET /ui-api/list-info/{objectApiName}`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Lists/operation/getListInfosByObjectName) resource.

_Available in: v43.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 20. Value can be 1–2000.
    
    _Available in: v43.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v43.0_
    
*   `q` (query, string)
    
    Query list views that contain certain key words.
    
    _Available in: v43.0_
    
*   `recentListsOnly` (query, boolean)
    
    Show only recently viewed lists.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _List View Summary Collection_ A collection of list views for a given object.
    
    Media type: `application/json`. Schema: `ListViewSummaryCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To retrieve all list views associated with accounts, make this request:

GET /services/data/v68.0/ui-api/list-ui/Account

# The request returns a list of all list views for the given object.
```

### GET Get List View Records and Metadata (By Object API Name and List View API Name)

`GET /ui-api/list-ui/{objectApiName}/{listViewApiName}`

Operation ID: `getListUiByIdByListViewApiName`. Tags: ⚠️ Deprecated, Lists. **Deprecated**.

Returns list data and info.

Get record data and metadata for a list view.

**Note**: This resource is deprecated. To get list view records, use Get List View Records with URL Parameters or Get List View Records with a Request Body. To get list view metadata, use Get List View Metadata.

_Available in: v42.0_

#### Parameters

*   `listViewApiName` (path, string, required) The API name of a list view, such as `AllAccounts` or `__Recent`.
*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as `Account`.
*   `fields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v42.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v42.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v42.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v42.0_
    
*   `searchTerm` (query, string)
    
    Search term to filter the results. Wildcards are supported.
    
    _Available in: v61.0_
    
*   `sortBy` (query, array of string)
    
    The API names of the fields the list view is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v42.0_
    
*   `where` (query, string)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v61.0_
    

#### Responses

*   **200** _List UI_ The record data and metadata for a list view.
    
    Media type: `application/json`. Schema: `ListUi`.
    

### POST Get Lookup Field Suggestions With POST

`POST /ui-api/lookups/{objectApiName}/{fieldApiName}`

Operation ID: `lookup`. Tags: Records.

Returns record search results for lookup fields.

When a user edits a lookup field, use this resource to search for and display suggestions. You can search for most recently used matches, for matching names, or for any match in a searchable field. You must specify dependent lookup field values used by lookup filters in the `sourceRecord` request body parameter.

_Available in: v60.0_

#### Parameters

*   `fieldApiName` (path, string, required) The API name of a lookup field on the source object.
*   `objectApiName` (path, string, required) The API name of a source object.
*   `page` (query, integer)
    
    The page number. The default value is 1.
    
    _Available in: v60.0_
    
*   `pageSize` (query, integer)
    
    The number of items per page. The default value is 25.
    
    _Available in: v60.0_
    
*   `q` (query, string)
    
    The term the user is searching for.
    
    When `searchType=Search`, specify at least 2 characters. A wildcard at the end of the search term is implied. For example, `q=ca` returns Cat and Cats.
    
    When `searchType=TypeAhead`, specify at least 3 characters. A wildcard at the end of the search term is implied. You can’t use a `?`.
    
    Required if `searchType` is `TypeAhead`.
    
    _Available in: v60.0_
    
*   `searchType` (query, SearchType)
    
    The type of search to perform. One of these values:
    
    *   `Recent` —Return most recently used matches.
    *   `Search` —Search for records with searchable fields that match the query term.
    *   `TypeAhead` —Search for records whose names start with the query term.
    
    The default value is `Recent`.
    
    _Available in: v60.0_
    
*   `targetApiName` (query, array of string)
    
    The API name of the object that you want results for. The name must correspond to one of the target objects of the lookup field. If not provided, by default, results for all target objects of the lookup field are returned. If targetApiName isn’t specified, then the field configuration is used. If the field is polymorphic, several queries are considered and you receive results for every target that can lead to performance issues.
    
    _Available in: v60.0_
    

#### Request body

A lookup POST request body.

_Available in: v60.0_

Media type: `application/json`. Schema: `LookupPOSTRequestBody`.

#### Responses

*   **200** _Lookup Values_ Records, organized by object type, and metadata in a lookup relationship.
    
    Media type: `application/json`. Schema: `LookupValues`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To search all searchable fields for suggestions, set `searchType=Search`. This
# example searches for strings that start with the characters `ca` (a wildcard
# is implied).

POST /ui-api/lookups/Opportunity/AccountId?searchType=Search&q=ca
```

_Example: Example 2 · HTTP_

```
# To search record name fields for suggestions, set `searchType=TypeAhead`. This
# example searches record names for strings that start with the characters `ta`
# (a wildcard is implied).

POST /ui-api/lookups/Opportunity/AccountId?searchType=TypeAhead&q=ta
```

_Example: Example 3 · HTTP_

```
# Some lookup fields have lookup filters that restrict their valid values by
# referencing fields on the source object. These fields are called dependent
# lookups. For example, you can filter the Case Contact field to show only
# contacts that are associated with the account selected in the Case Account
# Name field.
#
# In the Salesforce UI, this lookup filter is `Contact Name: Account Name ID
# EQUALS Case: Account Name ID`. In the User Interface API, lookup filter
# information appears in the `filteredLookupInfo` property of the Object Info
# response body, which is returned from several resources, including
# `/ui-api/record-ui/{recordIds}`. If the `filteredLookupInfo` property is
# non-null, the field it describes is a dependent lookup.
#
# In this example, the `Case` object’s `ContactId` field has a
# `filteredLookupInfo` property containing a `controllingFields` property. The
# controlling field is `AccountId`. To restrict the lookup search, you must pass
# all controlling fields and their values to the lookups resource in the
# `sourceRecord` request body property.

"objectInfos" : {
    ...
    "Case" : {       
      "apiName" : "Case",
      ...
      "fields" : {
       ...
        "ContactId" : {
          "apiName" : "ContactId",
          ...properties removed for space...
          "filteredLookupInfo" : {
            "controllingFields" : [ "AccountId" ],
            "dependent" : true,
            "optionalFilter" : false
          },
          ...
          "sortable" : true,
          "unique" : false,
          "updateable" : true
        },
        ...

# To get the value for AccountId, look in the Record response body, which is
# returned from several resources, including `/ui-api/record-ui/{recordIds}`.
# For example, to retrieve the value of the AccountId field present on the Case
# 500R0000000bKpBIAU:

GET /ui-api/records/500R0000000bKpBIAU?fields=Case.AccountId

# To filter the suggestions for a dependent lookup, specify the names and values
# of the controlling fields in the `sourceRecord` request body property. (This
# example has one controlling field).
#
# Request body:

{
  "apiName": "Case",
  "id": "500Z7000000bhdFIAQ",
  "fields": {
    "AccountId": {
      "displayValue": null,
      "value": "001R0000003IG0MIAW"
    }
  },
  ...Some properties removed for space...
}

POST /ui-api/lookups/case/ContactId
{
    "sourceRecord": {
        "fields": {
            "Id": "500Z7000000bhdFIAQ",
            "AccountId": "001R0000003IG0MIAW"
        }
    },
     "orderBy": [
        {
           "fieldApiName": "Name", 
           "isAscending":true
        }
     ]  
}
```

### GET Get Most Recently Used List View Metadata

`GET /ui-api/mru-list-info/{objectApiName}`

Operation ID: `getMruListInfo`. Tags: ⚠️ Deprecated, Lists. **Deprecated**.

Returns MRU list info.

Get metadata for an object’s most recently viewed (MRU) list view.

**Note**: This resource is deprecated. To get most recently used list view metadata for an object, use Get List View Metadata.

_Available in: v43.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.

#### Responses

*   **200** _List Info_ Metadata that describes a list.
    
    Media type: `application/json`. Schema: `ListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets information about the metadata for the most recently used
# account list view.

GET /services/data/v68.0/ui-api/mru-list-info/Account
```

### GET Get Most Recently Used List View Records

`GET /ui-api/mru-list-records/{objectApiName}`

Operation ID: `getMruListRecords`. Tags: ⚠️ Deprecated, Records. **Deprecated**.

Returns record data to populate an MRU list.

Get record data for an object’s most recently used (MRU) list view.

**Note**: This resource is deprecated. To get most recently used list view records, use Get List View Records with URL Parameters or Get List View Records with a Request Body.

_Available in: v43.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `fields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field is not available to the user, an error occurs.
    
    _Available in: v43.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field is not available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v43.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v43.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the pageSize parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v43.0_
    
*   `sortBy` (query, array of string)
    
    The API name of the field the list view is sorted by. If the name is preceded with “-”, the sort order is descending. For example, "Name" sorts by name in ascending order. "-CreatedDate" sorts by created date in descending order.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _List Record Collection_ A collection of list view records.
    
    Media type: `application/json`. Schema: `ListRecordCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get information about the records in the most recently used account list
# views, make this request:

GET /services/data/v68.0/ui-api/mru-list-records/Account

# The request returns a list of records in the most recently used account list
# view.
```

### GET Get Most Recently Used List View Records and Metadata

`GET /ui-api/mru-list-ui/{objectApiName}`

Operation ID: `getMruListUi`. Tags: ⚠️ Deprecated, Records. **Deprecated**.

Returns MRU list data and info.

Get record data and metadata for an object’s most recently used (MRU) list view.

**Note**: This resource is deprecated. To get most recently used list view records, use Get List View Records with URL Parameters or Get List View Records with a Request Body. To get most recently used list view metadata, use Get List View Metadata.

_Available in: v43.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `fields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field is not available to the user, an error occurs.
    
    _Available in: v43.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field is not available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v43.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v43.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v43.0_
    
*   `sortBy` (query, array of string)
    
    The API name of the field the list view is sorted by. If the name is preceded with “-”, the sort order is descending. For example, "Name" sorts by name in ascending order. "-CreatedDate" sorts by created date in descending order.
    
    _Available in: v43.0_
    

#### Responses

*   **200** _List UI_ The record data and metadata for a list view.
    
    Media type: `application/json`. Schema: `ListUi`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get information about the record data and metadata for the most recently
# used account list views, make this request.

GET /services/data/v68.0/ui-api/mru-list-ui/Account

# The request returns the record data and metadata for the most recently used
# account list view.
```

### GET Get All Navigation Items

`GET /ui-api/nav-items`

Operation ID: `getNavItems`. Tags: Apps.

Retrieves all the nav-items available to user.

Gets all navigation items (tabs) that the user has access to.

_Available in: v45.0_

#### Parameters

*   `formFactor` (query, FormFactorEnum)
    
    The response includes navigation items that support this form factor. One of these values:
    
    *   `Large` —Desktop display size.
    *   `Medium` —Tablet display size.
    *   `Small` —Phone display size.
    
    _Available in: v45.0_
    
*   `navItemNames` (query, array of string)
    
    A comma delimited list of [TabDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_tabdefinition.htm) name values to include in the response.
    
    _Available in: v49.0_
    
*   `page` (query, integer (int32))
    
    The page offset form which to begin returning nav items. The default value is 0, which returns nav items from the first page. For example, for `page=2` and `pageSize=10`, the first nav item returned is the 21st nav item in the list.
    
    _Available in: v45.0_
    
*   `pageSize` (query, integer (int32))
    
    The maximum number of nav items to return on a page. The default value is 25.
    
    _Available in: v45.0_
    

#### Responses

*   **200** _Navigation Items_ An ordered list of navigation items (tabs) for the current user.
    
    Media type: `application/json`. Schema: `NavItems`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get all navigation tabs for an app, make this request:

GET /services/data/v68.0/ui-api/nav-items?page=3&pageSize=2
```

### GET Get a Directory of Supported Objects

`GET /ui-api/object-info`

Operation ID: `getObjectInfoDirectory`. Tags: Records.

Returns directory of object infos available within the UI API end-points.

Get a directory of objects that are supported by User Interface API and accessible to the context user. The directory includes a `/ui-api/object-info/{objectApiName}` resource for each supported object.

_Available in: v42.0_

#### Responses

*   **200** _Object Info Directory_ A directory of objects that are supported by User Interface API and available to the context user.
    
    Media type: `application/json`. Schema: `ObjectInfoDirectory`.
    

### GET Get a Batch of Object Metadata

`GET /ui-api/object-info/batch/{objectApiNames}`

Operation ID: `getBatchObjectInfos`. Tags: Records.

Returns metadata about a list of objects.

Get metadata about specific objects. The response includes a batch of metadata describing fields, child relationships, record type, and theme. You can request up to 2,000 objects in an object metadata request.

_Available in: v49.0_

#### Parameters

*   `objectApiNames` (path, array of string, required) A comma-delimited list of up to 2,000 supported objects.

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

### GET Get Object Metadata

`GET /ui-api/object-info/{objectApiName}`

Operation ID: `getObjectInfo`. Tags: Records.

Returns metadata about a specific object.

Get metadata about a specific object. The response includes metadata describing fields, child relationships, record type, and theme.

_Available in: v41.0_

#### Parameters

*   `objectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object.

#### Responses

*   **200** _Object Info_
    
    The metadata for an object.
    
    **Note**: Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.
    
    Media type: `application/json`. Schema: `ObjectInfo`.
    

### GET Get Values for All Picklist Fields of a Record Type

`GET /ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}`

Operation ID: `getPicklistValuesByRecordType`. Tags: Records.

Returns the values for picklist fields for a record type

Use this resource to get the values for all the picklist fields of a specific record type. This resource is especially useful for getting dependent picklist values. For example, if an object has a tree of dependent picklists (Continents\_\_c, Countries\_\_c, Cities\_\_c), use this resource to get all the values for each picklist in one request.

This resource is available as a static method in Apex in API version 66.0 and later. See `getPicklistValuesByRecordType(objectApiName, recordTypeId)` in the [Apex Reference Guide](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recordui-static-methods.html#getpicklistvaluesbyrecordtypeobjectapiname-recordtypeid).

_Available in: v42.0_

#### Parameters

*   `objectApiName` (path, string, required) The API name of a [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object.
*   `recordTypeId` (path, string (Id), required) The ID of the record type.  
    Pattern: ^(012)\\w\*.

#### Responses

*   **200** _Picklist Values Collection_ A collection of picklist values for all the picklists of a specified record type.
    
    Media type: `application/json`. Schema: `PicklistValuesCollection`.
    

### GET Get Values for a Picklist Field

`GET /ui-api/object-info/{objectApiName}/picklist-values/{recordTypeId}/{fieldApiName}`

Operation ID: `getPicklistValues`. Tags: Records.

Returns the values for a specific picklist.

If a field’s `dataType` property is equal to `Picklist` or `MultiPicklist`, use this resource to get its values.

_Available in: v41.0_

#### Parameters

*   `fieldApiName` (path, string, required) The API name of the picklist field on the object.
*   `objectApiName` (path, string, required) The API name of a [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object.
*   `recordTypeId` (path, string (Id), required) The ID of the record type.  
    Pattern: ^(012)\\w\*.

#### Responses

*   **200** _Picklist Values_ The picklist values for a field, scoped to a record type. If a picklist is dependent, this response includes the values of its immediate controlling field and how they map to the picklist.
    
    Media type: `application/json`. Schema: `PicklistValues`.
    

### POST Check for Duplicate Records

`POST /ui-api/predupe`

Operation ID: `findDuplicates`. Tags: Records.

Performs predupe check on a given record

Before updating or creating a record, you can check whether a duplicate record exists. Use the response to learn whether to block or allow the action, and whether to warn the user.

**Tip**: To learn more about when to check for duplicate records, see Get Duplicate Management Configuration for a Specified Object.

_Available in: v50.0_

#### Request body (required)

Media type: `application/json`. Schema: `RecordInput`.

#### Responses

*   **200** _Duplicates_ The results of a check for duplicate records.
    
    Media type: `application/json`. Schema: `Duplicates`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# Use the following request to check whether a duplicate record for the movie
# "Aliens" exists.

ui-api/predupe{
"apiName" : "Movie__c",
"fields" :
{"Name": "Aliens",
  "Year__c": "1986"
}
```

### GET Get Default Values to Clone a Record

`GET /ui-api/record-defaults/clone/{recordId}`

Operation ID: `getRecordCloneDefaults`. Tags: Records.

Returns default values for fields for cloning a record with optional record type.

Get the default layout information, object information, and data for cloning a record. After getting the default values, make a request to `POST /ui-api/records` to create the record.

The response contains the default field values for a record cloned from the record specified in `{recordId}`, optionally of the specified `recordTypeId`.

It also contains the corresponding layout information for edit mode. In the Salesforce user interface, an admin with “Customize Application” permission can mark a field as required in a layout. When you’re building UI, to determine which fields to mark as required in a layout for edit mode, use the `RecordLayoutItem.required` property.

The response contains object metadata for the object type of the record specified in `{recordId}` and for any nested objects. For example, this request clones an Account record. It returns object metadata for Account and User, because the `OwnerId` field on the Account object contains a reference to the User object.

```
/ui-api/record-defaults/clone/001d000000AtfRIAAZ
```

_Available in: v41.0_

**Note**: To get default values with a lightweight response, use the `/ui-api/record-defaults/template/clone/{recordId}` resource.

#### Parameters

*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size for the record. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    _Available in: v41.0_
    
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the new record. If not provided, the default record type is used.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Record Defaults_ The default information and data needed to create or clone a record. Use these values in a request to `POST /ui-api/records`.
    
    Media type: `application/json`. Schema: `RecordDefaults`.
    

### GET Get Default Values to Create a Record

`GET /ui-api/record-defaults/create/{objectApiName}`

Operation ID: `getRecordCreateDefaults`. Tags: Records.

Returns default values for fields for a new record of a particular object and optional record type.

Get the default values for fields for a new record of a specified object and optional record type. After getting the default values, make a request to `POST /ui-api/records` to create the record.

The response contains the default field values for the `Full` layout type for a new record of the object type specified in `{objectApiName}`.

It also contains the corresponding layout for create mode. In the Salesforce user interface, an admin with “Customize Application” permission can mark a field as required in a layout. When you’re building UI, to determine which fields to mark as required in a layout for create mode, use the `RecordLayoutItem.required` property.

The response contains object metadata for the object specified in `{objectApiName}` and for any nested objects. For example, this request returns object metadata for Account and User, because the `OwnerId` field on the Account object contains a reference to the User object.

```
/ui-api/record-defaults/create/Account
```

_Available in: v41.0_

**Note**: To get default values with a more lightweight response, use the `/ui-api/record-defaults/template/create/{objectApiName}` resource.

#### Parameters

*   `objectApiName` (path, string, required) The API name of the object type for the new record.
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size for the record. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    _Available in: v41.0_
    
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the new record. If not provided, the default record type is used.
    
    _Available in: v41.0_
    

#### Responses

*   **200** _Record Defaults_ The default information and data needed to create or clone a record. Use these values in a request to `POST /ui-api/records`.
    
    Media type: `application/json`. Schema: `RecordDefaults`.
    

### GET Get Default Values to Clone a Record—Lightweight

`GET /ui-api/record-defaults/template/clone/{recordId}`

Operation ID: `getRecordDefaultsTemplateClone`. Tags: Records.

Returns default values for fields for cloning a record where the user must specify the fields they want returned.

Get the default values for fields for cloning a record. You must specify the fields you want returned. This resource doesn’t use or return layout information. After getting the default values, make a request to `POST /ui-api/records` to create the record.

The response contains the default field values for the specified fields, optionally of the specified `recordTypeId`.

The response also contains object metadata for fields specified in the request. For example, this request clones an Account record. It returns object metadata for Account and User, because the `OwnerId` field on the Account object contains a reference to the User object.

```
GET /ui-api/record-defaults/template/clone/001d000000AtfRIAAZ?optionalFields=Account.OwnerId
```

_Available in: v49.0_

**Note**: To get default values based on a layout, use the `/ui-api/record-defaults/clone/{recordId}` resource.

#### Parameters

*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    If you don’t pass any fields, the response includes only the ID of the cloned record in a field called `CloneSourceId`.
    
    _Available in: v49.0_
    
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the new record. If not provided, the default record type is used.
    
    _Available in: v49.0_
    

#### Responses

*   **200** _Record Defaults Template Clone_ A record template containing the default information and data needed to clone a record. Use these values in a request to `POST /ui-api/records`.
    
    Media type: `application/json`. Schema: `RecordDefaultsTemplateClone`.
    

### GET Get Default Values to Create a Record—Lightweight

`GET /ui-api/record-defaults/template/create/{objectApiName}`

Operation ID: `getRecordDefaultsTemplateForCreate`. Tags: Records.

Returns default values for fields for creating a record where the user must specify the fields they want returned.

Get the default values for fields for a new record of a specified object and optional record type. You must specify the fields you want returned. This resource doesn’t use or return layout information. After getting the default values, make a request to `POST /ui-api/records` to create the record.

The response contains object metadata for specified fields. For example, this request returns object metadata for Account and User, because the `OwnerId` field on the Account object contains a reference to the User object.

```
GET /ui-api/record-defaults/template/create/Account?optionalFields=Account.OwnerId
```

_Available in: v49.0_

**Note**: To get default values based on a layout, use the `/ui-api/record-defaults/create/{objectApiName}` resource.

#### Parameters

*   `objectApiName` (path, string, required) The API name of the object type for the new record.
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    If you don’t pass any fields, the response doesn’t include any fields.
    
    _Available in: v49.0_
    
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the new record. If not provided, the default record type is used.
    
    _Available in: v49.0_
    

#### Responses

*   **200** _Record Defaults Template Create_ A record template containing the default information and data needed to create a record. Use these values in a request to `POST /ui-api/records`.
    
    Media type: `application/json`. Schema: `RecordDefaultsTemplateCreate`.
    

### GET Get Record Data and Object Metadata

`GET /ui-api/record-ui/{recordIds}`

Operation ID: `getRecordUis`. Tags: Records.

Exposes presentation-ready metadata and data about specific records.

Get layout information, metadata, and data to build UI for a single record or for a collection of records.

The response contains layout information for whichever layout types are specified in the `layoutTypes` parameter.

It contains data for the records specified in the `recordIds` parameter.

The response contains object metadata for the object types of the records specified in the `recordIds` parameter, and for any nested objects. For example, a request to `/ui-api/record-ui/001RM000003RsOHYA0`, which is an Account, returns object metadata for Account and User, because the `OwnerId` field on the Account object contains a reference to the User object.

_Available in: v41.0_

#### Parameters

*   `recordIds` (path, array of string (Id), required) A comma-delimited list of custom object records and supported object records.
*   `childRelationships` (query, array of string)
    
    A collection of child relationship names. The records with those child relationship names are included in the response. Specify names in the format `{ObjectApiName}.{ChildRelationshipName}` or `{ObjectApiName}.{ChildRelationshipName}.{FieldApiName}`. For example, to specify the Contacts relationship on an Account, use `Account.Contacts`. You can get child relationships one level deep.
    
    To get a relationship name, look in the Object Info response body.
    
    _Available in: v41.0_
    
*   `formFactor` (query, FormFactorEnum)
    
    The layout display size for the record. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v41.0_
    
*   `layoutTypes` (query, array of string)
    
    The layout type for the record. A collection of any of these values:
    
    *   `Compact` —Use this value to get a layout that contains a record’s key fields.
    *   `Full` —(Default) Use this value to get a full layout.
    
    _Available in: v41.0_
    
*   `modes` (query, array of string)
    
    The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. A collection of any of these values:
    
    *   `Create` —Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
    *   `Edit` —Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
    *   `View` —(Default) Use this mode to build UI that displays a record.
    
    _Available in: v41.0_
    
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    _Available in: v41.0_
    
*   `pageSize` (query, integer)
    
    The maximum number of child records to return on a page.
    
    _Available in: v41.0_
    
*   `updateMru` (query, boolean)
    
    To add to the most recently used (MRU) list view, set to `true`. The default value is `false`.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Record UI_ The layout information, field information, and data for a record.
    
    Media type: `application/json`. Schema: `RecordUi`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# The response for this request includes layout information, metadata, and
# record data. The record data includes child relationship data for Contacts and
# Opportunities.

GET /ui-api/record-ui/001R0000003I6CoIAK?childRelationships=Account.Contacts,Account.Opportunities
```

### POST Create or Clone a Record

`POST /ui-api/records`

Operation ID: `createRecord`. Tags: Records.

Record data collection endpoint. Supports creating new records.

Create or clone a record.

To create or clone a record, pass a Record Input request body to the `POST /ui-api/records` resource. To create the request body, you must know the fields, required fields, and default values for that object.

To find the required fields, fields, and default values, use:

*   Get Default Values to Create a Record
*   Get Default Values to Create a Record—Lightweight
*   Get Default Values to Clone a Record
*   Get Default Values to Clone a Record—Lightweight

The response from these resources includes Object Info, including all fields and a `required` property for each field.

To find the values for lookup fields, picklist fields, and multi-select picklist fields, use:

*   Get Lookup Field Suggestions for a Specified Object
*   Get Lookup Field Suggestions
*   Get Values for a Picklist Field
*   Get Values for All Picklist Fields of a Record Type

As of API version 43.0, if you pass read-only fields in a request body, the response is an Error with Output.

**Note**: ProductMedia records can’t be created with this resource. Use the ProductMedia object API instead.

_Available in: v41.0_

#### Parameters

*   `allowSaveOnDuplicate` (query, boolean)
    
    Specifies whether to save a duplicate record. The default value is `false`.
    
    _Available in: v43.0_
    
*   `handleOwnerChange` (query, boolean)
    
    Specifies whether to return a `204 No Content` HTTP status code if the context user loses access to the record during creation. The default value is `false`. When `false`, if the context user loses access to the record during creation, creation completes successfully, however the resource returns an incorrect `404 Not found` HTTP status code.
    
    _Available in: v60.0_
    
*   `includeFieldsInBody` (query, boolean)
    
    Specifies whether to return a field that’s defined in the request body but not in the layout. The default value is `false`. When set to `true`, fields that are not in the layout are also included in the response body.
    
    _Available in: v59.0_
    
      
    Default: `false`.
*   `triggerOtherEmail` (query, boolean)
    
    For a Case, specifies whether to send email to users outside the organization. In the Salesforce user interface, this email can be automatically triggered by creating, editing, or deleting a contact for a Case.
    
    The default value is `false`.
    
    See [EmailHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_emailheader.htm) in SOAP API Developer Guide.
    
    _Available in: v51.0_
    
*   `triggerUserEmail` (query, boolean)
    
    For a Case or a Lead, specifies whether to send email to users in the organization. In the Salesforce user interface, this email can be automatically triggered by various events: resetting a password, creating a user, changing the Case owner, or adding comments to a Case.
    
    For Case owner changes, also set `useDefaultRule=true`, or no email is sent.
    
    The default value is `false`.
    
    See [EmailHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_emailheader.htm) in SOAP API Developer Guide.
    
    _Available in: v51.0_
    
*   `useDefaultRule` (query, boolean)
    
    For a Case or Lead, specifies whether to use the default (`active`) assignment rule. If you specify `useDefaultRule`, don’t specify an `assignmentRuleId`.
    
    When you create an Account, as long as the account matches any filter for a territory, the Account is assigned to that territory regardless of how `useDefaultRule` is set.
    
    The default value is `false`.
    
    See [AssignmentRuleHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_assignmentruleheader.htm) in SOAP API Developer Guide.
    
    _Available in: v51.0_
    

#### Request body

_Available in: v43.0_

Media type: `multipart/form-data`. Schema: `object`.

*   `binaryInputList` (_object_) [Upload a binary file in a multipart/form-data request](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-binary-upload) or in a JSON RecordInput request body.
*   `recordInput` (_object_)
    
    RecordInput
    
    A description of a record to use in a request to create or update a record or in a request to check for duplicate records.
    
    _Available in: v41.0_
    
    Includes all fields of `RecordInput`.
    

#### Responses

*   **200** _Record_ The field data, API name, child relationship data, and record type information for a record.
    
    Media type: `application/json`. Schema: `Record`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
POST /ui-api/records

{
  "apiName": "Account",
  "fields": {
    "Name": "Universal Containers"
  }
}
```

_Example: Example 2 · HTTP_

```
# To provide an address, provide the individual fields as separate inputs. The
# compound field is only available in the response.

{
  "apiName": "Account",
  "fields": {
    "Name": "Local Boxes",
    "BillingState": "WA",
    "BillingStreet": "123 Main Street",
    "BillingCountry": "USA"
  }
}
```

### POST Create, Update, or Delete a Batch of Records

`POST /ui-api/records/batch`

Operation ID: `createBatchRecords`. Tags: Records.

Creates or updates records.

Create, update, or delete up to 200 records in a single request.

_Available in: v59.0_

#### Create a batch of records

When creating a batch of records, you must include the required `apiName` field in Batch Operation Input. Don’t include the `Id` field. Otherwise, a 400 HTTP status code with an `INVALID_BATCH_REQUEST` error is returned.

#### Update a batch of records

When updating a batch of records, you must include the `Id` field. Don’t include the `apiName` field in Batch Operation Input.

You can’t perform multiple operations on the same record in one request. An update operation using an `Id` value that’s used in another update or delete operation can’t be processed. Otherwise, a 400 HTTP status code with an `INVALID_BATCH_REQUEST` error is returned.

#### Delete a batch of records

When deleting a batch of records, you must include the required `Id` field. Don’t include the `apiName` field in Batch Operation Input.

You can’t perform multiple operations on the same record in one request. A delete operation using an `Id` value that’s used in another update or delete operation can’t be processed. Otherwise, a 400 HTTP status code with an `INVALID_BATCH_REQUEST` error is returned.

#### Errors

Receiving a 400 HTTP status code with an `INVALID_INPUT` error can be caused by one of these reasons.

*   The operations field is missing or empty.
*   The operation type is missing.
*   The operations field doesn’t contain a records field or the records field is empty.

#### Parameters

*   `useDefaultRule` (query, boolean)
    
    For a Case or Lead, specifies whether to use the default (`active`) assignment rule. If you specify `useDefaultRule`, don’t specify an `assignmentRuleId`.
    
    For an Account, specifies whether to apply the default territory assignment rules.
    
    The default value is `false`.
    
    See [AssignmentRuleHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_assignmentruleheader.htm) in SOAP API Developer Guide.
    
    _Available in: v64.0_
    

#### Request body (required)

Media type: `application/json`. Schema: `BatchInput`.

#### Responses

*   **200** _Batch Results_ The results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `BatchResults`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example deletes multiple records.

POST /ui-api/records/batch

{
  "allOrNone": false,
  "operations": [
    {
      "type": "Delete",
      "records": [
        {
          "fields": {
            "Id": "001xx000003GanDAAS"
          }
        },
        {
          "fields": {
            "Id": "001xx000003Gaf9AAC"
          }
        }
      ]
    }
  ]
}
```

_Example: Example 2 · HTTP_

```
# This example creates an account and a contact, and updates a record.

POST /ui-api/records/batch

{
  "allOrNone": false,
  "operations": [
    {
      "type": "CREATE",
      "records": [
        {
          "apiName": "Account",
          "fields": {
            "Name": "Global Media"
          }
        },
        {
          "apiName": "Contact",
          "fields": {
            "LastName": "Smith"
          }
        }
      ]
    },
    {
      "type": "Update",
      "records": [
        {
          "fields": {
            "Id": "001xx000003Gaf9AAC",
            "NumberOfEmployees": 1000
          }
        }
      ]
    }
  ]
}
```

_Example: Example 3 · HTTP_

```
# This example updates multiple records.

POST /ui-api/records/batch

{
  "allOrNone": false,
  "operations": [
    {
      "type": "Update",
      "records": [
        {
          "fields": {
            "Id": "001xx000003Gaf9AAC",
            "NumberOfEmployees": 1000
          }
        },
        {
          "fields": {
            "Id": "001xx000003GanDAAS",
            "NumberOfEmployees": 5000
          }
        }
      ]
    }
  ]
}
```

### GET Get a Batch of Records

`GET /ui-api/records/batch/{recordIds}`

Operation ID: `getRecordsWithLayouts`. Tags: Records.

Returns batch record data for a list of recordIds.

Get data for a batch of records.

_Available in: v41.0_

#### Parameters

*   `recordIds` (path, array of string (Id), required) A comma-delimited list of custom object and supported object records.
*   `childRelationships` (query, array of string)
    
    A collection of child relationship names. The records with those child relationship names are included in the response. Specify names in the format `{ObjectApiName}.{ChildRelationshipName}` or `{ObjectApiName}.{ChildRelationshipName}.{FieldApiName}`. For example, to specify the Contacts relationship on an Account, use `Account.Contacts`. You can get child relationships one level deep.
    
    To get a relationship name, look in the Object Info response body.
    
    _Available in: v41.0_
    
*   `fields` (query, array of string)
    
    Specifies the fields to return. If this property is specified, the response is a union of `fields` and `optionalFields`.
    
    If the context user doesn’t have access to a field, or if the field doesn’t exist, an error is returned.
    
    If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the `optionalFields` parameter.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    Child relationship records don’t have layouts. To get more fields for these records, specify them in the `fields` parameter.
    
    To return a field whose type is `base64`, specify the field in the `optionalFields` parameter.
    
    [Polymorphic fields](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_and_polymorph_keys.htm) aren't supported. Including a polymorphic field in `fields` can result in an invalid field error.
    
    In API versions 45.0 and later, either `fields`, `optionalFields`, or `layoutTypes` is required. In earlier API versions, either `fields` or `layoutTypes` is required. In all API versions, to specify both `fields` and `layoutTypes`, you must specify `childRelationships`.
    
    _Available in: v41.0_
    
*   `includeFieldsInBody` (query, boolean)
    
    Specifies whether to return a field that’s defined in the request body but not in the layout. The default value is `false`. When set to `true`, fields that are not in the layout are also included in the response body.
    
    _Available in: v59.0_
    
*   `layoutTypes` (query, array of string)
    
    Specifies the fields to return. If this property is specified, the response is a union of `layoutTypes`, `modes`, and `optionalFields`.
    
    A collection containing any of these values:
    
    *   `Compact` —Use this value to get a layout that contains a record’s key fields.
    *   `Full` —(Default) Use this value to get a full layout.
    
    In API versions 45.0 and later, either `fields`, `optionalFields`, or `layoutTypes` is required. In earlier API versions, either `fields` or `layoutTypes` is required. In all API versions, to specify both `fields` and `layoutTypes`, you must specify `childRelationships`.
    
    _Available in: v41.0_
    
*   `modes` (query, array of string)
    
    The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. A collection containing any of these values:
    
    *   `Create` —Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
    *   `Edit` —Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
    *   `View` —(Default) Use this mode to build UI that displays a record.
    
    Optional if `layoutTypes` is specified. If `layoutTypes` is not specified, this parameter is ignored.
    
    _Available in: v41.0_
    
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    To return a field whose type is `base64`, specify the field in the `optionalFields` parameter.
    
    In API versions 45.0 and later, either `fields`, `optionalFields`, or `layoutTypes` is required. In earlier API versions, `optionalFields` is optional.
    
    _Available in: v41.0_
    
*   `pageSize` (query, integer)
    
    The maximum number of child records to return on a page.
    
    _Available in: v41.0_
    
*   `updateMru` (query, boolean)
    
    To add to the most recently used (MRU) list view, set to `true`. The default value is `false`.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Batch Results_ The results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `BatchResults`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets the Account.Name field and Account.Contacts child records
# for two accounts.

GET /ui-api/records/batch/001R0000003I6CeIAK,001R0000003I6CgIAK?
  fields=Account.Name&childRelationships=Account.Contacts
```

### GET Get a Record

`GET /ui-api/records/{recordId}`

Operation ID: `getRecordWithLayouts`. Tags: Records.

Returns record data.

Get a record’s data.

_Available in: v41.0_

#### Parameters

*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.
*   `childRelationships` (query, array of string)
    
    A collection of child relationship names. The records with those child relationship names are included in the response. Specify names in the format `{ObjectApiName}.{ChildRelationshipName}` or `{ObjectApiName}.{ChildRelationshipName}.{FieldApiName}`. For example, to specify the Contacts relationship on an Account, use `Account.Contacts`. You can get child relationships one level deep.
    
    To get a relationship name, look in the Object Info response body.
    
    _Available in: v41.0_
    
*   `fields` (query, array of string)
    
    Specifies the fields to return. If this property is specified, the response is a union of `fields` and `optionalFields`.
    
    If the context user doesn’t have access to a field, or if the field doesn’t exist, an error is returned.
    
    If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the `optionalFields` parameter.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    Child relationship records don’t have layouts. To get more fields for these records, specify them in the `fields` parameter.
    
    To return a field whose type is `base64`, specify the field in the `optionalFields` parameter.
    
    [Polymorphic fields](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships_and_polymorph_keys.htm) aren't supported. Including a polymorphic field in `fields` can result in an invalid field error.
    
    In API versions 45.0 and later, either `fields`, `optionalFields`, or `layoutTypes` is required. In earlier API versions, either `fields` or `layoutTypes` is required. In all API versions, to specify both `fields` and `layoutTypes`, you must specify `childRelationships`.
    
    _Available in: v41.0_
    
*   `includeFieldsInBody` (query, boolean)
    
    Specifies whether to return a field that’s defined in the request body but not in the layout. The default value is `false`. When set to `true`, fields that are not in the layout are also included in the response body.
    
    _Available in: v59.0_
    
*   `layoutTypes` (query, array of string)
    
    Specifies the fields to return. If this property is specified, the response is a union of `layoutTypes`, `modes`, and `optionalFields`.
    
    A collection containing any of these values:
    
    *   `Compact` —Use this value to get a layout that contains a record’s key fields.
    *   `Full` —(Default) Use this value to get a full layout.
    
    In API versions 45.0 and later, either `fields`, `optionalFields`, or `layoutTypes` is required. In earlier API versions, either `fields` or `layoutTypes` is required. In all API versions, to specify both `fields` and `layoutTypes`, you must specify `childRelationships`.
    
    _Available in: v41.0_
    
*   `modes` (query, array of string)
    
    The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. A collection containing any of these values:
    
    *   `Create` —Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
    *   `Edit` —Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
    *   `View` —(Default) Use this mode to build UI that displays a record.
    
    Optional if `layoutTypes` is specified. If `layoutTypes` is not specified, this parameter is ignored.
    
    _Available in: v41.0_
    
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    To return a field whose type is `base64`, specify the field in the `optionalFields` parameter.
    
    In API versions 45.0 and later, either `fields`, `optionalFields`, or `layoutTypes` is required. In earlier API versions, `optionalFields` is optional.
    
    _Available in: v41.0_
    
*   `pageSize` (query, integer)
    
    The maximum number of child records to return on a page.
    
    _Available in: v41.0_
    
*   `updateMru` (query, boolean)
    
    To add to the most recently used (MRU) list view, set to `true`. The default value is `false`.
    
    _Available in: v47.0_
    

#### Responses

*   **200** _Record_ The field data, API name, child relationship data, and record type information for a record.
    
    Media type: `application/json`. Schema: `Record`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example gets the data for fields in the compact layout for an opportunity
# record with ID `006R0000001rboIIAQ`. The response includes
# OpportunityCompetitors and Partners child records.

GET /ui-api/records/006R0000001rboIIAQ?layoutTypes=Compact&childRelationships=Opportunity.OpportunityCompetitors,Opportunity.Partners
```

### DELETE Delete a Record

`DELETE /ui-api/records/{recordId}`

Operation ID: `deleteRecord`. Tags: Records.

Returns record data.

Delete a record.

_Available in: v41.0_

#### Delete a record

Deleting a record returns a 200 HTTP status code.

```
DELETE /ui-api/records/001R0000003Gjrt
```

#### Parameters

*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.

#### Responses

*   **200** Success

#### Code samples

_Example: Delete a record · HTTP_

```
DELETE /ui-api/records/001R0000003Gjrt
```

### PATCH Update a Record

`PATCH /ui-api/records/{recordId}`

Operation ID: `updateRecord`. Tags: Records.

Returns record data.

Update a record's data.

User Interface API enforces Salesforce validation rules. If a validation rule fails, the response is an Error with Output.

As of API version 43.0, if you pass read-only fields in a request body, the response is an Error with Output.

_Available in: v41.0_

#### Parameters

*   `recordId` (path, string (Id), required) ID of a custom object record or a [supported object](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) record.
*   `allowSaveOnDuplicate` (query, boolean)
    
    Specifies whether to save a duplicate record. The default value is `false`.
    
    _Available in: v43.0_
    
*   `handleOwnerChange` (query, boolean)
    
    Specifies whether to return a `204 No Content` HTTP status code if the context user loses access to the record during the update. The default value is `false`. When `false`, if the context user loses access to the record during the update, the update completes successfully, however the resource returns an incorrect `404 Not found` HTTP status code.
    
    _Available in: v60.0_
    
*   `includeFieldsInBody` (query, boolean)
    
    Specifies whether to return a field that’s defined in the request body but not in the layout. The default value is `false`. When set to `true`, fields that are not in the layout are also included in the response body.
    
    _Available in: v59.0_
    
*   `triggerOtherEmail` (query, boolean)
    
    For a Case, specifies whether to send email to users outside the organization. In the Salesforce user interface, this email can be triggered by creating, editing, or deleting a contact for a Case.
    
    The default value is `false`.
    
    See [EmailHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_emailheader.htm) in SOAP API Developer Guide.
    
    _Available in: v51.0_
    
*   `triggerUserEmail` (query, boolean)
    
    For a Case or a Lead, specifies whether to send email to users in the organization. In the Salesforce user interface, this email can be triggered by various events: resetting a password, creating a user, changing the Case owner, or adding comments to a Case.
    
    For Case owner changes, also set `useDefaultRule=true`, or no email is sent.
    
    The default value is `false`.
    
    See [EmailHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_emailheader.htm) in SOAP API Developer Guide.
    
    _Available in: v51.0_
    
*   `useDefaultRule` (query, boolean)
    
    For a Case or Lead, specifies whether to use the default (`active`) assignment rule. If you specify `useDefaultRule`, don’t specify an `assignmentRuleId`.
    
    For an Account, specifies whether to apply the default territory assignment rules.
    
    The default value is `false`.
    
    See [AssignmentRuleHeader](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_header_assignmentruleheader.htm) in SOAP API Developer Guide.
    
    _Available in: v51.0_
    

#### Request body

_Available in: v43.0_

Media type: `multipart/form-data`. Schema: `object`.

*   `binaryInputList` (_object_) [Upload a binary file in a multipart/form-data request](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-binary-upload) or in a JSON RecordInput request body.
*   `recordInput` (_object_)
    
    RecordInput
    
    A description of a record to use in a request to create or update a record or in a request to check for duplicate records.
    
    _Available in: v41.0_
    
    Includes all fields of `RecordInput`.
    

#### Responses

*   **200** _Record_ The field data, API name, child relationship data, and record type information for a record.
    
    Media type: `application/json`. Schema: `Record`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example passes a request body to update the name of an Account.

PATCH /ui-api/records/001R0000003Gjrt

{
  "fields": {
    "Name": "Universal Containers"
  }
}
```

_Example: Example 2 · HTTP_

```
# To provide an address, provide the individual fields as separate inputs. The
# compound field is only available in the response.

{
  "fields": {
    "Name": "Local Boxes",
    "BillingState": "WA",
    "BillingStreet": "123 Main Street",
    "BillingCountry": "USA"
  }
}
```

### GET Get Child Records

`GET /ui-api/records/{recordId}/child-relationships/{relationshipName}`

Operation ID: `getChildRelationshipData`. Tags: Records.

Exposes child relationship data on a parent record.

Get child records for a specified record and child relationship name. Relationships are connections between records. On a record detail page, each record in a related list has a child relationship to the parent record.

_Available in: v41.0_

#### Parameters

*   `recordId` (path, string (Id), required) The ID of the record for which you want to get child relationships.
*   `relationshipName` (path, string, required) The name of the child relationship. This value is returned in the Object Info response body and is usually the plural form of the object name.
*   `fields` (query, array of string)
    
    Specifies the fields to return. If this property is specified, the response is a union of `fields` and `optionalFields`.
    
    If the context user doesn’t have access to a field, or if the field doesn’t exist, an error is returned.
    
    If you’re not sure whether the context user has access to a field and you don’t want the request to fail if they don’t, use the `optionalFields` parameter.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    _Available in: v41.0_
    
*   `optionalFields` (query, array of string)
    
    A collection of optional field names. If a field is accessible to the context user, it’s included in the response. If a field isn’t accessible to the context user, it isn’t included in the response, but it doesn’t cause an error.
    
    Specify names in the format `{ObjectApiName}.{FieldName}`. You can get any field that has a named relationship to this record. There’s no limit to the number of fields you can specify.
    
    _Available in: v41.0_
    
*   `page` (query, integer (int32))
    
    The page offset from which to begin returning records. The default value is 0, which returns records from the first page. For example, for `page=2` and `pageSize=10`, the first record returned is the 21st record in the list.
    
    _Available in: v41.0_
    
*   `pageSize` (query, integer (int32))
    
    The maximum number of child records to return on a page. The default value is 5.
    
    _Available in: v41.0_
    
*   `pageToken` (query, string)
    
    A token that represents the page offset.
    
    _Available in: v44.0_
    

#### Responses

*   **200** _Record Collection_ A paginated collection of Record response bodies.
    
    Media type: `application/json`. Schema: `RecordCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example returns all the Contacts related to the Account record
# `001R0000003I6CoIAK`.

GET /ui-api/records/001R0000003I6CoIAK/child-relationships/Contacts

# The response is paginated. Use the `pageSize` parameter to specify the number
# of records per page. The default is 5.

{   
    "count" : 5,
    "currentPageUrl" :
    "/services/data/v68.0/ui-api/records/001R0000003I6CoIAK/child-relationships/Contacts?page=1&pageSize=5",
    "nextPageUrl" :
    "/services/data/v68.0/ui-api/records/001R0000003I6CoIAK/child-relationships/Contacts?page=2&pageSize=5",
    "previousPageUrl" : null,
    "records" : [ {
        "apiName" : "Contact",
        "childRelationships" : { },
        "fields" : {
            "AccountId" : {
                "displayValue" : null,
                "value" : "001R0000003I6CoIAK"
            },
            "Id" : { 
                "displayValue" : null,
                "value" : "003R0000007qXwQIAU"
            },
            "Name" : { 
                "displayValue" : null,
                "value" : "John Smith"
            }
        },
        "id" : "003R0000007qXwQIAU",
        "recordTypeId" : "012000000000000000",
        "recordTypeInfo" : null
    },
    ...
}
```

### GET Get a Batch of Related List Record Counts

`GET /ui-api/related-list-count/batch/{parentRecordId}/{relatedListIds}`

Operation ID: `getRelatedListsRecordCount`. Tags: Lists.

Returns counts for records in multiple related lists.

Returns the record count for a batch of related lists.

_Available in: v50.0_

#### Parameters

*   `parentRecordId` (path, string (Id), required) The ID of the record you want to get related lists for.
*   `maxCount` (query, integer)
    
    The maximum number of records to return. The default value is 20.
    
    _Available in: v50.0_
    
*   `relatedListIds` (path, string, required) Comma-separated IDs of supported related lists for that object.

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get the number of records in the Contracts related list for the account
# `001RM000003UNu6YAG`, make this request.

GET /services/data/v68.0/ui-api/related-list-count/batch/001RM000003UNu6YAG/Contracts,WorkOrders
```

### GET Get Related List Record Count

`GET /ui-api/related-list-count/{parentRecordId}/{relatedListId}`

Operation ID: `getRelatedListRecordCount`. Tags: Lists.

Returns counts for records in related lists.

Returns the record count for a related list.

_Available in: v50.0_

#### Parameters

*   `parentRecordId` (path, string (Id), required) The ID of the record you want to get related lists for.
*   `relatedListId` (path, string, required) The ID of a supported related list for that object.
*   `maxCount` (query, integer)
    
    The maximum number of records to return. The default value is 20.
    
    _Available in: v50.0_
    

#### Responses

*   **200** _Related List Record Count_ The number of records in a given related list.
    
    Media type: `application/json`. Schema: `RelatedListRecordCount`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get the number of records in the Contracts related list for the account
# `001RM000003UNu6YAG`, make this request.

GET /services/data/v68.0/ui-api/related-list-count/001RM000003UNu6YAG/Contracts
```

### GET Get a Batch of Related List Metadata

`GET /ui-api/related-list-info/batch/{parentObjectApiName}/{relatedListNames}`

Operation ID: `getRelatedListInfoBatch`. Tags: Lists.

Returns a batch of related list info.

Returns metadata for a batch of related lists in a page layout.

_Available in: v50.0_

#### Parameters

*   `parentObjectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `relatedListNames` (path, array of string, required) Comma-separated IDs of supported related lists for that object.
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the record. If not provided, the default record type is used.
    
    _Available in: v50.0_
    

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get information about the Contracts and Work Orders related lists for the
# Account object, make this request.

GET /services/data/v68.0/ui-api/related-list-info/batch/Account/Contracts,WorkOrders
```

### GET Get Related Lists for an Object

`GET /ui-api/related-list-info/{parentObjectApiName}`

Operation ID: `getRelatedListInfoCollection`. Tags: Lists.

Returns a collection of related list info for all related lists in a layout.

Returns the related lists in an object’s default layout.

_Available in: v50.0_

#### Parameters

*   `parentObjectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the record. If not provided, the default record type is used.
    
    _Available in: v50.0_
    

#### Responses

*   **200** _Related List Info Summary Collection_ A collection of related lists for a given object.
    
    Media type: `application/json`. Schema: `RelatedListSummaryInfoCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get information about related lists for the Account object, make this
# request:

GET /services/data/v68.0/ui-api/related-list-info/Account
```

### GET Get Related List Metadata

`GET /ui-api/related-list-info/{parentObjectApiName}/{relatedListId}`

Operation ID: `getRelatedListInfoByParentObjectApiName`. Tags: Lists.

Returns related list info.

Returns metadata for a related list in a page layout.

_Available in: v50.0_

#### Parameters

*   `parentObjectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `relatedListId` (path, string, required) The ID of a supported related list for that object, such as Contracts.
*   `fields` (query, array of string)
    
    Fields in the related list to query. If a field is specified and the user doesn’t have access to it or it doesn’t exist, an error occurs.
    
    _Available in: v57.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields in the related list to query. If a field is specified and the user doesn’t have access to it, no error occurs.
    
    _Available in: v57.0_
    
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the record. If unspecified, the default record type for the context user is used. If there is no default record type for the context user, the Salesforce default record type is used.
    
    _Available in: v50.0_
    
*   `restrictColumnsToLayout` (query, boolean)
    
    Indicates whether to retrieve metadata for only the list columns in the page layout (`true`) or all columns (`false`). The default value is true. To further filter columns, also use `fields` and `optionalFields`.
    
    _Available in: v57.0_
    

#### Responses

*   **200** _Related List Info_ Metadata that describes a related list.
    
    Media type: `application/json`. Schema: `RelatedListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get metadata for the Contracts related list in the Account object, make
# this request.

GET /services/data/v68.0/ui-api/related-list-info/Account/Contracts
```

### PATCH Update Related List Metadata

`PATCH /ui-api/related-list-info/{parentObjectApiName}/{relatedListId}`

Operation ID: `updateRelatedListInfoByParentObjectApiName`. Tags: Lists.

Returns related list info.

Update metadata for a related list in a page layout.

_Available in: v50.0_

#### Parameters

*   `parentObjectApiName` (path, string, required) A [supported](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects) object, such as Account.
*   `relatedListId` (path, string, required) The ID of a supported related list for that object, such as Contracts.
*   `recordTypeId` (query, string (Id))
    
    The ID of the record type (RecordType object) for the record. If not provided, the default record type is used.
    
    _Available in: v50.0_
    
      
    Pattern: ^(012)\\w\*.

#### Request body

Media type: `application/json`. Schema: `RelatedListInfoInput`.

#### Responses

*   **200** _Related List Info_ Metadata that describes a related list.
    
    Media type: `application/json`. Schema: `RelatedListInfo`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# This example uses a request body to update the metadata for the Contracts
# related list for the Account object:

PATCH /services/data/v68.0/ui-api/related-list-info/Account/Contracts

{
  "orderedByInfo": [
    {
      "fieldApiName": "Name",
      "isAscending": true
    }
  ],
  "userPreferences": {
    "columnWidths": {
      "Name": -1
    },
    "columnWrap": {
      "Name": false
    }
  }
}
```

### GET Get a Batch of Related List User Preferences

`GET /ui-api/related-list-preferences/batch/{preferencesIds}`

Operation ID: `getRelatedListPreferencesBatch`. Tags: Lists.

A batch of user preferences for a related list.

Returns a batch of user preferences for a related list.

_Available in: v57.0_

#### Parameters

*   `preferencesIds` (path, array of string, required) A comma-delimited set of related list user preference IDs, such as Account.RelatedContactList.

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get user preferences for the Contact and Opportunity related lists on an
# Account, make this request.

GET /services/data/v68.0/ui-api/related-list-preferences/batch/Account.RelatedContactList,Account.RelatedOpportunityList
```

### GET Get Related List User Preferences

`GET /ui-api/related-list-preferences/{preferencesId}`

Operation ID: `getRelatedListPreferences`. Tags: Lists.

User preferences for a related list.

Returns user preferences for a related list.

_Available in: v57.0_

#### Parameters

*   `preferencesId` (path, string, required) The ID of user preferences for a related list, for example, Account.RelatedContactList.

#### Responses

*   **200** _Related List User Preferences_ User preferences for a related list.
    
    Media type: `application/json`. Schema: `RelatedListUserPreferences`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get information about user preferences for a Contact related list on an
# Account, make this request.

GET /services/data/v68.0/ui-api/related-list-preferences/Account.RelatedContactList
```

### PATCH Update Related List User Preferences

`PATCH /ui-api/related-list-preferences/{preferencesId}`

Operation ID: `updateRelatedListPreferences`. Tags: Lists.

User preferences for a related list.

Updates user preferences for a related list.

_Available in: v57.0_

#### Parameters

*   `preferencesId` (path, string, required) The ID of user preferences for a related list, for example, Account.RelatedContactList.

#### Request body (required)

User preferences to update for a related list.

_Available in: v57.0_

Media type: `application/json`. Schema: `RelatedListUserPreferencesInput`.

_Example: example\_1_ Payload 1

```
{
  "columnWidths": {
    "Name": 200
  },
  "columnWrap": {
    "Name": false
  },
  "orderedBy": [
    {
      "fieldApiName": "Name",
      "isAscending": true
    }
  ]
}
```

#### Responses

*   **200** _Related List User Preferences_ User preferences for a related list.
    
    Media type: `application/json`. Schema: `RelatedListUserPreferences`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To update user preferences for a Contact related list on an Account, use this
# request with a request body.

PATCH /services/data/v68.0/ui-api/related-list-preferences/Account.RelatedContactList

{
  "columnWidths": {
    "Name": 200
  },
  "columnWrap": {
    "Name": false
  },
  "orderedBy": [
    {
      "fieldApiName": "Name",
      "isAscending": true
    }
  ]
}
```

### POST Get a Batch of Related List Records with a Request Body

`POST /ui-api/related-list-records/batch/{parentRecordId}`

Operation ID: `postRelatedListRecordsBatch`. Tags: Lists.

Returns a batch of record data to populate several related lists.

Returns record data for a batch of related lists. This resource uses the POST method to let you enter request parameters in the request body instead of the URL.

_Available in: v55.0_

#### Parameters

*   `parentRecordId` (path, string (Id), required) The ID of the record you want to get a batch of related lists for.

#### Request body (required)

Get record data for a batch of related lists.

_Available in: v55.0_

Media type: `application/json`. Schema: `RelatedListRecordsBatchInput`.

_Example: example\_1_ Payload 1

```
{
  "relatedListParameters": [
    {
      "relatedListId": "Contacts",
      "fields": [
        "Name",
        "Id",
        "Birthdate"
      ],
      "optionalFields": [
        "Email"
      ],
      "sortBy": [
        "CreatedDate"
      ],
      "pageSize": 10,
      "where": "{ Account: { AnnualRevenue: { gt: 10000000 } }}"
    },
    {
      "relatedListId": "Opportunities",
      "fields": [
        "Name",
        "Id"
      ],
      "optionalFields": [
        "Email"
      ],
      "sortBy": [
        "CreatedDate"
      ],
      "pageSize": 10,
      "where": "{ Account: { AnnualRevenue: { gt: 10000000 } }}"
    }
  ]
}
```

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
{
  "relatedListParameters": [
    {
      "relatedListId": "Contacts",
      "fields": [
        "Name",
        "Id",
        "Birthdate"
      ],
      "optionalFields": [
        "Email"
      ],
      "sortBy": [
        "CreatedDate"
      ],
      "pageSize": 10,
      "where": "{ Account: { AnnualRevenue: { gt: 10000000 } }}"
    },
    {
      "relatedListId": "Opportunities",
      "fields": [
        "Name",
        "Id"
      ],
      "optionalFields": [
        "Email"
      ],
      "sortBy": [
        "CreatedDate"
      ],
      "pageSize": 10,
      "where": "{ Account: { AnnualRevenue: { gt: 10000000 } }}"
    }
  ]
}
```

### GET Get a Batch of Related List Records with URL Parameters

`GET /ui-api/related-list-records/batch/{parentRecordId}/{relatedListIds}`

Operation ID: `getRelatedListRecordsBatchByRelatedListIds`. Tags: Lists.

Returns a batch of record data to populate several related lists.

Returns record data for a batch of related lists via URL parameters.

_Available in: v50.0_

**Note**: To get record data for a batch of related lists without using complex URL parameters, you can use the POST method and enter request parameters in the request body. See Get a Batch of Related List Records with a Request Body.

#### Parameters

*   `parentRecordId` (path, string (Id), required) The ID of the record you want to get related lists for.
*   `relatedListIds` (path, array of string, required) Comma-separated IDs of supported related lists for the specified record.
*   `fields` (query, array of string)
    
    Fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v50.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v50.0_
    
*   `pageSize` (query, integer)
    
    The number of records from all lists in the request viewed at one time. The default value is 50. Value can be 1–1999.
    
    _Available in: v50.0_
    
*   `sortBy` (query, array of string)
    
    The API names of the fields the related list is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields. If a field is invalid or isn’t accessible to the context user, this parameter is ignored, but no error occurs.
    
    _Available in: v50.0_
    
*   `where` (query, string)
    
    The `where` parameter isn’t supported for GET requests.
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Simplified Batch Results_ The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.
    
    Media type: `application/json`. Schema: `SimplifiedBatch`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get metadata for the Contracts related list for the account record
# `001RM000003UNu6YAG`, make this request:

GET /services/data/v68.0/ui-api/related-list-records/batch/001RM000003UNu6YAG/Contracts,WorkOrders
```

### GET Get Related List Records with URL Parameters

`GET /ui-api/related-list-records/{parentRecordId}/{relatedListId}`

Operation ID: `getRelatedListRecords`. Tags: Lists.

Returns record data to populate a related list.

Returns record data for up to 1,999 records in a related list via URL parameters.

_Available in: v50.0_

**Note**: To get record data for a related list without complex URL parameters, you can use the POST method and enter request parameters in the request body. See Get a Related List Records with a Request Body.

#### Parameters

*   `parentRecordId` (path, string (Id), required) The ID of the record you want to get related lists for.
*   `relatedListId` (path, string, required) The API name of a supported related list for that object, such as Contracts. In API version 62.0 and later, `relatedListId` supports the API name of a child relationship.
*   `fields` (query, array of string)
    
    Fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v50.0_
    
*   `optionalFields` (query, array of string)
    
    Additional fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v50.0_
    
*   `pageSize` (query, integer)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–1999.
    
    _Available in: v50.0_
    
*   `pageToken` (query, string)
    
    The token for additional pages of records beyond the first page. To fetch another page, use the value returned by `nextPageToken` from the previous page.
    
    _Available in: v50.0_
    
*   `sortBy` (query, array of string)
    
    The API names of the fields that the related list is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields. If a field is invalid or isn’t accessible to the context user, this parameter is ignored, but no error occurs.
    
    _Available in: v50.0_
    
*   `where` (query, string)
    
    The `where` parameter isn’t supported for GET requests.
    
    _Available in: v55.0_
    

#### Responses

*   **200** _Related List Record Collection_ A collection of related list records.
    
    Media type: `application/json`. Schema: `RelatedListRecordCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
# To get metadata for the Contracts related list for the account record
# `001RM000003UNu6YAG`, make this request.

GET /services/data/v68.0/ui-api/related-list-records/001RM000003UNu6YAG/Contracts
```

_Example: Example 2 · HTTP_

```
# To get metadata for the Contracts related list for the account record
# `001RM000003UNu6YAG`, and also retrieve the `ContractNumber` field, make this
# request.

GET /services/data/v68.0/ui-api/related-list-records/001RM000003UNu6YAG/Contracts?fields=Contract.ContractNumber
```

### POST Get Related List Records with a Request Body

`POST /ui-api/related-list-records/{parentRecordId}/{relatedListId}`

Operation ID: `postRelatedListRecords`. Tags: Lists.

Returns record data to populate a related list.

Returns record data for up to 1,999 records in a related list. This resource uses the POST method to let you enter request parameters in the request body instead of the URL.

_Available in: v55.0_

#### Parameters

*   `parentRecordId` (path, string (Id), required) The ID of the record you want to get related lists for.
*   `relatedListId` (path, string, required) The API name of a supported related list for that object, such as Contracts. In API version 62.0 and later, `relatedListId` supports the API name of a child relationship.

#### Request body (required)

Get record data for up to 1,999 records in a related list.

_Available in: v55.0_

Media type: `application/json`. Schema: `RelatedListRecordsInput`.

_Example: example\_1_ Payload 1

```
{
  "fields": [
    "Name",
    "Id",
    "Birthdate"
  ],
  "optionalFields": [
    "Email"
  ],
  "sortBy": [
    "CreatedDate"
  ],
  "pageSize": 10,
  "where": "{ Account: { AnnualRevenue: { gt: 10000000 } }}"
}
```

#### Responses

*   **200** _Related List Record Collection_ A collection of related list records.
    
    Media type: `application/json`. Schema: `RelatedListRecordCollection`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
{
  "fields": [
    "Name",
    "Id",
    "Birthdate"
  ],
  "optionalFields": [
    "Email"
  ],
  "sortBy": [
    "CreatedDate"
  ],
  "pageSize": 10,
  "where": "{ Account: { AnnualRevenue: { gt: 10000000 } }}"
}
```

### GET Get a Session CSRF Token

`GET /ui-api/session/csrf`

Operation ID: `getCsrfToken`. Tags: Sessions.

The api resource for getting CSRF.

Get the Cross-Site Request Forgery (CSRF) token for your session to protect requests from malicious third-party sites forgeries.

_Available in: v67.0_

#### Responses

*   **200** _CSRF Token_ Cross-Site Request Forgery (CSRF) token.
    
    Media type: `application/json`. Schema: `CsrfToken`.
    

### GET Get Active Theme

`GET /ui-api/themes/active`

Operation ID: `getActiveTheme`. Tags: Themes.

Retrieve the active org theme.

Get a Salesforce org’s active theme. A theme uses colors, images, and banners to change the overall appearance of Salesforce. Administrators can define themes and switch themes to provide a different look. The User Interface API response matches the Admin’s selection.

_Available in: v42.0_

#### Responses

*   **200** _Theme_ A set of images and banners that make up a theme. Banners display across the top of a page and have a higher aspect ratio than images.
    
    Media type: `application/json`. Schema: `Theme`.
    

### POST Upload a File

`POST /ui-api/records/content-documents/content-versions`

Operation ID: `createContentVersionAndDocument`. Tags: Records.

Content Version

Upload a file such as a document or image.

_Available in: v56.0_

#### Parameters

*   `description` (query, string)
    
    A description of the document or image to be uploaded.
    
    _Available in: v56.0_
    
*   `title` (query, string)
    
    The title of the document or image to be uploaded.
    
    _Available in: v56.0_
    

#### Request body

_Available in: v56.0_

Media type: `multipart/form-data`. Schema: `object`.

*   `file` (_ContentInput_)
*   `fileData` (_string (binary)_) To upload a file or a new file version, provide the binary file in a multipart/form-data body part where name="fileData". See [Upload Binary Files](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-binary-upload) and [Upload Files](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-content-document). Otherwise, use a JSON ContentInput request body.

#### Responses

*   **200** _Content Document Composite_ The file and its relationship to a record.
    
    Media type: `application/json`. Schema: `ContentDocumentComposite`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
POST /ui-api/records/content-documents/content-versions

{
  "description": "A description of the product",
  "title": "product_image"
}
```

### POST Upload a New File Version

`POST /ui-api/records/content-documents/{contentDocumentId}/content-versions`

Operation ID: `createContentVersionWithExistingDocument`. Tags: Records.

Content Version

Upload a new document or image version.

_Available in: v56.0_

#### Parameters

*   `contentDocumentId` (path, string (Id), required) The ID of a previously uploaded file.  
    Pattern: ^(069)\\w\*.
*   `description` (query, string)
    
    A description of the document or image to be uploaded.
    
    _Available in: v56.0_
    
*   `title` (query, string)
    
    The title of the document or image to be uploaded.
    
    _Available in: v56.0_
    

#### Request body

_Available in: v56.0_

Media type: `multipart/form-data`. Schema: `object`.

*   `file` (_ContentInput_)
*   `fileData` (_string (binary)_) To upload a file or a new file version, provide the binary file in a multipart/form-data body part where name="fileData". See [Upload Binary Files](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-binary-upload) and [Upload Files](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-features-records-content-document). Otherwise, use a JSON ContentInput request body.

#### Responses

*   **200** _Content Document Composite_ The file and its relationship to a record.
    
    Media type: `application/json`. Schema: `ContentDocumentComposite`.
    

#### Code samples

_Example: Example 1 · HTTP_

```
POST /ui-api/records/content-documents/0692L00000BDVevQAH/content-versions

{
  "description": "Version 2 of the product image",
  "title": "product_image"
}
```

## Schemas

### FormFactorEnum

Form Factor enumeration.

Type: `string`.

Allowed values: `Large`, `Medium`, `Small`.

### Action

The actions for a single record or a collection of records.

*   `actions` (_object_)
    
    A map of record IDs to the actions for each record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `EntityAction`.
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `url` (_string_)
    
    The URL of the current request.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    

### ActionRetrievalMode

ActionRetrievalMode enumeration.

Type: `string`.

Allowed values: `All`, `PageLayout`.

### QuickActionLayout

The record layout used by the quick action.

*   `actionApiName` (_string_)
    
    The name of the quick action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `layout` (_object_)
    
    RecordLayout
    
    Information about the layout used by the quick action.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordLayout`.
    

### PerformActionInput

Perform a quick action that creates or updates a record.

*   `allowSaveOnDuplicate` (_boolean_)
    
    Specifies whether to save a duplicate record (`true`), or not (`false`). The default value is `false`.
    
    _Available in: v57.0_
    
*   `apiName` (_string_, required)
    
    To API name of the object to create or update.
    
    _Available in: v57.0_
    
*   `contextId` (_string_)
    
    The ID of the related record for the quick action.
    
    Required for performing object-specific quick actions. Optional for performing global quick actions
    
    _Available in: v57.0_
    
*   `fields` (_object_, required)
    
    Map of field names to field values.
    
    _Available in: v57.0_
    
    Additional properties: `object`.
    

### QuickActionExecution

The results that are returned when a quick action executes.

*   `contextId` (_string_)
    
    The ID of the related record for the quick action.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `feedItemId` (_string_)
    
    The ID of the feed item that the action created.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The ID of the record that the action created or updated.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `isCreated` (_boolean_)
    
    Specifies whether the action created records `(true)`, or not `(false)`.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `isSuccess` (_boolean_)
    
    Specifies whether the action executed successfully `(true)`, or not `(false)`.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `successMessage` (_string_)
    
    The action’s success message.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### ActionRelatedListsBatchInput

Query (using POST) for actions in multiple related lists.

*   `relatedListsActionParameters` (_array of ActionRelatedListSingleBatchInput_)
    
    Parameters for each of the related lists in this batch request.
    
    _Available in: v57.0_
    

### SimplifiedBatch

The simplified results from a request to a batch resource. Results include information for each subrequest in the batch.

*   `results` (_object_)
    
    Collection of batch result items
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### ActionInput

Get the actions on related lists on a record detail page.

*   `actionTypes` (_array of string_)
    
    The action type. One or more of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v57.0_
    
*   `apiNames` (_array of string_)
    
    The API names of one or more actions to be retrieved. Use this parameter only when passing `retrievalMode=All`.
    
    _Available in: v57.0_
    
*   `formFactor` (_string_)
    
    The layout display size. One of these values:
    
    *   `Large` —(Default) Use this value to get a layout for desktop display size.
    *   `Medium` —Use this value to get a layout for tablet display size.
    *   `Small` —Use this value to get a layout for phone display size.
    
    _Available in: v57.0_
    
*   `retrievalMode` (_string_)
    
    When the action context is `Record`, this parameter indicates which actions to retrieve from the record page. One of these values:
    
    *   `All` —Retrieves all actions specified in the `apiNames` parameter.
    *   `PageLayout` —(Default) Retrieves actions from the page layout.
    
    _Available in: v57.0_
    
*   `sections` (_array of string_)
    
    The section of the user interface that the actions reside in. One or more of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v57.0_
    

### Apps

A list of apps that the current user has access to.

*   `apps` (_array of App_)
    
    Metadata for an app.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    

### App

The metadata for a single app.

*   `appId` (_string_)
    
    The unique ID of the app.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `description` (_string_)
    
    A description of the app.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `developerName` (_string_)
    
    The API name of the app.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `formFactors` (_array of FormFactorEnum_)
    
    The form factor of the app. One or more of these values:
    
    *   `Large` —App supports the desktop display size.
    *   `Medium` —App supports the tablet display size.
    *   `Small` —App supports the phone display size.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `headerColor` (_string_)
    
    The primary color for the app as selected by an admin. For example, `#0070D2`.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `iconUrl` (_string (url)_)
    
    The URL for the app’s icon.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `isAlertsPinnedViewEnabled` (_boolean_)
    
    If `true`, the Lightning App contains the Alerts pinned view.
    
    _Available in: v69.0_
    
    _Filter group: Small_
    
*   `isNavAutoTempTabsDisabled` (_boolean_)
    
    If `true`, the navigation automatically creates temporary tabs settings.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `isNavPersonalizationDisabled` (_boolean_)
    
    If `true`, navigation personalization is disabled.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `isNavTabPersistenceDisabled` (_boolean_)
    
    If `true`, workspace tabs are cleared for each new console session.
    
    _Available in: v54.0_
    
    _Filter group: Small_
    
*   `isOmniPinnedViewEnabled` (_boolean_)
    
    If `true`, the Omni-Channel sidebar is enabled.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the app.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `logoUrl` (_string (url)_)
    
    The logo URL of the app as selected by the admin.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `mobileStartUrl` (_string (url)_, nullable)
    
    The mobile launch URL for the app. This field is used with client apps and Experience Builder sites. For sites only, this location is a fully qualified domain name. For other apps, it’s a relative URL.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `navItems` (_array of NavItem_)
    
    The metadata for the navigation tabs of the app.
    
    Only `navItems` with supported `formFactors` values are returned.
    
    _Available in: v43.0_
    
    _Filter group: Big_
    
*   `selected` (_boolean_)
    
    If `true`, this app is the default app for the user.
    
    _Available in: v43.0_
    
    _Filter group: Big_
    
*   `startUrl` (_string (url)_)
    
    The launch URL of the app.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `type` (_object_)
    
    AppTypeEnum
    
    The type of the app.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
    Includes all fields of `AppTypeEnum`.
    
*   `uiType` (_string_)
    
    The UI type for the app. One of these values:
    
    *   `Salesforce Classic`
    *   `Lightning Experience`
    
    This property was deprecated in API version 47.0. In API version 47.0 and later, use `type` instead.
    
    _Available in: v43.0–46.0_
    
    _Filter group: Small_
    
*   `userNavItems` (_array of NavItem_)
    
    The user's navigation tabs for the app.
    
    _Available in: v43.0_
    
    _Filter group: Big_
    

### NavItems

An ordered list of navigation items (tabs) for the current user.

*   `currentPageUrl` (_string (url)_)
    
    URL to the current page of navigation tabs.
    
    _Available in: v45.0_
    
    _Filter group: Medium_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `navItems` (_array of NavItem_)
    
    Metadata for navigation tabs.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    URL to the next page of navigation tabs.
    
    _Available in: v45.0_
    
    _Filter group: Medium_
    

### NavItemsInput

An ordered list of nav items

*   `navItems` (_array of NavItemInput_, required)
    
    A list of navigation items (tabs) in the updated order they should appear. The updated order persists across desktop and mobile environments.
    
    _Available in: v47.0_
    

### DuplicatesConfiguration

Contains information about duplicate management configuration for an object. Learn whether duplicate management is configured, which fields are used to determine whether duplicate records exist, and which duplicate rules are active.

*   `apiName` (_string_)
    
    The API name of the object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `dedupeEnabled` (_boolean_)
    
    Indicates whether any duplicate rules are active for the object (`true`) or not (`false`).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `dedupeFields` (_array of string_)
    
    The fields used to determine whether a record is a duplicate. Lists all fields that are used in all matching rules that are currently active.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `duplicateRules` (_array of DuplicateRule_)
    
    The duplicate rules that are active for the object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `predupeEnabled` (_boolean_)
    
    Indicates whether matching rules are active for the object (`true`) or not (`false`).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### FavoriteCollection

A list of favorites.

*   `favorites` (_array of Favorite_)
    
    A list of favorites.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### FavoriteTargetTypeEnum

The type of favorite. One of these values:

*   `ListView` —A favorited list view.
*   `ObjectHome` —A favorited object home.
*   `Record` —A favorited record.
*   `Tab` —A favorited tab.

in a POST request. Do not specify in a PATCH request.

_Available in: v41.0_

Type: `string`.

Allowed values: `ListView`, `ObjectHome`, `Record`, `Tab`.

### FavoriteInput

A favorite to create or update.

*   `name` (_string_)
    
    The name of the favorite.
    
    Required for PATCH if `sortOrder` isn't specified. You may specify both.
    
    _Available in: v41.0_
    
*   `sortOrder` (_integer_)
    
    The sort order of the favorite, from 1 to N.
    
    Required for PATCH if `name` is unspecified. You may specify both.
    
    _Available in: v41.0_
    
*   `target` (_string_, required)
    
    The record, API name, or content being favorited.
    
    in a POST request. Do not specify in a PATCH request.
    
    _Available in: v41.0_
    
*   `targetType` (_object_, required)
    
    FavoriteTargetTypeEnum
    
    The type of favorite. One of these values:
    
    *   `ListView` —A favorited list view.
    *   `ObjectHome` —A favorited object home.
    *   `Record` —A favorited record.
    *   `Tab` —A favorited tab.
    
    in a POST request. Do not specify in a PATCH request.
    
    _Available in: v41.0_
    
    Includes all fields of `FavoriteTargetTypeEnum`.
    

### Favorite

A single favorite.

*   `accessCount` (_integer_)
    
    The number of times this favorite has been used.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `iconColor` (_string_)
    
    The color of the icon for this favorite, usually the related object’s color.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `iconUrl` (_string_)
    
    The URL of the icon for the favorite, usually the related object’s icon.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `id` (_string_)
    
    The ID of the favorite.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lastAccessDate` (_string (date-time)_)
    
    The last time this favorite was used. The value is in [ISO 8061](https://www.w3.org/TR/NOTE-datetime) date and time format.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `name` (_string_)
    
    The name of the favorite.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `objectType` (_string_)
    
    The developer name of the entity associated with this favorite, if any.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `sortOrder` (_integer_)
    
    The sort order of the favorite, from 1 to N.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `subtitle` (_string_)
    
    The subtitle of the favorite, usually the object’s label. Provides additional information about the type of record or content being favorited.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `target` (_string_)
    
    The record, API name, or content being favorited.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `targetType` (_object_)
    
    FavoriteTargetTypeEnum
    
    The type of record or content being favorited. One of these values:
    
    *   `ListView` —A favorited list view.
    *   `ObjectHome` —A favorited object home.
    *   `Record` —A favorited record.
    *   `Tab` —A favorited tab.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `FavoriteTargetTypeEnum`.
    

### FavoriteBatchCollectionInput

A collection of all the favorites in a batch. Pass this request body to update a batch of favorites.

*   `favorites` (_array of FavoriteBatchInput_, required)
    
    The list of favorites to keep and update.
    
    _Available in: v41.0_
    

### LayoutType

The layout type for the record. One of these values:

*   `Compact` —Use this value to get a layout that contains a record’s key fields.
*   `Full` —(Default) Use this value to get a full layout.

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Compact`, `Full`, `Mdp`, `Path_Assistant`, `Search`, `Service_Document`.

### Mode

The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. One of these values:

*   `Create` —Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
*   `Edit` —Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
*   `View` —(Default) Use this mode to build UI that displays a record.

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Clone`, `Create`, `Edit`, `View`.

### RecordLayout

The layout information for a record.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The layout ID.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `layoutType` (_object_)
    
    LayoutType
    
    The layout type for the record. One of these values:
    
    *   `Compact` —Use this value to get a layout that contains a record’s key fields.
    *   `Full` —(Default) Use this value to get a full layout.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `LayoutType`.
    
*   `mode` (_object_)
    
    Mode
    
    The access mode for the record. This value determines which fields to get from a layout. Layouts have different fields for create, edit, and view modes. For example, formula fields are rendered in view mode, but not in create mode because they’re calculated at run time, like formulas in a spreadsheet. One of these values:
    
    *   `Create` —Use this mode if you intend to build UI that lets a user create a record. This mode is used by the `/ui-api/record-defaults/create/{apiName}` resource.
    *   `Edit` —Use this mode if you intend to build UI that lets a user edit a record. This mode is used by the `/ui-api/record-defaults/clone/{recordId}` resource.
    *   `View` —(Default) Use this mode to build UI that displays a record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `Mode`.
    
*   `objectApiName` (_string_)
    
    The API name of the object that the layout is associated with.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `recordTypeId` (_string (Id)_)
    
    The record type ID for this record.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `saveOptions` (_array of RecordLayoutSaveOption_, nullable)
    
    The save options for the layout.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `sections` (_array of RecordLayoutSection_)
    
    A collection of layout sections.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### ListInfo

Metadata that describes a list.

*   `cloneable` (_boolean_)
    
    Indicates whether the list can be cloned.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `createable` (_boolean_)
    
    Indicates whether a list for the object can be created.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `deletable` (_boolean_)
    
    Indicates whether the list can be deleted.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `displayColumns` (_array of ListColumn_)
    
    All display columns for the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `filteredByInfo` (_array of ListFilterByInfo_)
    
    Filtering information for the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `filterLogicString` (_string_, nullable)
    
    The filter logic string, such as (1 OR 2) and 3. Indexes start with 1.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `hasMassActions` (_boolean_)
    
    Indicates whether the list has mass actions.
    
    _Available in: v62.0_
    
    _Filter group: Small_
    
*   `id` (_object_)
    
    ListReference
    
    Identity information for the list.
    
    _Available in: v42.0 only_
    
    _Filter group: Small_
    
    Includes all fields of `ListReference`.
    
*   `inlineEditDetails` (_object_)
    
    ListInlineEditDetails
    
    Inline edit details for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListInlineEditDetails`.
    
*   `label` (_string_)
    
    The list’s display label. For example, All Accounts.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `listReference` (_object_)
    
    ListReference
    
    Object representing the list.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListReference`.
    
*   `listShares` (_array of ListInfoShareCategory_)
    
    Items that the list is shared with.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `listViewApiName` (_string_)
    
    The list’s API name. For example, `AllAccounts` or `__Recent`, for the most recently used (MRU) list view for the object.
    
    _Available in: v42.0 only_
    
    _Filter group: Small_
    
*   `objectApiNames` (_array of string_)
    
    API names of objects that are returned by the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `orderedByInfo` (_array of ListOrderByInfo_)
    
    Ordering information for the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `scope` (_object_)
    
    ListScope
    
    Scope information for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListScope`.
    
*   `searchable` (_boolean_)
    
    Indicates whether the list can be searched.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `updateable` (_boolean_)
    
    Indicates whether the list can be updated.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `userPreferences` (_object_)
    
    ListUserPreference
    
    User preferences for the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListUserPreference`.
    
*   `visibility` (_object_)
    
    ListVisibility
    
    Visibility of the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListVisibility`.
    
*   `visibilityEditable` (_boolean_)
    
    Indicates whether the visibility of the list can be edited.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ListInfoSummaryCollection

List info summary collection.

*   `count` (_integer_)
    
    Total count of lists returned.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `currentPageToken` (_string_)
    
    Page token of the current page of lists.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `currentPageUrl` (_string (url)_)
    
    URL of the current page of lists.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `lists` (_array of ListInfoSummary_)
    
    Collection of list summaries.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `nextPageToken` (_string_, nullable)
    
    Page token of the next page of lists.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    URL of the next page of lists.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    API name of the object in the URL.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `pageSize` (_integer_)
    
    Page size specified in the query parameter or the default value.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `previousPageToken` (_string_, nullable)
    
    Page token of the previous page of lists.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `previousPageUrl` (_string (url)_, nullable)
    
    URL of the previous page of lists.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `queryString` (_string_, nullable)
    
    Query string specified in the query parameter or null.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `recentListsOnly` (_boolean_)
    
    Indicates whether recent lists only were returned (`true`) or not (`false`).
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListInfoPostInput

Info to create a list.

*   `displayColumns` (_array of string_)
    
    Display columns (field API names) for the list.
    
    _Available in: v61.0_
    
*   `filteredByInfo` (_array of ListFilterByInfoInput_)
    
    Filtering information for the list.
    
    _Available in: v61.0_
    
*   `filterLogicString` (_string_)
    
    Filter logic string, such as (1 OR 2) and 3. Indexes start with 1.
    
    _Available in: v61.0_
    
*   `includeDefaultAttributes` (_boolean_)
    
    Specifies whether to include the default attributes (`true`) or not (`false`).
    
    _Available in: v63.0_
    
*   `label` (_string_)
    
    List’s display label, for example, All Accounts.
    
    _Available in: v61.0_
    
*   `listShares` (_array of string_)
    
    Objects the list is shared with, if visibility is shared.
    
    For role sharing, use `Role.{RoleAPIName}`. For group sharing, use `{groupType.GroupApiName}`, where `{groupType}` is one of the `type` values for the [Group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_group.htm) object.
    
    _Available in: v61.0_
    
*   `listViewApiName` (_string_)
    
    API name for the list. This property is optional but strongly recommended. If unspecified, a default API name is generated.
    
    _Available in: v61.0_
    
*   `scope` (_object_)
    
    ListScopeInput
    
    Scope information for the list.
    
    _Available in: v61.0_
    
    Includes all fields of `ListScopeInput`.
    
*   `visibility` (_object_)
    
    ListVisibility
    
    List’s visibility.
    
    _Available in: v61.0_
    
    Includes all fields of `ListVisibility`.
    

### ListInfoInput

Info to update a list.

*   `displayColumns` (_array of string_)
    
    Display columns (field API names) for the list.
    
    _Available in: v61.0_
    
*   `filteredByInfo` (_array of ListFilterByInfoInput_)
    
    Filtering information for the list.
    
    _Available in: v61.0_
    
*   `filterLogicString` (_string_)
    
    Filter logic string, such as (1 OR 2) and 3. Indexes start with 1.
    
    _Available in: v61.0_
    
*   `label` (_string_)
    
    List’s display label, for example, All Accounts.
    
    _Available in: v61.0_
    
*   `listShares` (_array of string_)
    
    Objects the list is shared with, if visibility is shared.
    
    _Available in: v61.0_
    
*   `scope` (_object_)
    
    ListScopeInput
    
    Scope information for the list.
    
    _Available in: v61.0_
    
    Includes all fields of `ListScopeInput`.
    
*   `visibility` (_object_)
    
    ListVisibility
    
    List’s visibility.
    
    _Available in: v61.0_
    
    Includes all fields of `ListVisibility`.
    

### ListObjectInfo

List object info.

*   `availableScopes` (_array of ListObjectScope_)
    
    Information about available scopes for the object.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `columns` (_array of ListObjectColumn_)
    
    Information about available columns for the object.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `createable` (_boolean_)
    
    Indicates whether a new list for the object can be created (`true`) or not (`false`).
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    Object API name.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `publicCreateable` (_boolean_)
    
    Indicates whether the context user can create a public list view for the object (`true`) or not (`false`).
    
    If `publicCreateable` is `true`, `sharedCreateable` is also `true`.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
*   `publicOrSharedCreateable` (_boolean_)
    
    Indicates whether the context user can create a public list view for the object (`true`) or not (`false`).
    
    This property is deprecated in version 67.0. In version 67.0 and later, we recommend using `publicCreateable` or `sharedCreateable` for this information.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `relatedEntityApiName` (_string_)
    
    API name of the related object to which this list can be scoped, or null.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `sharedCreateable` (_boolean_)
    
    Indicates whether the context user can create a shared list view for the object (`true`) or not (`false`).
    
    _Available in: v67.0_
    
    _Filter group: Small_
    

### ListPreferences

List preferences.

*   `columnWidths` (_object_)
    
    Column width preferences for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Additional properties: `integer`.
    
*   `columnWrap` (_object_)
    
    Column wrapping preferences for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Additional properties: `boolean`.
    
*   `listReference` (_object_)
    
    ListReference
    
    Reference information for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListReference`.
    
*   `orderedBy` (_array of ListOrderByInfo_)
    
    Ordering preference for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListPreferencesInput

List preferences to update.

*   `columnWidths` (_object_)
    
    Column width preferences to update. If you pass a null value, preferences reset to the default.
    
    _Available in: v61.0_
    
    Additional properties: `integer`.
    
*   `columnWrap` (_object_)
    
    Column wrap preferences to update. If you pass a null value, preferences reset to the default.
    
    _Available in: v61.0_
    
    Additional properties: `boolean`.
    
*   `orderedBy` (_array of ListOrderedByInfoInput_)
    
    Ordering preferences to update. If you pass a null value, preferences reset to the default.
    
    In API version 63.0 and later, you can sort by up to five columns. In earlier versions, results are sorted by the first column.
    
    _Available in: v61.0_
    

### ListRecordCollection

A collection of list view records.

*   `count` (_integer_)
    
    The total count of records returned.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `currentPageToken` (_string_)
    
    The token for the current page of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `currentPageUrl` (_string (url)_)
    
    The URL of the current page of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `fields` (_array of string_)
    
    List of fields specified in the request. If a field isn’t available to the user, an error occurs.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `listInfoETag` (_string_)
    
    An entity tag that you can compare between responses to determine changes to list information.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `listReference` (_object_)
    
    ListReference
    
    The list the records belong to.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListReference`.
    
*   `nextPageToken` (_string_, nullable)
    
    The token for the next page of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    The URL of the next page of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `optionalFields` (_array of string_)
    
    Optional fields specified in the request. If a field isn’t available to the user, no error occurs and the field isn’t included in the response.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `pageSize` (_integer_)
    
    The number of list records viewed at one time. The default value is 50.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `previousPageToken` (_string_, nullable)
    
    The token for the previous page of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `previousPageUrl` (_string (url)_, nullable)
    
    The URL of the previous page of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `records` (_array of Record_)
    
    A collection of records.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `searchTerm` (_string_, nullable)
    
    Search term specified in the request.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `sortBy` (_string_, nullable)
    
    The API name of the field the list view is sorted by. If the name is preceded with `-`, the sort order is descending.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `where` (_string_, nullable)
    
    Where string specified in the request.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListRecordsInput

Record data to query for a list view.

*   `fields` (_array of string_)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v61.0_
    
*   `optionalFields` (_array of string_)
    
    Additional fields queried for the records returned. These fields don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v61.0_
    
*   `pageSize` (_integer_)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–2000.
    
    _Available in: v61.0_
    
*   `pageToken` (_string_)
    
    A token that represents the page offset. To indicate where the page starts, use this value with the `pageSize` parameter. The maximum offset is 2000 and the default is 0.
    
    _Available in: v61.0_
    
*   `searchTerm` (_string_)
    
    Search term to filter the results. Wildcards are supported.
    
    _Available in: v61.0_
    
*   `sortBy` (_array of string_)
    
    The API names of the fields the list view is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v61.0_
    
*   `where` (_string_)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v61.0_
    

### ListUi

The record data and metadata for a list view.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `info` (_object_)
    
    ListInfo
    
    The metadata for the list view.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListInfo`.
    
*   `records` (_object_)
    
    ListRecordCollection
    
    The record data for the list view.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListRecordCollection`.
    

### ListViewSummaryCollection

A collection of list views for a given object.

*   `count` (_integer_)
    
    The total number of list views returned.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `currentPageToken` (_string_)
    
    The pageToken of the current page of list views.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `currentPageUrl` (_string (url)_)
    
    The URL of the current page of list views.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `lists` (_array of ListViewSummary_)
    
    Collection of list views for the given object
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `nextPageToken` (_string_, nullable)
    
    The pageToken of the next page of list views.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    The URL of the next page of list views
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    A supported object, such as Account.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `pageSize` (_integer_)
    
    The number of list records viewed at one time. The default value is 20.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `previousPageToken` (_string_, nullable)
    
    The pageToken of the previous page of list views.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `previousPageUrl` (_string (url)_, nullable)
    
    The URL of the previous page of list views.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `queryString` (_string_, nullable)
    
    The query string used in the query parameter.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `recentListsOnly` (_boolean_)
    
    Show only recently viewed lists. The default value is `false`.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### SearchType

Search type enumeration.

Type: `string`.

Allowed values: `Recent`, `Search`, `TypeAhead`.

### LookupPOSTRequestBody

Get lookup field suggestions.

*   `orderBy` (_array of ListOrderedByInfoInput_)
    
    Information describing how to order the results.
    
    _Available in: v63.0_
    
*   `sourceRecord` (_object_, required)
    
    RecordInput
    
    The source record in which the lookup relationship field is being edited.
    
    The presence of the source record “Id” is required within the “fields” property. Accepted values are “null” when creating a new record and a valid record ID when updating an existing record.
    
    Some lookup fields have lookup filters that restrict the values they can accept by referencing fields on the source object. These fields are called dependent lookup fields or controlling fields. You must pass all controlling fields and their values to the lookups resource within the “fields” property.
    
    To know whether a field is a lookup controlling field, check the Object Info response body for a non-null filteredLookupInfo property. Get the field values from the Record response body. Both responses are returned from the /ui-api/record-ui/{recordIds} resource.
    
    Properties “allowSaveOnDuplicate” and “apiName” are not used.
    
    _Available in: v60.0_
    
    Includes all fields of `RecordInput`.
    

### LookupValues

Records, organized by object type, and metadata in a lookup relationship.

*   `lookupResults` (_object_)
    
    A map of object API names to Record Collection response bodies containing the lookup results for that object type.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `metadata` (_object_)
    
    A map of object API names to Lookup Metadata response bodies containing the metadata results.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `LookupMetadata`.
    

### ObjectInfoDirectory

A directory of objects that are supported by User Interface API and available to the context user.

*   `objects` (_object_)
    
    A map of objects supported by User Interface API to their object info directory entries.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `ObjectInfoDirectoryEntry`.
    

### ObjectInfo

The metadata for an object.

**Note**: Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

*   `apiName` (_string_)
    
    The object's API name.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `associateEntityType` (_string_, nullable)
    
    If the object is associated with a parent object, the type of association it has to its parent, such as `History`. Otherwise, its value is `null`.
    
    _Available in: v50.0_
    
    _Filter group: Medium_
    
*   `associateParentEntity` (_string_, nullable)
    
    If the object is associated with a parent object, the parent object it’s associated with. Otherwise, its value is `null`.
    
    _Available in: v50.0_
    
    _Filter group: Medium_
    
*   `childRelationships` (_array of ChildRelationship_)
    
    The object’s child relationships.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `compactLayoutable` (_boolean_)
    
    Indicates whether the object can have compact layouts.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `createable` (_boolean_)
    
    Indicates whether the object can be created.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `custom` (_boolean_)
    
    Indicates whether the object is custom.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `defaultRecordTypeId` (_string (Id)_, nullable)
    
    The ID for the default record type for this object, if any. If there isn’t a default record type, this value is the master record type, which is `012000000000000AAA`. If the record is a nested record (for example, in a request for an Account, the User object is a nested record), the value is `null`.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `deletable` (_boolean_)
    
    Indicates whether the object can be deleted.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `deleteable` (_boolean_)
    
    Indicates whether the object can be deleted. Only available in API version 41.0. In API version 42.0, we spelled it correctly.
    
    _Available in: v41.0–41.0_
    
    _Filter group: Small_
    
*   `dependentFields` (_object_)
    
    A map of the dependent fields tree structure. Each nested object is another Map<String, Object>. When the object is empty, it indicates a leaf of the tree, which is a field that doesn’t control other fields. An object can have multiple independent trees, which means this property can have multiple root objects.
    
    Imagine an object with the picklists Continents\_\_c, Countries\_\_c, and Cities\_\_c. Continents\_\_c is the root. Cities\_\_c is a leaf. Continents\_\_c and Countries\_\_c are controlling fields. Countries\_\_c and Cities\_\_c are dependent picklists.
    
    _Available in: v42.0_
    
    _Filter group: Big_
    
    Additional properties: `object`.
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `feedEnabled` (_boolean_)
    
    Indicates whether the object can have feeds.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `fields` (_object_)
    
    A map of field API name to information about the field. This map only contains fields relevant to the requested layout and mode.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
    Additional properties: `Field`.
    
*   `keyPrefix` (_string_, nullable)
    
    The key prefix for IDs of this object.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `label` (_string_)
    
    The object's display label.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `labelPlural` (_string_)
    
    The plural form of the object's display label.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `layoutable` (_boolean_)
    
    Indicates whether the object can have a layout.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `mruEnabled` (_boolean_)
    
    Indicates whether the object can appear in Most Recently Used lists.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `nameFields` (_array of string_)
    
    A collection of the API names of the fields used to identify the name field for standard and custom objects. Typically there is one name field per object, except where `FirstName` and `LastName` fields are used.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `queryable` (_boolean_)
    
    Indicates whether the context user can query the object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `recordTypeInfos` (_object_)
    
    A map of record type IDs to information about the record type. All record types are visible whether the user has access to them.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
    Additional properties: `RecordTypeInfo`.
    
*   `searchable` (_boolean_)
    
    Indicates whether the object can be searched.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `searchLayoutable` (_boolean_)
    
    Indicates whether the object can have search layouts.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `themeInfo` (_object_)
    
    ThemeInfo
    
    Theme information for the object.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
    Includes all fields of `ThemeInfo`.
    
*   `updateable` (_boolean_)
    
    Indicates whether the object can be updated.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### PicklistValuesCollection

A collection of picklist values for all the picklists of a specified record type.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `picklistFieldValues` (_object_)
    
    A map of field names to Picklist Values response bodies. This map contains all the picklist values for all the picklists of a specified record type, including dependent picklists. If a field isn’t a picklist, it isn’t represented in the map.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `PicklistValues`.
    

### PicklistValues

The picklist values for a field, scoped to a record type. If a picklist is dependent, this response includes the values of its immediate controlling field and how they map to the picklist.

*   `controllerValues` (_object_)
    
    If the picklist is dependent, this property is a map of its immediate controlling field’s picklist values to their indexes.
    
    *   If the controlling field is a picklist, the String is the picklist value and the integer is the value’s index.
    *   If the controlling field is a checkbox, the values in the map are `"false": 0` and `"true": 1`.
    
    If the picklist is independent, the map is empty.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `integer`.
    
*   `defaultValue` (_object_)
    
    PicklistValue
    
    The default value for the picklist, or `null` if there isn't one.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `PicklistValue`.
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    A User Interface API resource that represents this payload.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `values` (_array of PicklistValue_)
    
    A list of values for this object, record type, field combination.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### RecordInput

A description of a record to use in a request to create or update a record or in a request to check for duplicate records.

*   `allowSaveOnDuplicate` (_boolean_)
    
    Specifies whether to save a duplicate record (`true`), or not (`false`). The default value is `false`.
    
    Don’t specify this property when checking for duplicate records.
    
    _Available in: v43.0_
    
*   `apiName` (_string_)
    
    To create a record, specify the API name of an Object from which to create the record. To update a record, use `null` or don’t pass this property. To check for duplicate records, specify the API name of the object for which you’re performing the duplicate check.
    
    Required to create a record. Required to check for duplicate records.
    
    _Available in: v41.0_
    
*   `fields` (_object_, required)
    
    Map of field names to field values.
    
    Format data types according to these rules:
    
    *   `Address` —JSON String. Addresses are compound fields and must be broken up into their constituent fields. See the previous example.
    *   `Boolean` —JSON Boolean, `true` or `false`
    *   `Currency` —JSON Number (for example, `67.54`)
    *   `Date` —JSON string (for example, `2020-04-20`)
    *   `DateTime` —JSON string in ISO 8601 format (for example, `2012-02-18T06:40:41.000Z`)
    *   `Double` —JSON Number
    *   `Email` —JSON String (for example, `joe@smith.com`)
    *   `EncryptedString` —JSON String
    *   `Int` —JSON Number
    *   `Location` —JSON String. Location fields are compound fields and must be broken up into their constituent fields.
    *   `MultiPicklist` —JSON String (for example, `Dog;Cat;Fish)`.
    *   `Percent` —JSON Number
    *   `Phone` —JSON String
    *   `Picklist` —JSON String
    *   `Reference` —JSON String
    *   `String` —JSON String
    *   `TextArea` —JSON String
    *   `Time` —JSON String in format `HH:MM:SS`
    *   `Url` —JSON String
    
    To specify the main record type, either don’t specify the `RecordTypeId` field, or set it to `null`.
    
    _Available in: v41.0_
    
    Additional properties: `any`.
    

### Duplicates

The results of a check for duplicate records.

*   `allowSave` (_boolean_)
    
    Indicates whether this duplicate record can be saved (`true`) or not (`false`).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `duplicateError` (_boolean_)
    
    Indicates whether duplicate records exist (`true`) or not (`false`).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `duplicateRules` (_array of string_)
    
    A list of the duplicate rules that were used to determine whether duplicate records exist.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `matches` (_array of Match_)
    
    The IDs of the duplicate records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RecordDefaults

The default information and data needed to create or clone a record. Use these values in a request to `POST /ui-api/records`.

*   `layout` (_object_)
    
    RecordLayout
    
    Record layout information.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
    Includes all fields of `RecordLayout`.
    
*   `objectInfo` (_object_)
    
    ObjectInfo
    
    Object metadata.
    
    _Available in: v41.0–41.0_
    
    _Filter group: Big_
    
    Includes all fields of `ObjectInfo`.
    
*   `objectInfos` (_object_)
    
    A map of object metadata.
    
    _Available in: v42.0_
    
    _Filter group: Big_
    
    Additional properties: `ObjectInfo`.
    
*   `record` (_object_)
    
    Record
    
    Pre-populated record data.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `Record`.
    

### RecordDefaultsTemplateClone

A record template containing the default information and data needed to clone a record. Use these values in a request to `POST /ui-api/records`.

*   `objectInfos` (_object_)
    
    A map of object metadata.
    
    _Available in: v49.0_
    
    _Filter group: Big_
    
    Additional properties: `ObjectInfo`.
    
*   `record` (_object_)
    
    RecordTemplateClone
    
    Pre-populated record data.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordTemplateClone`.
    

### RecordDefaultsTemplateCreate

A record template containing the default information and data needed to create a record. Use these values in a request to `POST /ui-api/records`.

*   `objectInfos` (_object_)
    
    A collection of object metadata.
    
    _Available in: v49.0_
    
    _Filter group: Big_
    
    Additional properties: `ObjectInfo`.
    
*   `record` (_object_)
    
    RecordTemplateCreate
    
    Pre-populated record data.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordTemplateCreate`.
    

### RecordUi

The layout information, field information, and data for a record.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `layouts` (_object_)
    
    A map of object API names to layout information for each object.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
    Additional properties: `RecordLayout`.
    
*   `layoutUserStates` (_object_)
    
    A map of layout IDs to user state information.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
    Additional properties: `RecordLayoutUserState`.
    
*   `objectInfos` (_object_)
    
    A map of object API names to each object’s metadata.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
    Additional properties: `ObjectInfo`.
    
*   `records` (_object_)
    
    A map of record IDs to each record’s data.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `Record`.
    

### Record

The field data, API name, child relationship data, and record type information for a record.

*   `apiName` (_string_)
    
    The API name for this record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `childRelationships` (_object_)
    
    The child relationship data for this record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `RecordCollection`.
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `fields` (_object_)
    
    The field data for this record, matching the requested layout and mode.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `FieldValue`.
    
*   `id` (_string (Id)_)
    
    The ID of this record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lastModifiedById` (_string (Id)_, nullable)
    
    The ID of the user who last updated this record.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `lastModifiedDate` (_string (date-time)_, nullable)
    
    The date and time when a user last modified this record. Date and time information is in ISO 8601 format.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `recordTypeId` (_string (Id)_, nullable)
    
    The record type ID for this record.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    
*   `recordTypeInfo` (_object_)
    
    RecordTypeInfo
    
    The record type info for this record, if any.
    
    This property is returned for only two levels of nested records. Instead, use `recordTypeId`, which is returned for every record in a response.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordTypeInfo`.
    
*   `systemModstamp` (_string (date-time)_, nullable)
    
    The date and time when a user or an automated process (such as a trigger) last modified this record. Date and time information is in ISO 8601 format.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `weakEtag` (_string_, read-only)
    
    A weak entity tag that you can compare between responses to determine changes to records.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### BatchInput

A description of multiple operations for a request to create, update, or delete a batch of records.

*   `allOrNone` (_boolean_)
    
    Specifies whether to stop processing the request and rollback any changes when the request encounters an error. The default is `true`.
    
    _Available in: v59.0_
    
*   `operations` (_array of BatchOperationInput_, required)
    
    A description of records and operation types.
    
    _Available in: v59.0_
    

### BatchResults

The results from a request to a batch resource. Results include information for each subrequest in the batch.

*   `hasErrors` (_boolean_)
    
    `true` if at least one of the results in the result set is an HTTP status code in the 400 or 500 range; `false` otherwise
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `results` (_array of BatchResult_)
    
    Collection of batch result items
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### RecordCollection

A paginated collection of Record response bodies.

*   `count` (_integer_)
    
    The total count of records returned.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `currentPageToken` (_string_, nullable)
    
    Token identifying the current page.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `currentPageUrl` (_string (url)_)
    
    User Interface API URL identifying the current page.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `nextPageToken` (_string_, nullable)
    
    Token identifying the next page, or `null` if there isn’t a next page.
    
    _Available in: Small, 44.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    User Interface API URL identifying the next page.
    
    _Available in: Small, 41.0_
    
    _Filter group: Small_
    
*   `previousPageToken` (_string_, nullable)
    
    Token identifying the previous page, or `null` if there isn’t a previous page.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `previousPageUrl` (_string (url)_, nullable)
    
    User Interface API URL identifying the previous page.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `records` (_array of Record_)
    
    A collection of records.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### RelatedListRecordCount

The number of records in a given related list.

*   `count` (_integer_, nullable)
    
    The number of records in the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `hasMore` (_boolean_)
    
    Indicates whether there are more records than the provided count.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `listReference` (_object_)
    
    RelatedListReference
    
    The related list referenced.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `RelatedListReference`.
    

### RelatedListSummaryInfoCollection

A collection of related lists for a given object.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `parentObjectApiName` (_string_)
    
    The API name of the parent object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `parentRecordTypeId` (_string (Id)_, nullable)
    
    The record type ID of the parent.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `relatedLists` (_array of RelatedListSummaryInfo_)
    
    Related list information.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RelatedListInfo

Metadata that describes a related list.

*   `cloneable` (_boolean_)
    
    Indicates whether the related list can be cloned.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `createable` (_boolean_)
    
    Indicates whether a new related list for this related list’s object can be created.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `deletable` (_boolean_)
    
    Indicates whether the related list can be deleted.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `displayColumns` (_array of RelatedListColumn_)
    
    All display columns for this related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `fieldApiName` (_string_)
    
    The API name of the field in the child object that links to the parent object.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `fields` (_array of string_)
    
    Related list fields queried. If a field is specified and the user doesn’t have access to it or it doesn’t exist, an error occurs.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `filterable` (_boolean_)
    
    Indicates whether users can apply quick filters to the related list.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `filteredByInfo` (_array of ListFilterByInfo_)
    
    Filtering information for the related list. Related lists don’t support saved filters, so the value is always empty.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `filterLogicString` (_string_)
    
    The filter logic string, such as (1 OR 2) and 3. Related lists don’t support saved filters, so the value is always empty.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The related list display label. For example, `Contracts`.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `listReference` (_object_)
    
    RelatedListReference
    
    A reference to the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `RelatedListReference`.
    
*   `objectApiNames` (_array of string_)
    
    The API names for the objects returned in the related list. The objects returned depend on the parent object’s layout.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `optionalFields` (_array of string_)
    
    Additional related list fields queried. If a field is specified and the user doesn’t have access to it, no error occurs.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `orderedByInfo` (_array of ListOrderByInfo_)
    
    Ordering information for the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `restrictColumnsToLayout` (_boolean_)
    
    Indicates whether metadata was retrieved for only the list columns in the page layout (`true`) or all columns (`false`).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `updateable` (_boolean_)
    
    Indicates whether the related list can be updated.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `userPreferences` (_object_)
    
    ListUserPreference
    
    User preferences for the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListUserPreference`.
    
*   `visibility` (_object_)
    
    ListVisibility
    
    The related list’s visibility. Related lists are always `Public`.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListVisibility`.
    
*   `visibilityEditable` (_boolean_)
    
    Indicates whether the visibility of the related list can be edited. The value is always `false`.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RelatedListInfoInput

A related list to update.

*   `orderedByInfo` (_array of ListOrderedByInfoInput_)
    
    A related list’s ordering information. In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v50.0_
    
*   `userPreferences` (_object_)
    
    ListUserPreferenceInput
    
    A related list’s user preferences.
    
    _Available in: v50.0_
    
    Includes all fields of `ListUserPreferenceInput`.
    

### RelatedListUserPreferences

User preferences for a related list.

*   `columnWidths` (_object_)
    
    Column width preferences for the related list. `-1` indicates default width.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `integer`.
    
*   `columnWrap` (_object_)
    
    Indicates whether the column text wraps.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `boolean`.
    
*   `orderedBy` (_array of ListOrderByInfo_)
    
    Ordering information for the related list.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `preferencesId` (_string_)
    
    The related list ID for the user preferences.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### RelatedListUserPreferencesInput

User preferences to update for a related list.

*   `columnWidths` (_object_)
    
    Column width preferences for the related list. `-1` indicates default width.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `integer`.
    
*   `columnWrap` (_object_)
    
    Indicates whether the column text wraps.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
    Additional properties: `boolean`.
    
*   `orderedBy` (_array of ListOrderedByInfoInput_)
    
    Ordering information for the related list. In API version 63.0 and later, you can sort by up to five fields.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### RelatedListRecordsBatchInput

Get record data for a batch of related lists.

*   `relatedListParameters` (_array of RelatedListRecordsSingleBatchInput_)
    
    Parameters for each of the related lists in this batch request.
    
    _Available in: v55.0_
    

### RelatedListRecordCollection

A collection of related list records.

*   `columnLabels` (_object_)
    
    Map of column API name to column label.
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    
*   `count` (_integer_)
    
    The total count of records returned.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `currentPageToken` (_string_)
    
    The token for the current page of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `currentPageUrl` (_string (url)_, nullable)
    
    The URL of the current page of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `fields` (_array of string_)
    
    The list of fields requested when these records were fetched. If a field isn’t available to the user, an error occurs.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `listInfoETag` (_string_, nullable)
    
    An entity tag that you can compare between responses to determine changes to list information.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `listReference` (_object_)
    
    RelatedListReference
    
    The reference to the related list that contains the records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `RelatedListReference`.
    
*   `nextPageToken` (_string_, nullable)
    
    The token for the next page of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `nextPageUrl` (_string (url)_, nullable)
    
    The URL of the next page of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `optionalFields` (_array of string_)
    
    The list of optional fields requested when these records were fetched. If a field isn’t available to the user, no error occurs and the field isn’t included in the response.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `pageSize` (_integer_)
    
    The number of list records viewed at one time. The default value is 50.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `previousPageToken` (_string_, nullable)
    
    The token for the previous page of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `previousPageUrl` (_string (url)_, nullable)
    
    The URL of the previous page of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `records` (_array of Record_)
    
    A collection of records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `sortBy` (_array of string_)
    
    The API name of the field the list view is sorted by. If the name is preceded with `-`, the sort order is descending.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `where` (_string_)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    

### RelatedListRecordsInput

Get record data for up to 1,999 records in a related list.

*   `fields` (_array of string_)
    
    Fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v55.0_
    
*   `includeColumnLabels` (_boolean_)
    
    Indicates whether to include column labels in the results for localization (`true`) or not (`false`). If unspecified, defaults to `false`.
    
    _Available in: v65.0_
    
*   `optionalFields` (_array of string_)
    
    Additional fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v55.0_
    
*   `pageSize` (_integer_)
    
    The number of list records viewed at one time. The default value is 50. Value can be 1–1999.
    
    _Available in: v55.0_
    
*   `pageToken` (_string_)
    
    The token for additional pages of records beyond the first page. To fetch another page, use the value returned by `nextPageToken` from the previous page.
    
    _Available in: v55.0_
    
*   `sortBy` (_array of string_)
    
    The API names of the fields that the related list is sorted by. If the name is preceded by `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields. If a field is invalid or isn’t accessible to the context user, this parameter is ignored, but no error occurs.
    
    _Available in: v55.0_
    
*   `where` (_string_)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v55.0_
    

### CsrfToken

Cross-Site Request Forgery (CSRF) token.

*   `csrfToken` (_string_)
    
    CSRF token string.
    
    _Available in: v67.0_
    
    _Filter group: Big_
    

### Theme

A set of images and banners that make up a theme. Banners display across the top of a page and have a higher aspect ratio than images.

*   `brandColor` (_string_)
    
    The brand color of the theme.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `brandImage` (_object_)
    
    ThemeImage
    
    The brand image of the theme.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeImage`.
    
*   `brandImageDarkMode` (_object_)
    
    ThemeImage
    
    The dark mode version of the brand image of the theme.
    
    _Available in: v67.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeImage`.
    
*   `defaultGroupBanner` (_object_)
    
    ThemeBanner
    
    The default banner for groups. The group banner displays on a group’s home page.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeBanner`.
    
*   `defaultGroupImage` (_object_)
    
    ThemeImage
    
    The default image for groups. The group image displays beside a group name.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeImage`.
    
*   `defaultPageBanner` (_object_)
    
    ThemeBanner
    
    The default banner for pages other than group and user pages.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeBanner`.
    
*   `defaultUserBanner` (_object_)
    
    ThemeBanner
    
    The default user banner of the theme. The user banner displays on a user’s home page.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeBanner`.
    
*   `defaultUserImage` (_object_)
    
    ThemeImage
    
    The default user image of the theme. The user image displays beside a username.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeImage`.
    
*   `density` (_object_)
    
    DensitySettingEnum
    
    The display density in the user interface. One of these values:
    
    *   `ViewOne` —User interface elements have a lower density on the page, which means they have more white space between them. In Lightning Experience, this setting is called Comfy.
    *   `ViewTwo` —User interface elements have a higher density on the page, which means they have the least amount of white space between them. In Lightning Experience, this setting is called Compact.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
    Includes all fields of `DensitySettingEnum`.
    
*   `headerColor` (_string_)
    
    The header color of the theme.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `linkColor` (_string_)
    
    The link color of the theme.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `pageColor` (_string_)
    
    The page color of the theme.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ContentInput

Upload a file or a new file version.

*   `description` (_string_)
    
    A description of the document or image to be uploaded.
    
    _Available in: v56.0_
    
*   `title` (_string_)
    
    The title of the document or image to be uploaded.
    
    _Available in: v56.0_
    

### ContentDocumentComposite

The file and its relationship to a record.

*   `contentDocument` (_object_)
    
    Record
    
    The record associated with the content document.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
    Includes all fields of `Record`.
    
*   `contentDocumentLinks` (_array of Record_)
    
    The relationship between a record and a content document.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `contentVersion` (_object_)
    
    Record
    
    The record associated with the content document. Creating a new content version also creates a content document.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
    Includes all fields of `Record`.
    

### EntityAction

The actions for an object.

*   `actions` (_array of PlatformAction_)
    
    A list of actions associated with the object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `links` (_array of string_)
    
    The subcontext URLs of the current request.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `url` (_string_)
    
    The URL of the current request.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    

### ActionRelatedListSingleBatchInput

Query (using POST) for actions in multiple related lists.

*   `actionTypes` (_array of string_)
    
    The list of action types on the Related List
    
    _Available in: v57.0_
    
*   `apiNames` (_array of string_)
    
    The API names of the actions on the Related List
    
    _Available in: v57.0_
    
*   `formFactor` (_string_)
    
    Required form factor.
    
    _Available in: v57.0_
    
*   `relatedListId` (_string_)
    
    The identifier for this related list.
    
    _Available in: v57.0_
    
*   `retrievalMode` (_string_)
    
    RetrievalMode used to fetch actions.
    
    _Available in: v57.0_
    
*   `sections` (_array of string_)
    
    Section in PlatformAction.
    
    _Available in: v57.0_
    

### NavItem

The metadata for a single navigation item (tab).

*   `availableInClassic` (_boolean_)
    
    If `true`, the tab is available for Salesforce Classic.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `availableInLightning` (_boolean_)
    
    If `true`, the tab is available for Lightning Experience.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `color` (_string_)
    
    Color of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `content` (_string (url)_, nullable)
    
    Launch URL of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `custom` (_boolean_)
    
    If `true`, this navigation tab is a custom tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `developerName` (_string_)
    
    API name of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `iconUrl` (_string (url)_)
    
    URL of the icon of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Medium_
    
*   `id` (_string_, nullable)
    
    ID of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `itemType` (_object_)
    
    NavMenuItemTypeEnum
    
    The navigation tab menu type. One of these values:
    
    *   `CanvasConnectedApp`: The Canvas Collected App menu type. This value matches Describe App Menu value `CanvasConnectedApp`.
    *   `ConnectedApp`: The Connected App menu type. This value matches Describe App Menu value `ConnectedApp`.
    *   `Entity`: The Entity menu type as found from search-driven sections. This value is not sourced from the Describe App Menu.
    *   `FullSite`: The Full Site tab menu type. This value is not sourced from the Describe App Menu.
    *   `Help`: The Help menu type. This value is not sourced from the Describe App Menu.
    *   `ListView`: The ListView menu type. This value is not sourced from the Describe App Menu.
    *   `Logout`: The Logout menu type. This value is not sourced from the Describe App Menu.
    *   `NotificationSettings`: The Notification Settings menu type. This value is not sourced from the Describe App Menu.
    *   `Record`: The Record menu type. This value is not sourced from the Describe App Menu.
    *   `Standard`: The Standard special case menu type as found from search-driven sections. This value matches Describe App Menu values `Standard.*`. The rest of the type information is in `standarddType`.
    *   `TabApexPage`: The Visualforce tab menu type. This value matches Describe App Menu value `Tab.apexPage`.
    *   `TabAura`: The Aura tab menu type. This value matches Describe App Menu value `Tab.aura`.
    *   `TabFlexiPage`: The Flexipage tab menu item. This value matches Describe App Menu value `Tab.flexiPage`.
    *   `TabSObject`: The SObject tab menu type. This value matches Describe App Menu value `Tab.sObject`.
    *   `TabWeb`: The web tab menu type. This type is only available in Lightning Experience. This value is not sourced from the Describe App Menu.
    *   `UserProfile`: The User Profile menu type. This value is not sourced from the Describe App Menu.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
    Includes all fields of `NavMenuItemTypeEnum`.
    
*   `label` (_string_)
    
    Localized label name of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    Corresponding object API name of the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `objectLabel` (_string_, nullable)
    
    The label of the corresponding object.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `objectLabelPlural` (_string_, nullable)
    
    The plural label of the corresponding object.
    
    _Available in: v44.0_
    
    _Filter group: Small_
    
*   `pageReference` (_object_)
    
    PageReference
    
    Corresponding page reference for the navigation tab.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
    Includes all fields of `PageReference`.
    
*   `standardType` (_object_)
    
    StandardMenuItemTypeEnum
    
    The subtype of a Standard menu type for the app.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
    Includes all fields of `StandardMenuItemTypeEnum`.
    

### AppTypeEnum

The type of the app.

_Available in: v47.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Classic`, `Community`, `Connected`, `ExternalClient`, `Lightning`, `MultiFramework`.

### NavItemInput

Represents the list of navigation items in the order that you want them to appear in the app.

*   `id` (_string_, required)
    
    The ID of the navigation item to include.
    
    _Available in: v47.0_
    
*   `label` (_string_)
    
    The updated label for the navigation item in list views and records only.
    
    _Available in: v47.0_
    
*   `pageReference` (_object_)
    
    PageReferenceInput
    
    The page reference of the navigation item to add to the list. You can add one page reference per request.
    
    _Available in: v47.0_
    
    Includes all fields of `PageReferenceInput`.
    

### DuplicateRule

Describes a duplicate rule.

*   `actionOnInsert` (_object_)
    
    DuplicateRuleAction
    
    Whether users can create a duplicate record. Possible values are:
    
    *   `Allow` —duplicate records can be created
    *   `Block` —duplicate records can't be created
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `DuplicateRuleAction`.
    
*   `actionOnUpdate` (_object_)
    
    DuplicateRuleAction
    
    Whether users can create a duplicate record while editing an existing record. Possible values are:
    
    *   `Allow` —users can create a duplicate record while editing an existing record
    *   `Block` —users can't create a duplicate record while editing an existing record
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `DuplicateRuleAction`.
    
*   `active` (_boolean_)
    
    Indicates whether the duplicate rule is active (`true`) or not (`false`).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `duplicateRuleFilters` (_array of DuplicateRuleFilter_)
    
    A list of filters that are used by the duplicate rule.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `matchRules` (_array of MatchRule_)
    
    A list of the match rules that are used by the duplicate rule.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the duplicate rule.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `operationsOnInsert` (_array of DuplicateRuleOperation_)
    
    Actions to take when a user creates a duplicate record. Possible
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `operationsOnUpdate` (_array of DuplicateRuleOperation_)
    
    Actions to take when the edits to a record cause it to become a duplicate record. Possible
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### FavoriteBatchInput

Represents a single favorite when updating favorites in batch.

*   `id` (_string_, required)
    
    The ID of the favorite.
    
    _Available in: v41.0_
    
*   `name` (_string_, required)
    
    The name of the favorite.
    
    _Available in: v41.0_
    

### RecordLayoutSaveOption

The save option for a record layout. Save options define behavior that occurs when objects are created or modified using the given layout. For example, for Cases and Leads, a “UseDefaultAssignmentRule” save option is exposed to control whether assignment rules are applied when Cases or Leads are created or edited.

*   `defaultValue` (_boolean_)
    
    Indicates whether the save option defaults to enabled (`true`) or not (`false`).
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `isDisplayed` (_boolean_)
    
    Indicates whether the save option is displayed in the layout or not.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the save option.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    API name for the save option.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `restHeaderName` (_string_, nullable)
    
    REST API header for the save option.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    
*   `soapHeaderName` (_string_)
    
    SOAP API header for the save option.
    
    _Available in: v51.0_
    
    _Filter group: Small_
    

### RecordLayoutSection

A section in a record layout.

*   `collapsible` (_boolean_)
    
    Indicates whether the section can be collapsed.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `columns` (_integer_)
    
    The number of columns in the section.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `heading` (_string_, nullable)
    
    The heading text for the section.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_, nullable)
    
    The ID of the section.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `layoutRows` (_array of RecordLayoutRow_)
    
    A collection of the rows in the section.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `rows` (_integer_)
    
    The number of rows in the section.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `tabOrder` (_object_)
    
    TabOrder
    
    Indicates the tab order for the items in the section during view and edit.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
    Includes all fields of `TabOrder`.
    
*   `useHeading` (_boolean_)
    
    Indicates whether the heading text is expected to be displayed.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    

### ListColumn

A column in a list.

*   `fieldApiName` (_string_)
    
    The API name for the field.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `inlineEditAttributes` (_object_, nullable)
    
    Map of record type ID to inline edit attributes for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Additional properties: `ListColumnInlineEditAttributes`.
    
*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `lookupId` (_string_, nullable)
    
    The ID of the field if the field is a reference. If the field isn’t a reference, the value can be null.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `searchable` (_boolean_)
    
    Indicates whether the list column is searchable.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `sortable` (_boolean_)
    
    Indicates whether the list column is sortable.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ListFilterByInfo

Information used to filter a list.

*   `fieldApiName` (_string_)
    
    The API name for the field used to filter the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label for the field used to filter the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `operandLabels` (_array of string_)
    
    The values (or label if one exists) used to filter the list.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `operator` (_object_)
    
    ListFilterOperator
    
    The filter operator.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListFilterOperator`.
    

### ListReference

The list view referenced by the collection or metadata.

*   `id` (_string_, nullable)
    
    The list view ID.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `listViewApiName` (_string_, nullable)
    
    The list view's API name, for example, `AllAccounts`
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    A supported object, such as Account.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The list view type.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ListInlineEditDetails

List inline edit details.

*   `message` (_string_, nullable)
    
    Message describing why inline edit is off.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `state` (_object_)
    
    ListInlineEditDetailsState
    
    State of inline edit for the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListInlineEditDetailsState`.
    

### ListInfoShareCategory

List info share category.

*   `shares` (_array of ListInfoShare_)
    
    Shares in the category.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `shareType` (_object_)
    
    ListInfoShareType
    
    Share type for the category.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListInfoShareType`.
    

### ListOrderByInfo

Ordering information for a list.

*   `fieldApiName` (_string_)
    
    The API name for the field.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `isAscending` (_boolean_)
    
    Indicates whether the list column is ascending or descending.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `label` (_string_, nullable)
    
    The localized label of the field.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ListScope

List scope.

*   `apiName` (_string_)
    
    API name for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `entity` (_object_)
    
    ListScopeEntity
    
    Entity for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListScopeEntity`.
    
*   `label` (_string_)
    
    Label for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `relatedEntity` (_object_)
    
    ListScopeRelatedEntity
    
    Related entity for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListScopeRelatedEntity`.
    

### ListUserPreference

User preferences for the list view.

*   `columnWidths` (_object_)
    
    Column width preferences for the list view. Maps a column name to a width.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `integer`.
    
*   `columnWrap` (_object_)
    
    Column wrapping preferences for the list view. Maps a column name to a boolean that indicates whether the column text wraps.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
    Additional properties: `boolean`.
    

### ListVisibility

Visibility of the list.

_Available in: v42.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Private`, `Public`, `Shared`.

### ListInfoSummary

List info summary.

*   `apiName` (_string_)
    
    API name of the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    ID of the list.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    List's label.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `url` (_string (url)_)
    
    List’s UI URL.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListFilterByInfoInput

List filter by info to update or create.

*   `fieldApiName` (_string_)
    
    API name for the field used to filter the list.
    
    _Available in: v61.0_
    
*   `operandLabels` (_array of string_)
    
    Values (or label if one exists) used to filter the list.
    
    _Available in: v61.0_
    
*   `operator` (_object_)
    
    ListFilterOperator
    
    Filter operator.
    
    _Available in: v61.0_
    
    Includes all fields of `ListFilterOperator`.
    

### ListScopeInput

List scope to update or create.

*   `apiName` (_string_)
    
    API name of the list’s scope.
    
    _Available in: v61.0_
    
*   `entityId` (_string_)
    
    ID of the scope’s entity.
    
    _Available in: v61.0_
    
*   `relatedEntityId` (_string_)
    
    ID of the related entity for the scope.
    
    _Available in: v61.0_
    

### ListObjectScope

List object scope.

*   `apiName` (_string_)
    
    API name for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `availableEntities` (_array of ListObjectScopeAvailableEntity_)
    
    Available entities, such as groups or queues, for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the scope.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListObjectColumn

List object column.

*   `alias` (_string_)
    
    Alias for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `dataType` (_object_)
    
    RecordFieldDataType
    
    Data type for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordFieldDataType`.
    
*   `defaultFilterOperator` (_object_)
    
    ListFilterOperator
    
    Default filter operator for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListFilterOperator`.
    
*   `displayable` (_boolean_)
    
    Indicates whether the column is displayable (`true`) or not (`false`).
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `fieldApiName` (_string_)
    
    Field API name for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `filterable` (_boolean_)
    
    Indicates whether the column is filterable (`true`) or not (`false`).
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `picklistValues` (_array of ListObjectPicklistValue_)
    
    List of allowed picklist values for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `quickFilterable` (_boolean_)
    
    Indicates whether the column can have quick filters (`true`) or not (`false`).
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `quickFilterOperator` (_string_, nullable)
    
    Operator to use for quick filters on the column.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `quickFilterOverrides` (_object_)
    
    ListObjectQuickFilterOverrides
    
    Optional overrides to use for quick filters on the column.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Includes all fields of `ListObjectQuickFilterOverrides`.
    
*   `sortable` (_boolean_)
    
    Indicates whether the column is sortable (`true`) or not (`false`).
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `supportedFilterOperators` (_array of ListFilterOperator_)
    
    Supported filter operators for the column.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListOrderedByInfoInput

Information describing how to order a related list. This request body supports sorting related lists only by one field. Use this request body to update a related list.

*   `fieldApiName` (_string_)
    
    The API name for the field.
    
    _Available in: v50.0_
    
*   `isAscending` (_boolean_)
    
    Indicates whether the list column is ascending or descending.
    
    _Available in: v50.0_
    

### ListViewSummary

A summary of list views for an object.

*   `apiName` (_string_)
    
    The list view's object API name.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    ID of the list view.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The list view's label.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
*   `listUiUrl` (_string (url)_)
    
    The list view’s UI URL.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    

### LookupMetadata

Search lookups metadata.

*   `fieldApiName` (_string_)
    
    API name of the lookup field.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    API name of the lookup field source object.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `secondaryField` (_string_)
    
    API name of the field used as a secondary display field.
    
    _Available in: v55.0_
    
    _Filter group: Small_
    
*   `targetInfo` (_object_)
    
    Map of lookup metadata target information.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `LookupMetadataTargetInfo`.
    

### ObjectInfoDirectoryEntry

An entry in the Object Info Directory, which is a directory of objects that User Interface API supports and that the context user can access.

*   `apiName` (_string_)
    
    The API name of the object.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `keyPrefix` (_string_, nullable)
    
    The key prefix of the object.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the object.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `labelPlural` (_string_)
    
    The plural label of the object.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `nameFields` (_array of string_)
    
    A list of the API names of the name fields of the object. Most objects have one name field. For example, the Order object has one name field, `OrderNumber`. However, objects that use a first and last name have multiple name fields. For example, the Contact object has these name fields: `FirstName`, `LastName`, and `Name`.
    
    _Available in: v47.0_
    
    _Filter group: Small_
    
*   `objectInfoUrl` (_string (url)_)
    
    The URL to get a full object info response for this object (`/ui-api/object-info/{objectApiName}`).
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ChildRelationship

The child relationship on a parent object. Relationships are connections between records. Use relationships to display data about related object records on a record's detail page.

*   `childObjectApiName` (_string_)
    
    The API name of the child object.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `fieldName` (_string_)
    
    The field on the child object that contains the reference to the parent object.
    
    Instead of defining relationships through primary keys and foreign keys, the Salesforce database uses reference fields. A reference field stores the ID of the related parent record.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `junctionIdListNames` (_array of string_)
    
    The names of the `JunctionIdList` fields associated with an object. Each ID is a polymorphic key, which is an ID that can refer to more than one type of object.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `junctionReferenceTo` (_array of string_)
    
    A collection of object names that the polymorphic keys in the `junctionIdListNames` property can reference.
    
    You can query these object names.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `relationshipName` (_string_)
    
    The name of the relationship.
    
    A name for the child relationship that is unique to the parent. The name is the plural form of the child object name. For example, Account has child relationships to Assets, Cases, and Contacts, among other objects. Account has a `relationshipName` for each object: `Assets`, `Cases`, and `Contacts`.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    

### Field

A field's metadata.

**Note**: Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing the often-used term master-detail can break customer implementations, we maintained this reference.

*   `apiName` (_string_)
    
    The API name for this field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `calculated` (_boolean_)
    
    Indicates whether the field is a custom formula field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `compound` (_boolean_)
    
    Indicates whether the field is a top-level compound field.
    
    If the `dataType` is `Location`, this value is usually `false`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `compoundComponentName` (_string_, nullable)
    
    If this field is a component field of a compound field, the value is the normalized component name, otherwise the value is `null`. For example, if the field represents `"BillingStreet"` of an Address compound field, this property contains `"Street"`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `compoundFieldName` (_string_, nullable)
    
    If this field is a component field of a compound field, this property contains the top-level compound field. Otherwise, the value of this property is `null`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `controllerName` (_string_, nullable)
    
    If this field is a dependent picklist, this property is the name of the field that controls the values of the picklist.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `controllingFields` (_array of string_)
    
    If this field is a dependent picklist, this property is a collection of fields that control the values in the picklist. When there’s a hierarchy of controlling fields, the collection starts with the immediate parent and moves up the tree.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `createable` (_boolean_)
    
    Indicates whether the field can be created.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `custom` (_boolean_)
    
    Indicates whether the field is custom.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `dataType` (_object_)
    
    RecordFieldDataType
    
    Field type. One of these values:
    
    *   `Address`
    *   `Anytype`
    *   `Base64`
    *   `Boolean`
    *   `ComboBox`
    *   `ComplexValue` —Complex Value Type (CVT).
    *   `Currency`
    *   `Date`
    *   `DateTime`
    *   `Double`
    *   `Email`
    *   `EncryptedString`
    *   `Int`
    *   `JunctionIdList`
    *   `Location`
    *   `Long`
    *   `MultiPicklist` —To populate the multi-select picklist, [Get Values for a Picklist Field](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValues) or [Get Values for All Picklist Fields of a Record Type](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType).
    *   `Percent`
    *   `Phone`
    *   `Picklist` —To populate the picklist, [Get Values for a Picklist Field](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValues) or [Get Values for All Picklist Fields of a Record Type](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType).
    *   `Reference`
    *   `String`
    *   `TextArea`
    *   `Time`
    *   `Url`
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordFieldDataType`.
    
*   `defaultedOnCreate` (_boolean_)
    
    Indicates whether the field is automatically assigned a default value when a record is created.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `defaultValue` (_string_)
    
    Default value for the field.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `digits` (_integer_)
    
    For integer fields, the maximum number of digits that an integer can have.
    
    _Available in: v65.0_
    
    _Filter group: Small_
    
*   `externalId` (_string_)
    
    External ID of the field.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `extraTypeInfo` (_object_)
    
    ExtraTypeInfo
    
    More data type information. One of these values:
    
    *   `ExternalLookup` —External lookup
    *   `ImageUrl` —Image url
    *   `IndirectLookup` —Indirect lookup
    *   `PersonName` —Person name
    *   `PlainTextArea` —Plain text area
    *   `RichTextArea` —Rich text area
    *   `SwitchablePersonName` —Switchable person name
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `ExtraTypeInfo`.
    
*   `filterable` (_boolean_)
    
    Indicates whether the field is filterable. If `true`, then this field can be specified in the `WHERE` clause of a SOQL statement.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `filteredLookupInfo` (_object_)
    
    FilteredLookupInfo
    
    If the field is a reference field type with a lookup filter, this value contains the lookup information.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `FilteredLookupInfo`.
    
*   `highScaleNumber` (_boolean_)
    
    Indicates whether the field stores numbers to 8 decimal places regardless of what's specified in the field details.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `htmlFormatted` (_boolean_)
    
    Indicates whether the field is formatted for HTML and should be encoded for display in HTML. Also indicates whether a field is a custom formula field that has an IMAGE text function.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `inlineHelpText` (_string_, nullable)
    
    The text that appears in the field-level help hover text.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `label` (_string_)
    
    Text label that appears next to the field in the Salesforce user interface. This label may be localized.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `length` (_integer_)
    
    For string fields, the maximum number of Unicode characters.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `maskType` (_string_)
    
    Mask type of the field.
    
    _Available in: v60.0_
    
    _Filter group: Small_
    
*   `nameField` (_boolean_)
    
    Indicates whether the field is a name field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `polymorphicForeignKey` (_boolean_)
    
    Indicates whether the field is a foreign key over a domain of multiple objects.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `precision` (_integer_)
    
    For double fields, indicates the maximum number of digits that can be stored, on both sides of the decimal point.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `reference` (_boolean_)
    
    Indicates whether the field is a foreign key to another record.
    
    A reference field contains an ID value that points to a unique record (usually the parent record) on another object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `referenceTargetField` (_string_, nullable)
    
    For indirect lookup relationships on external objects, this property is the target custom field of the referenced object.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `referenceToInfos` (_array of ReferenceToInfo_)
    
    For fields that refer to other objects, this list includes information about the object types and name fields of the referenced objects.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `relationshipName` (_string_, nullable)
    
    The name of the relationship, if this relationship is a master-detail relationship field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `required` (_boolean_)
    
    Indicates whether the field is required when creating or editing a record.
    
    To determine which fields are required in a layout, use the `RecordLayoutItem.required` property.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `scale` (_integer_)
    
    For double fields, indicates the number of digits to the right of the decimal point.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `searchPrefilterable` (_boolean_)
    
    Indicates whether a foreign key (relationship field) can be included in a SOSL `WHERE` clause.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `sortable` (_boolean_)
    
    Indicates whether the field is sortable. If `true`, then this field can be specified in a SOQL `ORDER BY` clause.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `unique` (_boolean_)
    
    Indicates whether a field’s value must be unique.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `updateable` (_boolean_)
    
    Indicates whether the field can be edited.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### RecordTypeInfo

Information about a record type.

**Note**: Where possible, we changed noninclusive terms to align with our company value of Equality. Because changing terms in our code can break current implementations, we maintained this metadata type’s name.

*   `available` (_boolean_)
    
    Indicates whether this record type is available to the context user when creating a record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `defaultRecordTypeMapping` (_boolean_)
    
    Indicates whether this record type mapping is the default for the associated object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `master` (_boolean_)
    
    Indicates whether this record type is the master record type. The master record type is the default record type that’s used when a record has no custom record type associated with it.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The UI label of the record type. The label can be translated into any language that Salesforce supports.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `recordTypeId` (_string (Id)_)
    
    The ID of the record type.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### ThemeInfo

Color and icon information for a theme.

*   `color` (_string_)
    
    Color
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `iconUrl` (_string (url)_, nullable)
    
    Icon URL
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### PicklistValue

A single picklist value.

*   `attributes` (_object | LeadStatusPicklistValueAttributes | OpportunityStagePicklistValueAttributes | object_)
    
    The attributes of an object's picklist value or `null`.
    
    _Available in: v41.0_
    
    The Work Step Picklist Value Attributes type is available in API version 58.0 and later
    
    _Filter group: Small_
    
    One of: `object`, `LeadStatusPicklistValueAttributes`, `OpportunityStagePicklistValueAttributes`, `object`.
    
    *   _object_
        
        CaseStatusPicklistValueAttributes
        
        _Filter group: Small_
        
        Includes all fields of `CaseStatusPicklistValueAttributes`.
        
    *   _object_
        
        WorkStepPicklistValueAttribute
        
        _Filter group: Small_
        
        Includes all fields of `WorkStepPicklistValueAttribute`.
        
*   `label` (_string_)
    
    The displayable value of the picklist to use in a UI.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `validFor` (_array of integer_)
    
    If the picklist is a dependent picklist, the property contains a list of the controlling value indexes for which this value is valid. If the picklist is an independent picklist, the list is empty.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The value of the picklist to use in the API.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### Match

A group of records that match the duplicate rules.

*   `duplicateResultInfos` (_object_)
    
    A map of the duplicate rules and the information about the duplicate match.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Additional properties: `DuplicateResultInfo`.
    
*   `objectApiName` (_string_)
    
    The object's API name.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `recordIds` (_array of string_)
    
    A list of IDs of the matching records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RecordTemplateClone

A record template containing the default information and data needed to clone a record. Use these values in a request to `POST /ui-api/records`.

*   `apiName` (_string_)
    
    The record's object API name.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `cloneSourceId` (_string_)
    
    The ID of the cloned record. This top-level property returns the same result as `CloneSourceId` in the `fields` property.
    
    _Available in: v52.0_
    
    _Filter group: Small_
    
*   `fields` (_object_)
    
    A map of field data for the record.
    
    The response includes only requested fields and `CloneSourceId`. If you don’t pass any fields, the response includes only `CloneSourceId`.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
    Additional properties: `FieldValue`.
    
*   `recordTypeId` (_string (Id)_, nullable)
    
    The RecordType ID of the record.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    

### RecordTemplateCreate

A record template containing the default information and data needed to create a record. Use these values in a request to `POST /ui-api/records`.

*   `apiName` (_string_)
    
    The record’s object API name.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `fields` (_object_)
    
    A map of field data for the record.
    
    If you don’t pass any fields, the response doesn’t include any fields.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
    Additional properties: `FieldValue`.
    
*   `recordTypeId` (_string (Id)_, nullable)
    
    The RecordType ID of the record.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    

### RecordLayoutUserState

The user state information for a record layout.

*   `id` (_string (Id)_)
    
    The ID of a layout.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sectionUserStates` (_object_)
    
    A map of layout section user states, keyed to section IDs.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Additional properties: `RecordLayoutSectionUserState`.
    

### FieldValue

The raw and displayable field values for a field in a record.

*   `displayValue` (_string_)
    
    The displayable value for a field.
    
    This field is non-null in these cases.
    
    *   The `value` property can be localized to the context user’s language.
    *   The `value` property is a date or currency that can be formatted for display. If the `dataType` of a field is `Date` or `DateTime`, it uses the short format in this [table](https://help.salesforce.com/articleView?id=admin_supported_date_time_format.htm&type=5). If the `dataType` of a field is `Currency`, it uses the format in this [table](https://help.salesforce.com/articleView?id=admin_supported_currencies.htm&type=5).
    *   The `value` property is a related record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `value` (_string | boolean | Record | integer_)
    
    The value of a field in its raw data form.
    
    If the field is a related record, the raw value contains a nested Record response body.
    
    If this value is `null`, the `displayValue` is also `null`.
    
    Date and time information is in ISO 8601 format.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    One of: `string`, `boolean`, `Record`, `integer`.
    

### BatchOperationInput

Represents the operation type and record data to create, update, and delete in a batch.

*   `records` (_array of RecordInput_, required)
    
    A description of a record or multiple records to create, update, and delete.
    
    _Available in: v59.0_
    
*   `type` (_object_, required)
    
    OperationType
    
    The type of record operation. Valid values include:
    
    *   `CREATE` — Create a record or multiple records.
    *   `UPDATE` — Update a record or multiple records.
    *   `DELETE` — Delete a record or multiple records.
    
    _Available in: v59.0_
    
    Includes all fields of `OperationType`.
    

### BatchResult

The results of one subrequest in a batch request.

*   `result` (_ErrorMessage | ListRecordCollection | RelatedListInfo | object | array of ErrorMessage | Record | RelatedListInfo | RelatedListRecordCount_)
    
    A response body for a record or related list.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    One of: `ErrorMessage`, `ListRecordCollection`, `RelatedListInfo`, `object`, `array of ErrorMessage`, `Record`, `RelatedListInfo`, `RelatedListRecordCount`.
    
    *   _object_
        
        RelatedListRecordCount
        
        _Filter group: Small_
        
        Includes all fields of `RelatedListRecordCount`.
        
    *   _array of ErrorMessage_
        
        Error Message
        
        Collection of error messages when the subrequest fails.
        
        Array of `ErrorMessage`.
        
*   `statusCode` (_integer_)
    
    An HTTP status code indicating the status of this individual request in the batch.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### RelatedListReference

The related list referenced by the collection or metadata.

*   `id` (_string_, nullable)
    
    ID of the related list reference.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `inContextOfRecordId` (_string_, nullable)
    
    ID of the parent record for the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `listViewApiName` (_string_, nullable)
    
    API name of the related list, for example, `Contacts`.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_, nullable)
    
    API name of the supported related list object, such as Contact.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `parentObjectApiName` (_string_)
    
    API name for the parent object of the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `recordTypeId` (_string_, nullable)
    
    Record type ID for the parent of the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `relatedListId` (_string_)
    
    ID of the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    Type of related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RelatedListSummaryInfo

A summary of a related list for an object.

*   `entityLabel` (_string_)
    
    The label for the related list object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `entityLabelPlural` (_string_)
    
    The plural label for the related list object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `fieldApiName` (_string_)
    
    The API name of the field in the child object that links to the parent object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `keyPrefix` (_string_, nullable)
    
    The key prefix for IDs of the object that populates the list. This can be null for some related lists.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The related list label.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    The API name for the object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `parentFieldApiName` (_string_)
    
    The name of the field that relates the object to the parent object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `relatedListId` (_string_)
    
    The ID of the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `relatedListInfoUrl` (_string (url)_, nullable)
    
    The URL to fetch the metadata for the related list.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `themeInfo` (_object_)
    
    ThemeInfo
    
    The theme info for the related list object.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `ThemeInfo`.
    

### RelatedListColumn

A column in a related list.

*   `dataType` (_string_, nullable)
    
    Field type. One of these values:
    
    *   `address`
    *   `base64`
    *   `boolean`
    *   `combobox`
    *   `complexvalue` —Complex Value type (cvt)
    *   `currency`
    *   `date`
    *   `datetime`
    *   `double`
    *   `email`
    *   `encryptedstring`
    *   `int`
    *   `location`
    *   `multipicklist`
    *   `percent`
    *   `phone`
    *   `picklist`
    *   `reference`
    *   `string`
    *   `textarea`
    *   `time`
    *   `url`
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `fieldApiName` (_string_)
    
    The API name for the field.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `filterable` (_boolean_)
    
    Indicates whether this column is filterable (`true`) or not (`false`).
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `lookupId` (_string_, nullable)
    
    The ID of the field if the field is a reference. If the field isn’t a reference, the value can be null.
    
    _Available in: v49.0_
    
    _Filter group: Small_
    
*   `picklistValues` (_array of object_, nullable)
    
    The picklist values for this field. `Null` if the field isn’t a picklist field.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    
*   `quickFilterOperator` (_string_, nullable)
    
    The operator used for quick filters on this column.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `sortable` (_boolean_)
    
    Indicates whether the list column is sortable.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ListUserPreferenceInput

A related list user preferences to update.

*   `columnWidths` (_object_)
    
    Column width preferences. `-1` indicates default width.
    
    _Available in: v50.0_
    
    Additional properties: `integer`.
    
*   `columnWrap` (_object_)
    
    Indicates whether the column text wraps.
    
    _Available in: v50.0_
    
    Additional properties: `boolean`.
    

### RelatedListRecordsSingleBatchInput

Parameters for one related list in a batch request.

*   `fields` (_array of string_)
    
    Fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, an error occurs.
    
    _Available in: v55.0_
    
*   `optionalFields` (_array of string_)
    
    Additional fields queried for the records returned. These fields are included in the response body and don’t create visible columns. If the field isn’t available to the user, no error occurs and the field isn’t included in the records.
    
    _Available in: v55.0_
    
*   `pageSize` (_integer_)
    
    The number of records from all lists in the request viewed at one time. The default value is 50. Value can be 1–1999.
    
    _Available in: v55.0_
    
*   `relatedListId` (_string_, required)
    
    The ID of the related list that you want to get records for.
    
    _Available in: v55.0_
    
*   `sortBy` (_array of string_)
    
    The API names of the fields that the related list is sorted by. If the name is preceded with `-`, the sort order is descending. For example, `Name` sorts by name in ascending order. `-CreatedDate` sorts by created date in descending order.
    
    In API version 63.0 and later, you can sort by up to five fields. If a field is invalid or isn’t accessible to the context user, this parameter is ignored, but no error occurs.
    
    _Available in: v55.0_
    
*   `where` (_string_)
    
    The filter applied to returned records, in GraphQL syntax. For example, `{ and: [ { StageName: { eq: \"Prospecting\" } }, { Account: { Name: { eq: \"Dickenson plc\" } } } ] }` filters an Opportunity related list to show only opportunities in the Prospecting stage that are linked to the “Dickenson plc” account.
    
    _Available in: v55.0_
    

### ThemeImage

A theme image at three sizes: small, medium, and large. Specific sizes may change slightly, so code accordingly.

*   `largeUrl` (_string_)
    
    The URL of the large image.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `mediumUrl` (_string_)
    
    The URL of the medium image.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    
*   `smallUrl` (_string_)
    
    The URL of the small image.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### ThemeBanner

A theme banner image. Theme banners have a higher aspect ratio than theme images. The banner size may change slightly, so code accordingly.

*   `fullSizeUrl` (_string_)
    
    The URL of the banner image.
    
    _Available in: v42.0_
    
    _Filter group: Small_
    

### DensitySettingEnum

The display density in the user interface. One of these values:

*   `ViewOne` —User interface elements have a lower density on the page, which means they have more white space between them. In Lightning Experience, this setting is called Comfy.
*   `ViewTwo` —User interface elements have a higher density on the page, which means they have the least amount of white space between them. In Lightning Experience, this setting is called Compact.

_Available in: v44.0_

_Filter group: Small_

Type: `string`.

Allowed values: `ViewOne`, `ViewTwo`.

### PlatformAction

The metadata, layout information, and data for a platform action.

*   `actionListContext` (_string_)
    
    The context of the action. One of these values:
    
    *   `Chatter`
    *   `Dockable`
    *   `FlexiPage`
    *   `Global`
    *   `ListView`
    *   `ListViewRecord`
    *   `Lookup`
    *   `MruList`
    *   `ObjectHomeChart`
    *   `Photo`
    *   `Record`
    *   `RecordEdit`
    *   `RelatedList`
    *   `RelatedListRecord`
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `actionTarget` (_string_, nullable)
    
    The URL to invoke or describe the action when the action is invoked. Applies only to quick actions.
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `actionTargetType` (_string_, nullable)
    
    The type of the target when this action is invoked. One of these values:
    
    *   `Describe` —applies to actions with a user interface, such as quick actions
    *   `Invoke` —applies to actions with no user interface, such as action links or invocable actions
    *   `Visualforce` —applies to standard buttons overridden by a Visualforce page
    
    _Available in: v41.0_
    
    _Filter group: Big_
    
*   `apiName` (_string_)
    
    The API name of the action.
    
    In API version 46.0 and later, for global actions the prefix `Global.` is prepended to the API name.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `externalId` (_string_)
    
    External information associated with the action.
    
    The format for a quick action is:
    
    ```
    OrgId:SourceObject::Context:deviceFormat::QuickActionDefinitionId
    ```
    
    For example:
    
    ```
    00Dxx0000001gGh:x01xx0000000007AAA::Record:Phone:09Dxx00000000B6
    ```
    
    The format for a standard action is:
    
    ```
    OrgId:SourceObject::Context:deviceFormat::StandardButton:ApiName
    ```
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `iconUrl` (_string_, nullable)
    
    The URL of the action’s icon image.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string (Id)_)
    
    The ID of this platform action record, which is the 18-character PlatformAction SObject ID, with a prefix of `0JV`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `isMassAction` (_string_)
    
    Indicates whether the action can be performed on multiple records.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The label to display for this action.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `lwcComponent` (_string_, nullable)
    
    The Lightning web component associated with this action.
    
    _Available in: v56.0_
    
    _Filter group: Small_
    
*   `modalSize` (_string_, nullable)
    
    The modal size for Flow quick actions. Values are `Small`, `Medium`, or `Large`.
    
    _Available in: v69.0_
    
    _Filter group: Small_
    
*   `primaryColor` (_string_, nullable)
    
    The primary color of the icon for this action, in Hex color code. For example, `7F8DE1`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `relatedListRecordId` (_string_, nullable)
    
    When the `actionListContext` property is `RelatedListRecord`, this field represents the ID of the record in an object's related list.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `relatedSourceObject` (_string_, nullable)
    
    When the `actionListContext` property is `RelatedList` or `RelatedListRecord`, this field represents the API name of the related list to which the action belongs.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `section` (_string_, nullable)
    
    The section of the user interface the action resides in. One of these values:
    
    *   `ActivityComposer`
    *   `CollaborateComposer`
    *   `Page`
    *   `SingleActionLinks`
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `sourceObject` (_string_)
    
    The object that this action is associated with. Either an API name or record ID, depending on the resource.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `subtype` (_string_, nullable)
    
    The subtype of the action. For quick actions, one of these values:
    
    *   `Canvas`
    *   `CaseComment`
    *   `ChangeDueDate`
    *   `ChangePriority`
    *   `ChangeStatus`
    *   `Create`
    *   `Email`
    *   `LightningComponent`
    *   `LogACall`
    *   `MobileCreateFull`
    *   `MobileSmartActions`
    *   `Post`
    *   `SendEmail`
    *   `SocialPost`
    *   `Update`
    *   `VisualforcePage`
    
    For custom buttons, one of these values:
    
    *   flow
    *   javascript
    *   page
    *   sControl
    *   url
    
    For action links, one of these values:
    
    *   Api
    *   ApiAsync
    *   Download
    *   Ui
    
    Standard buttons and productivity actions have no subtype.
    
    _Available in: v41.0_
    
    _Filter group: Medium_
    
*   `targetObject` (_string_, nullable)
    
    The target object that is created when the action is invoked.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `targetUrl` (_string_, nullable)
    
    The target URL for custom button actions.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    The type of the action. One of these values:
    
    *   `CustomButton` —A button that opens a URL or Visualforce page or executes JavaScript.
    *   `ProductivityAction` —A pre-defined Salesforce action, attached to a limited set of objects.
    *   `QuickAction` —A global or object-specific action.
    *   `StandardButton` —A pre-defined Salesforce button, such as **New**, **Edit**, and **Delete**.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### NavMenuItemTypeEnum

The navigation tab menu type. One of these values:

*   `CanvasConnectedApp`: The Canvas Collected App menu type. This value matches Describe App Menu value `CanvasConnectedApp`.
*   `ConnectedApp`: The Connected App menu type. This value matches Describe App Menu value `ConnectedApp`.
*   `Entity`: The Entity menu type as found from search-driven sections. This value is not sourced from the Describe App Menu.
*   `FullSite`: The Full Site tab menu type. This value is not sourced from the Describe App Menu.
*   `Help`: The Help menu type. This value is not sourced from the Describe App Menu.
*   `ListView`: The ListView menu type. This value is not sourced from the Describe App Menu.
*   `Logout`: The Logout menu type. This value is not sourced from the Describe App Menu.
*   `NotificationSettings`: The Notification Settings menu type. This value is not sourced from the Describe App Menu.
*   `Record`: The Record menu type. This value is not sourced from the Describe App Menu.
*   `Standard`: The Standard special case menu type as found from search-driven sections. This value matches Describe App Menu values `Standard.*`. The rest of the type information is in `standarddType`.
*   `TabApexPage`: The Visualforce tab menu type. This value matches Describe App Menu value `Tab.apexPage`.
*   `TabAura`: The Aura tab menu type. This value matches Describe App Menu value `Tab.aura`.
*   `TabFlexiPage`: The Flexipage tab menu item. This value matches Describe App Menu value `Tab.flexiPage`.
*   `TabSObject`: The SObject tab menu type. This value matches Describe App Menu value `Tab.sObject`.
*   `TabWeb`: The web tab menu type. This type is only available in Lightning Experience. This value is not sourced from the Describe App Menu.
*   `UserProfile`: The User Profile menu type. This value is not sourced from the Describe App Menu.

_Available in: v43.0_

_Filter group: Small_

Type: `string`.

Allowed values: `CanvasConnectedApp`, `ConnectedApp`, `Entity`, `FullSite`, `Help`, `ListView`, `Logout`, `NotificationSettings`, `Record`, `Standard`, `TabApexPage`, `TabAura`, `TabFlexiPage`, `TabSObject`, `TabWeb`, `UserProfile`.

### PageReference

A page reference.

*   `attributes` (_object_)
    
    Values for each attribute specified by the page definition.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `state` (_object_)
    
    Optional parameters that are not integral to the resolution of the reference.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    
    Additional properties: `object`.
    
*   `type` (_string_)
    
    Name of the corresponding page definition.
    
    _Available in: v43.0_
    
    _Filter group: Small_
    

### StandardMenuItemTypeEnum

The subtype of a Standard menu type for the app. One of these values:

*   `Dashboards`
*   `Events`
*   `Feeds`
*   `Groups`
*   `Home`
*   `MyDay`
*   `PendingInterviews`
*   `People`
*   `ProcessInstanceWorkitem`
*   `Reports`
*   `Tasks`
*   `Topics`
*   `News`
*   `DistributedMarketing`
*   `Forecasting3`
*   `ForecastingLightning`
*   `Development`: Lightning Development Experience
*   `AppLauncher`: Lightning Experience App Launcher
*   `DataAssessmentLightning`
*   `DiscoveryForAccounts`
*   `WaveHome`
*   `WaveHomeLightning`
*   `WaveHomeLightningEacFree`
*   `B2bHome`
*   `B2bPardotCampaigns`
*   `B2bEmail`
*   `B2bMarketablePeople`
*   `B2bAutomation`
*   `B2bSocialSearch`
*   `B2bContent`
*   `B2bPardotSettings`
*   `OmniSupervisorLightning`
*   `ReactNative`
*   `LightningBoltHome`
*   `LightningInstrumentation`

_Available in: v43.0_

_Filter group: Small_

Type: `string`.

Allowed values: `AccountComplianceTab`, `AccountIntelligenceAnalytics`, `AceHome`, `AceMomentsPage`, `ActionHub`, `ActionableEventProcedure`, `ActionableListBuilder`, `ActivityExplorer`, `AdaptiveWebSetup`, `AgentAuthoring`, `AgentHome`, `AgentforceAnalytics`, `AgentforceSDR`, `AgentforceStudio`, `Agents`, `AiObservabilityTab`, `AieHome`, `AieMomentsPage`, `AnalyticsDataManager`, `AnalyzeAndPredict`, `AppAnalytics`, `AppLauncher`, `AppOmni`, `ApplicationFormQueue`, `ApprovalsHome`, `ArchiveAdvancedSettings`, `ArchiveFlsReporter`, `ArchiveGlobalSearch`, `ArchiveHomeForClassic`, `ArchiveLegalHoldReport`, `ArchivePoliciesListView`, `AuditLog`, `B2bAutomation`, `B2bContent`, `B2bEmail`, `B2bEngagementStudio`, `B2bHome`, `B2bMarketablePeople`, `B2bPardotCampaigns`, `B2bPardotEmail`, `B2bPardotReports`, `B2bPardotSettings`, `B2bSocialSearch`, `BarActivities`, `BarBackup`, `BarHome`, `BarSettings`, `BeiBuilder`, `BillingCentralDashboard`, `BillingForecastDashboard`, `BillingHub`, `BluebirdsProspecting`, `BrandKits`, `BulkAppointmentsScheduling`, `BusinessObjectivesRecommendations`, `C360ProfileSearch`, `CampaignOptimizationPlan`, `CampaignPerformance`, `CapabilityDetail`, `CcPilotTab`, `CcShellCausalAnalysisTab`, `CcShellClinicalOpsCxoTab`, `CcShellClinicalOpsOperationsTab`, `CcShellCommandCenterForServiceV2Tab`, `CcShellCsiTab`, `CcShellMesTab`, `CcShellOverviewTab`, `CcShellSampleAppTab`, `CdpActionableListBuilder`, `CdpDataManager`, `ClaimAdjuster`, `ClubSetup`, `CmdbHome`, `CmsAuthorHome`, `CmsChannel`, `CmsCommonAssets`, `CmsContent`, `CmsContentTaxonomy`, `CmsExperiences`, `CmsWorkspaces`, `CommerceAppOverview`, `CommerceCustomerWorkspace`, `CommerceLandingPage`, `CommercePricingWorkspace`, `CommerceProductWorkspace`, `CommercePromotionsWorkspace`, `CommerceSetup`, `CommerceStores`, `ComplaintInsights`, `ComplianceFramework`, `ConnectAndUnify`, `Connection`, `Consent`, `Constraint`, `ConsumptionAnalytics`, `ConsumptionCards`, `ConsumptionInsights`, `ConsumptionTags`, `ContentStudio`, `CpmPlan`, `CpmPlanRecord`, `CreateReferral`, `Dashboards`, `DataAssessmentLightning`, `DataCleanRoom`, `DataDetect`, `DataDetectJobSession`, `DataGapView`, `DataGovernance`, `DataGovernanceExample`, `DataMaskPolicy`, `DataMgmtPolicy`, `DataModel`, `DataView`, `DecisionTable`, `DeiInsights`, `DesktopWorkerSchedule`, `DevopsAnalytics`, `Df2Forms`, `Df2NewForm`, `Df2Responses`, `DigitalWalletHome`, `DisclosureHub`, `DiscoDistributedReportingSales`, `DiscoveryForAccounts`, `DiscoveryProcedure`, `DistributedMarketing`, `DocumentProcessing`, `DocumentTemplateDesigner`, `EduPolicyRule`, `EinsteinStudio`, `EsgReporting`, `EventDefinitions`, `EventExplorer`, `EventMonitoring`, `Events`, `ExecutiveBriefSubscription`, `ExistingPatients`, `ExploreAndOptimize`, `ExpressionSetTemplate`, `Feed`, `FieldAuditTrail`, `FieldServiceDispatchConsole`, `FieldServiceIntelligenceDashboards`, `FieldServiceIntelligenceTableauEinstein`, `FieldServiceOperationsHub`, `FlexHierJobRunHome`, `FlowAnalyzer`, `FlowInterview`, `FlowLogs`, `ForecastPlanGridView`, `Forecasting`, `Forecasting3`, `ForecastingLightning`, `FreeQuote`, `FslAgentforceActivities`, `GenAIMetadataStudio`, `GenAiDataPrismPlayground`, `GenCanvasHome`, `GettingStarted`, `GiftEntryGrid`, `GlobalConsent`, `GlobalFlowResources`, `GlobalPreferenceManager`, `GovernAndSecure`, `Governance`, `Groups`, `GuardianStarterHome`, `HelpAgentOptimize`, `HelpAgentResolutionAnalytics`, `HelpAgents`, `HistoricalAdherence`, `Home`, `HumanReviews`, `HvsWaveLightning`, `IdsDefinitions`, `IdsTemplates`, `IndustriesCsvDataimport`, `InsUwAllSubmissions`, `InsUwRunMyDay`, `Insight`, `InspectionAppOnDesktop`, `IntegrationIntelligence`, `IntegrationPortals`, `IntelligentDecisions`, `IntradayManagement`, `IsotopeChat`, `IsvTmPartners`, `ItsmAssignmentRules`, `ItsmCalendar`, `ItsmIncidentDashboard`, `ItsmProblemDashboard`, `JourneyHome`, `JourneyMap`, `KnowledgeSpace`, `LicenseUtilization`, `LightningBoltHome`, `LightningInstrumentation`, `LightningSchedulerSetupAssistant`, `ListSends`, `LoyaltyCommandCenterOverviewTab`, `LoyaltyProgramGuidedSetup`, `LoyaltyPromotionStudioHome`, `LscCommandCenterOverviewTab`, `MapsLite`, `MarketingAppOverview`, `MarketingCalendar`, `MarketingComplianceTab`, `MarketingDataStudio`, `MarketingOpsOverviewTab`, `MarketingSites`, `MarketingTriggers`, `MaterialityTopicTreeView`, `MciAnalytics`, `MciDataPipelines`, `MciDecisionCenter`, `MciGoals`, `MciHarmonization`, `MciHome`, `MciPlanningCenter`, `MciSegmentIntelligence`, `MediaAvailsSetting`, `MedicalInsightFeed`, `MedicalSales`, `MessagingSubscribers`, `MlWorkspace`, `MobileHome`, `MobileWorkerHome`, `MobileWorkerOpenShifts`, `MobileWorkerRequests`, `MobileWorkerSchedule`, `Momentum`, `Monitor`, `MulesoftDataPath`, `MyDay`, `MyPerformance`, `NavItem`, `NewPatients`, `News`, `Notes`, `NzMarketplacePromo`, `NzcAudit`, `NzcClimateAction`, `NzcProgramAnalytics`, `NzcWhatIfAnalytics`, `ObligationCategoryAttributeSet`, `OmAnalytics`, `OmAnalyticsShowMore`, `OmniMobileInbox`, `OmniSupervisorLightning`, `OmnichannelInventory`, `OmnistudioDocusign`, `OnlineSalesHome`, `OperationsConsole`, `OperationsHomeTableauEinstein`, `Optimizer`, `OrderManagementSetup`, `OrgManagement`, `PaymentsSettings`, `PaymentsWorkspace`, `PcmProductWorkspace`, `PendingInterviews`, `People`, `PersonalizationCampaign`, `PersonalizationIntelligence`, `PersonalizationRecommenderHome`, `PlatformEncryption`, `PolicyEngine`, `PricingAnalyticsCustomer`, `PricingAnalyticsPVM`, `PricingAnalyticsProduct`, `PricingAnalyticsSummary`, `PricingAnalyticsWaterfall`, `PricingCalculationSchema`, `PricingKeyType`, `PricingProcedure`, `PricingSearchStrategy`, `PricingSpecification`, `PrivacyAnalytics`, `PrivacyPreferenceCenter`, `PrmChannelManagerHome`, `ProactiveServices`, `ProcedureOutputResolution`, `ProcessAndEnrich`, `ProcessInstanceWorkitem`, `ProductAttributeSet`, `ProductCatalog`, `ProductCategory`, `ProductLimits`, `ProfileExplorer`, `PromotionStudioOfferManagement`, `PromotionStudioPromotionEvaluation`, `PromotionStudioRewardsCatalog`, `ProspectingCenter`, `ProviderSearch`, `QualificationProcedure`, `QuickAsaSetup`, `RatingDiscoveryProcedure`, `RatingProcedure`, `ReactNative`, `RealTimeOfferManagementAnalytics`, `RealTimeOfferManagementDefinition`, `RealTimeOfferManagementPlanning`, `RealTimeOfferManagementSetup`, `RecAlrtDataSrcExpSetDef`, `RecordAlertTemplate`, `Regrello`, `RegulatedContentOperationsOverviewTab`, `Reports`, `RescheduleAppointments`, `RetailExecution`, `RetailExecutionDemo`, `RetailRexOnDesktop`, `RetailSetupAssistant`, `RetentionStores`, `RevCloudHome`, `RevCollectionsDashboard`, `RevConfig`, `RevMultiAttributePricing`, `RevPaymentGatewayProvider`, `RevPricingCustomFieldMapping`, `RevProductWorkspace`, `RevRulesWorkspace`, `RevTaxEngineProvider`, `RevenueInsights`, `RevenueManagement`, `RiskAssessments`, `RiskScenarioLibrary`, `Rules`, `SalesAIRelationshipGraph`, `SalesCoachHome`, `SalesCommandCenter`, `SalesExcellenceCallList`, `SalesInsights`, `SalesforceJourney`, `SalesforcePages`, `SalesforceProductCatalog`, `ScaleTestExecuteTests`, `ScaleTestOverview`, `ScaleTestPlanYourTest`, `ScaleTestScheduleTests`, `ScaleTestSetUpWorkloads`, `ScheduleAppointments`, `ScheduleManagement`, `ScienceBasedTargets`, `Scope3Hub`, `SecurityCenterClassification`, `SecurityCenterConfig`, `SecurityCenterCustomMetrics`, `SecurityCenterNotification`, `SecurityCenterPolicies`, `SecurityCenterTools`, `SecurityHealthCheck`, `SecurityHub`, `SecurityInvestigations`, `SecurityMesh`, `SegmentAndAct`, `SegmentsIntelligence`, `SellerWorkMode`, `SemanticContext`, `SemanticModel`, `ServiceInsights`, `ServiceIntelligence`, `SettleInvoices`, `SettlePayments`, `SfiAdsCalendarView`, `SfiAdsInventoryManagementWrapper`, `SfiAdsMediaPitchDeckWrapper`, `SfiAdsMediaProposalWrapper`, `SfiAdsMediaSpotCalendarWrapper`, `ShieldHome`, `SolutionsManager`, `Spotlight`, `SupplyChain`, `SvpPlan`, `SvpPlanRecord`, `TableauEinstein`, `Tags`, `Tasks`, `TestSuite`, `TestThreatDetectionEvent`, `Topics`, `TradePlanning`, `UiEmbedding`, `UnifiedAnalytics`, `UnifiedAnalyticsBusinessUserTableauHome`, `UnifiedCampaignAnalytics`, `UnifiedCatalog`, `UnifiedForecasting`, `UnifiedLobbyManagement`, `UnstructuredData`, `VehicleInventory`, `VerificationAuditTrail`, `VolunteerMatching`, `WaitlistManagement`, `WaveHome`, `WaveHomeLightning`, `WaveHomeLightningEacFree`, `WorkQueue`, `WorkbenchHome`, `WorkforceEngagementManagementSettings`.

### PageReferenceInput

To add a navigation item, include a `pageReference`. A `pageReference` is a JSON object that describes the navigation item’s page type, its attributes, and the state of the page.

*   `attributes` (_object_, required)
    
    Map of values for each attribute specified by the page definition, for example, `objectAPIName` or `actionName`.
    
    _Available in: v47.0_
    
    Additional properties: `object`.
    
*   `state` (_object_)
    
    Map of conditional values that customize content on the page, such as `filterName`.
    
    _Available in: v47.0_
    
    Additional properties: `object`.
    
*   `type` (_string_, required)
    
    The page reference type generates a unique URL format and defines attributes that apply to all pages of that type. See [PageReference Types](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_page_reference_type) .
    
    _Available in: v47.0_
    

### DuplicateRuleAction

Whether users can create a duplicate record while editing an existing record. Possible values are:

*   `Allow` —users can create a duplicate record while editing an existing record
*   `Block` —users can't create a duplicate record while editing an existing record

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Allow`, `Block`.

### DuplicateRuleFilter

A duplicate rule filter.

*   `booleanFilter` (_string_)
    
    The filter's boolean logic.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `filterItems` (_array of DuplicateRuleFilterItem_)
    
    A list of filter items.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `ruleCritera` (_string_)
    
    The rule criteria.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### MatchRule

A match rule defines how duplicate records are identified in duplicate rules and duplicate jobs. Learn about one of the match rules for the specified object, including the match rule's name and the fields that the match rule checks.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `matchEngine` (_object_)
    
    MatchEngine
    
    The type of matching used by the match rule. Possible values are:
    
    *   `ExactMatchEngine` —use exact matching rules to decide if the field values match.
    *   `FuzzyMatchEngine` —use fuzzy matching rules to decide if the field values match.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `MatchEngine`.
    
*   `matchFields` (_array of string_)
    
    Fields that the match rule uses when checking for matching records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `name` (_string_)
    
    The name of the match rule.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    The API name of the object to which the match rule belongs.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### DuplicateRuleOperation

Duplicate Rule Operation Enumeration.

Type: `string`.

Allowed values: `Alert`, `Report`.

### RecordLayoutRow

A row in a record layout.

*   `layoutItems` (_array of RecordLayoutItem_)
    
    A collection of items in the row, from left to right. Might not extend to the last column.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### TabOrder

Indicates the tab order for the items in the section during view and edit.

_Available in: v63.0_

_Filter group: Small_

Type: `string`.

Allowed values: `LeftRight`, `TopDown`.

### ListColumnInlineEditAttributes

List column inline edit attributes.

*   `editable` (_boolean_)
    
    Indicates whether the column can be edited inline.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `required` (_boolean_)
    
    Indicates whether the column is required to be populated when inline editing.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListFilterOperator

The filter operator.

_Available in: v42.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Contains`, `Equals`, `Excludes`, `GreaterOrEqual`, `GreaterThan`, `Includes`, `LessOrEqual`, `LessThan`, `NotContain`, `NotEqual`, `StartsWith`, `Within`.

### ListInlineEditDetailsState

State of inline edit for the list.

_Available in: v61.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Disabled`, `Enabled`, `Off`.

### ListInfoShare

List info share.

*   `label` (_string_)
    
    Label for the shared item.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `shareApiName` (_string_)
    
    API name for the shared item.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListInfoShareType

Share type for the category.

_Available in: v61.0_

_Filter group: Small_

Type: `string`.

Allowed values: `ChannelProgramGroup`, `Regular`, `Role`, `RoleAndSubordinates`, `RoleAndSubordinatesInternal`, `Territory`, `TerritoryAndSubordinates`.

### ListScopeEntity

List scope entity.

*   `id` (_string_)
    
    ID of the scope entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the scope entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListScopeRelatedEntity

List scope related entity.

*   `id` (_string_)
    
    ID of the scope entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the scope entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `type` (_string_)
    
    Type of scope entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListObjectScopeAvailableEntity

List object scope available entity, such as a group or queue.

*   `id` (_string (Id)_)
    
    ID for the available entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the available entity.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### RecordFieldDataType

Field type. One of these values:

*   `Address`
*   `Anytype`
*   `Base64`
*   `Boolean`
*   `ComboBox`
*   `ComplexValue` —Complex Value Type (CVT).
*   `Currency`
*   `Date`
*   `DateTime`
*   `Double`
*   `Email`
*   `EncryptedString`
*   `Int`
*   `JunctionIdList`
*   `Location`
*   `Long`
*   `MultiPicklist` —To populate the multi-select picklist, [Get Values for a Picklist Field](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValues) or [Get Values for All Picklist Fields of a Record Type](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType).
*   `Percent`
*   `Phone`
*   `Picklist` —To populate the picklist, [Get Values for a Picklist Field](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValues) or [Get Values for All Picklist Fields of a Record Type](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getPicklistValuesByRecordType).
*   `Reference`
*   `String`
*   `TextArea`
*   `Time`
*   `Url`

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Address`, `Anytype`, `Base64`, `Boolean`, `ComboBox`, `ComplexValue`, `Currency`, `Date`, `DateTime`, `Double`, `Email`, `EncryptedString`, `Int`, `JunctionIdList`, `Location`, `Long`, `MultiPicklist`, `Percent`, `Phone`, `Picklist`, `Reference`, `String`, `TextArea`, `Time`, `Url`.

### ListObjectPicklistValue

List object picklist value.

*   `apiName` (_string_)
    
    API name for the picklist value.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Label for the picklist value.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### ListObjectQuickFilterOverrides

List object column quick filter overrides.

*   `dataType` (_string_, nullable)
    
    Data type to use for quick filters for the column.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
*   `picklistValues` (_array of object_)
    
    Picklist values to use for quick filters for the column.
    
    _Available in: v64.0_
    
    _Filter group: Small_
    
    Additional properties: `string`.
    

### LookupMetadataTargetInfo

Search lookups target metadata.

*   `advancedLookupInfo` (_object_)
    
    AdvancedLookupInfo
    
    Advanced lookup information.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `AdvancedLookupInfo`.
    
*   `errorMessages` (_array of string_)
    
    Error messages.
    
    _Available in: v66.0_
    
    _Filter group: Small_
    
*   `fullSearchInfo` (_object_)
    
    DisplayLayoutAndMatchingInfo
    
    Full search display layout and matching information.
    
    _Available in: v57.0–60.0_
    
    _Filter group: Small_
    
    Includes all fields of `DisplayLayoutAndMatchingInfo`.
    
*   `objectApiName` (_string_)
    
    Object API name.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
*   `suggestionsInfo` (_object_)
    
    DisplayLayoutAndMatchingInfo
    
    Suggestions display layout and matching information.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Includes all fields of `DisplayLayoutAndMatchingInfo`.
    

### ExtraTypeInfo

More data type information. One of these values:

*   `ExternalLookup` —External lookup
*   `ImageUrl` —Image url
*   `IndirectLookup` —Indirect lookup
*   `PersonName` —Person name
*   `PlainTextArea` —Plain text area
*   `RichTextArea` —Rich text area
*   `SwitchablePersonName` —Switchable person name

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `ExternalLookup`, `ImageUrl`, `IndirectLookup`, `PersonName`, `PlainTextArea`, `RichTextArea`, `SwitchablePersonName`.

### FilteredLookupInfo

Metadata for a lookup filter.

*   `controllingFields` (_array of string_)
    
    A collection of controlling fields when the lookup filter is dependent on the source object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `dependent` (_boolean_)
    
    Indicates whether the lookup filter is dependent on the source object.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `optionalFilter` (_boolean_)
    
    Indicates whether the lookup filter is optional.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### ReferenceToInfo

Information about a reference field's referenced types and the name field names of those types.

*   `apiName` (_string_)
    
    The object API name of a type being referenced in a relationship.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `nameFields` (_array of string_)
    
    A collection of names of the name fields for this object type. Combined with the relationship name, you can determine how to query this type's name fields, for example, `Parent.Name`. Typically there is one name field per object, except where `FirstName` and `LastName` fields are used.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### CaseStatusPicklistValueAttributes

Additional picklist value attributes for case statuses.

Includes all fields of `AbstractPicklistValueAttributes`.

*   `closed` (_boolean_)
    
    If this status indicates the case has been closed, the value is `true`, otherwise `false`.
    
    _Available in: v48.0_
    
    _Filter group: Small_
    

### LeadStatusPicklistValueAttributes

Additional picklist value attributes for lead statuses.

Includes all fields of `AbstractPicklistValueAttributes`.

*   `converted` (_boolean_)
    
    If this status indicates the lead has been converted, the value is `true`, otherwise `false`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### OpportunityStagePicklistValueAttributes

Additional picklist value attributes for opportunity stages.

Includes all fields of `AbstractPicklistValueAttributes`.

*   `closed` (_boolean_)
    
    Indicates whether this opportunity stage value represents a closed opportunity. Multiple opportunity stage values can represent a closed opportunity.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `defaultProbability` (_number (double)_)
    
    The default percentage estimate of the confidence in closing a specific opportunity for this opportunity stage value. May be `null` if forecasting is not enabled for the org.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `forecastCategoryName` (_string_)
    
    The default forecast category value for this opportunity stage value. May be `null` if forecasting is not enabled for the org.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `won` (_boolean_)
    
    Indicates whether this opportunity stage value represents a won opportunity. Multiple opportunity stage values can represent a won opportunity.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### WorkStepPicklistValueAttribute

Additional picklist value attributes for work step statuses.

To use work step status picklist value attributes, you must have [Field Service](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_set_up.htm) enabled in your org.

Includes all fields of `AbstractPicklistValueAttributes`.

*   `sortOrder` (_integer_)
    
    Indicates the order in which the work step statuses are displayed in the status category’s picklist.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    
*   `statusCode` (_string_)
    
    Indicates the status category that this status belongs to.
    
    _Available in: v58.0_
    
    _Filter group: Small_
    

### DuplicateResultInfo

The result of the check for duplicate records. If duplicate records exist, returns the records' IDs and the duplicate rule that was used to match the records.

*   `allowSave` (_boolean_)
    
    Whether the duplicate record can be saved (`true`) or not (`false`).
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `matchResultInfo` (_object_)
    
    MatchResultInfo
    
    Information about the match result.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
    Includes all fields of `MatchResultInfo`.
    
*   `rule` (_string_)
    
    Name of the duplicate rule.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### RecordLayoutSectionUserState

The user state information for a record layout section.

*   `collapsed` (_boolean_)
    
    Indicates whether the section is initially displayed as collapsed (`true`) or expanded (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `id` (_string_)
    
    The ID of a layout section.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### OperationType

The type of record operation. Valid values include:

*   `CREATE` — Create a record or multiple records.
*   `UPDATE` — Update a record or multiple records.
*   `DELETE` — Delete a record or multiple records.

_Available in: v59.0_

Type: `string`.

Allowed values: `Create`, `Delete`, `Update`.

### ErrorMessage

An error code and error message.

*   `errorCode` (_string_)
    
    An error code with information about the error, for example, `INSUFFICIENT_PRIVILEGES`
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `message` (_string_, nullable)
    
    Description of error
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### DuplicateRuleFilterItem

A filter, or condition, for a duplicate rule. For example, a condition can specify that this rule applies only to movies that were produced in the United States.

*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `field` (_string_)
    
    The name of the field on which the condition is evaluated.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `operation` (_string_)
    
    The condition operator. For example, equals or includes.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `sortOrder` (_integer_)
    
    Conditions are applied in the specified order. The order of the condition, starting with 1 .
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `value` (_string_)
    
    The value of `field` that matches the condition. For example, to specify that a rule applies only to movies produced in the United States, set the value to United States .
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### MatchEngine

The type of matching used by the match rule. Possible values are:

*   `ExactMatchEngine` —use exact matching rules to decide if the field values match.
*   `FuzzyMatchEngine` —use fuzzy matching rules to decide if the field values match.

_Available in: v50.0_

_Filter group: Small_

Type: `string`.

Allowed values: `ExactMatchEngine`, `FuzzyMatchEngine`.

### RecordLayoutItem

An item in a record layout.

*   `editableForNew` (_boolean_)
    
    Indicates whether the item can be edited when creating a record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `editableForUpdate` (_boolean_)
    
    Indicates whether the item can be edited when updating a record.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The text label for the item.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `layoutComponents` (_CanvasLayoutComponent | CustomLinkLayoutComponent | FieldLayoutComponent | AbstractRecordLayoutComponent | ReportLayoutComponent | VisualforceLayoutComponent_)
    
    A collection of components that make up the item.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    One of: `CanvasLayoutComponent`, `CustomLinkLayoutComponent`, `FieldLayoutComponent`, `AbstractRecordLayoutComponent`, `ReportLayoutComponent`, `VisualforceLayoutComponent`.
    
*   `lookupIdApiName` (_string_, nullable)
    
    The ID field name of a lookup field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `required` (_boolean_)
    
    Indicates whether the field is required in a layout when creating or updating a record. This information is useful to know if you wanted to render required fields with a different treatment, such as a red outline.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `sortable` (_boolean_)
    
    Indicates whether the layout item is sortable.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `uiBehavior` (_object_)
    
    UiBehavior
    
    Indicates the layout item behavior on the specified layout. The value doesn't reflect user-level or profile-level access. Available values are:
    
    *   `Edit` —The layout field can be edited but isn’t required.
    *   `Required` —The layout field can be edited and is required.
    *   `Readonly` —The layout field is read-only.
    
    This field applies only to page layouts and mini layouts. For other types of layouts, such as compact layouts or quick action layouts, this field is `null`.
    
    _Available in: v63.0_
    
    _Filter group: Small_
    
    Includes all fields of `UiBehavior`.
    

### AdvancedLookupInfo

Advanced search lookup information.

*   `displayInfo` (_object_)
    
    AdvancedLookupDisplayInfo
    
    Advanced lookup display information.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
    Includes all fields of `AdvancedLookupDisplayInfo`.
    

### DisplayLayoutAndMatchingInfo

Search lookups target display layout and matching information.

*   `displayLayout` (_object_)
    
    DisplayLayout
    
    Display information for lookup results.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Includes all fields of `DisplayLayout`.
    
*   `matchingInfo` (_object_)
    
    MatchingInfo
    
    Information about matching fields.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    
    Includes all fields of `MatchingInfo`.
    

### AbstractPicklistValueAttributes

Additional picklist value attributes.

Discriminator: `picklistAtrributesValueType` selects the concrete type. Mapping: `CaseStatus` → `CaseStatusPicklistValueAttributes`, `LeadStatus` → `LeadStatusPicklistValueAttributes`, `OpportunityStage` → `OpportunityStagePicklistValueAttributes`, `WorkStepStatus` → `WorkStepPicklistValueAttribute`.

*   `picklistAtrributesValueType` (_object_)
    
    PicklistAtrributesValueType
    
    The picklist attributes value type. For more information, see the object reference documentation for the type. For example, for `CaseStatusPicklistValueAttributes`, see [CaseStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casestatus.html).
    
    The property `picklistAtrributesValueType` contains a typographical error.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `PicklistAtrributesValueType`.
    

### MatchResultInfo

Information about the results of a match.

*   `recordIds` (_array of string_)
    
    A list of IDs of the matching records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    
*   `rule` (_string_)
    
    The name of the match rule used to match the records.
    
    _Available in: v50.0_
    
    _Filter group: Small_
    

### CanvasLayoutComponent

A canvas component on a record page layout.

Includes all fields of `AbstractRecordLayoutComponent`.

*   `displayLocation` (_string_)
    
    The location in the application where the canvas app is being called from. One of these values:
    
    *   `Chatter` —The canvas app was called from the Chatter tab.
    *   `ChatterFeed` —The canvas app was called from a Chatter canvas feed item.
    *   `MobileNav` —The canvas app was called from the navigation menu in the Salesforce mobile app.
    *   `OpenCTI` —The canvas app was called from an Open CTI component.
    *   `PageLayout` —The canvas app was called from an element within a page layout. If the `displayLocation` is `PageLayout`, one of the `subLocation` values can be returned.
    *   `Publisher` —The canvas app was called from a canvas custom quick action.
    *   `ServiceDesk` —The canvas app was called from a Salesforce Console component.
    *   `Visualforce` —The canvas app was called from a Visualforce page.
    *   `None` —The canvas app was called from the Canvas App Previewer.
    
    The `sublocation` in the application where the canvas app was called from when the canvas app is loaded in a mobile device. The possible values are:
    
    *   `S1MobileCardFullview` —The canvas app was called from a mobile card.
    *   `S1MobileCardPreview` —The canvas app was called from a mobile card preview.
    *   `S1RecordHomePreview` —The canvas app was called from a record detail page preview.
    *   `S1RecordHomeFullview` —The canvas app was called from a page layout.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
      
    Allowed values: `Chatter`, `ChatterFeed`, `MobileNav`, `OpenCTI`, `PageLayout`, `Publisher`, `ServiceDesk`, `Visualforce`, `None`, `S1MobileCardFullview`, `S1MobileCardPreview`, `S1RecordHomePreview`, `S1RecordHomeFullview`.
*   `height` (_string_)
    
    The height of the component.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `referenceId` (_string (Id)_)
    
    The unique ID of the canvas app definition.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `showScroll` (_boolean_)
    
    Indicates whether to show the scroll bar on the canvas component (`true`) or not (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `width` (_string_)
    
    The width of the component.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### CustomLinkLayoutComponent

A custom link component on a record page layout.

Includes all fields of `AbstractRecordLayoutComponent`.

*   `behavior` (_object_)
    
    WeblinkWindowType
    
    Indicates how a link behaves on open. One of these values:
    
    *   `NewWindow` —Open a new window.
    *   `NoSidebar` —No sidebar
    *   `OnClickJavaScript` —When the link is clicked, run JavaScript.
    *   `Replace` —Replace the current page.
    *   `Sidebar` —Sidebar
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `WeblinkWindowType`.
    
*   `customLinkUrl` (_string (url)_)
    
    The custom link URL.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    The custom link label.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### FieldLayoutComponent

A field in a record layout.

Includes all fields of `AbstractRecordLayoutComponent`.

*   `label` (_string_)
    
    The label of the field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### AbstractRecordLayoutComponent

Record layout component.

Discriminator: `componentType` selects the concrete type.

*   `apiName` (_string_, nullable)
    
    If a field powers this component, this property contains the API name of the field.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `componentType` (_object_)
    
    LayoutComponentType
    
    The value is `VisualforcePage`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `LayoutComponentType`.
    

### ReportLayoutComponent

A report chart component on a record layout page.

Includes all fields of `AbstractRecordLayoutComponent`.

*   `cacheData` (_boolean_)
    
    Indicates whether to cache data (`true`) or not (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `error` (_string_)
    
    An error message.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `filter` (_string_)
    
    A filter for the report.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `hideOnError` (_boolean_)
    
    Indicates whether to hide the component when there's an error (`true`) or not (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `placeholder` (_string_)
    
    A placeholder for the report.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `reportId` (_string (Id)_)
    
    The component's report ID.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `showTitle` (_boolean_)
    
    Indicates whether to show the title of the report (`true`) or not (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `size` (_string_)
    
    The size of the component.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### VisualforceLayoutComponent

A Visualforce component on a record layout page.

Includes all fields of `AbstractRecordLayoutComponent`.

*   `height` (_string_)
    
    The height of the component.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `showLabel` (_boolean_)
    
    Indicates whether to show the section label with this Visualforce component (`true`) or not (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `showScroll` (_boolean_)
    
    Indicates whether to show the scroll bar on the canvas component (`true`) or not (`false`).
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `visualforceUrl` (_string (url)_)
    
    The Visualforce URL.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `width` (_string_)
    
    The width of the component.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### UiBehavior

Indicates the layout item behavior on the specified layout. The value doesn't reflect user-level or profile-level access. Available values are:

*   `Edit` —The layout field can be edited but isn’t required.
*   `Required` —The layout field can be edited and is required.
*   `Readonly` —The layout field is read-only.

This field applies only to page layouts and mini layouts. For other types of layouts, such as compact layouts or quick action layouts, this field is `null`.

_Available in: v63.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Edit`, `Readonly`, `Required`.

### AdvancedLookupDisplayInfo

Search lookups advanced display information.

*   `fields` (_array of AdvancedLookupDisplayInfoField_)
    
    Ordered list of advanced lookup display fields.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### DisplayLayout

Search lookups target display layout metadata.

*   `displayFields` (_array of string_)
    
    Fields to display in lookup results.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### MatchingInfo

Search lookups target matching information.

*   `matchingFields` (_array of string_)
    
    Ordered list of fields to match on.
    
    _Available in: v57.0_
    
    _Filter group: Small_
    

### PicklistAtrributesValueType

The picklist attributes value type. For more information, see the object reference documentation for the type. For example, for `CaseStatusPicklistValueAttributes`, see [CaseStatus](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casestatus.html).

The property `picklistAtrributesValueType` contains a typographical error.

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `CaseStatus`, `LeadStatus`, `OpportunityStage`, `Standard`, `WorkStepStatus`.

### WeblinkWindowType

Weblink window type. Indicates how a weblink should behave on open

Type: `string`.

Allowed values: `NewWindow`, `NoSidebar`, `OnClickJavaScript`, `Replace`, `Sidebar`.

### LayoutComponentType

The value is `VisualforcePage`.

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Canvas`, `CustomLink`, `EmptySpace`, `Field`, `ReportChart`, `VisualforcePage`.

### AdvancedLookupDisplayInfoField

Search lookups advanced display field information.

*   `fieldPath` (_string_)
    
    Advanced lookup display field path.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `label` (_string_)
    
    Advanced lookup display field label.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    
*   `objectApiName` (_string_)
    
    Advanced lookup display field object API name.
    
    _Available in: v61.0_
    
    _Filter group: Small_
    

### AbstractRecordAvatar

Represents an avatar associated to a record.

Discriminator: `type` selects the concrete type. Mapping: `Photo` → `PhotoRecordAvatar`, `Theme` → `ThemeRecordAvatar`.

*   `recordId` (_string (Id)_)
    
    The ID of the record that this avatar is associated with.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `type` (_object_, required)
    
    RecordAvatarTypeEnum
    
    The type of record avatar. The value is `Theme`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
    Includes all fields of `RecordAvatarTypeEnum`.
    

### PhotoMetadata

Represents an metadata of an avatar associated to a record.

*   `companyBluemasterId` (_string_, nullable) The ID of the response that this avatar is associated to.
*   `responseId` (_string_, nullable) The ID of the bluemasterID that this avatar is associated to.

### PhotoRecordAvatar

An avatar associated with a record.

Includes all fields of `AbstractRecordAvatar`.

*   `backgroundColor` (_string_, nullable)
    
    The background color for the photo, if known, otherwise this value is `null`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `height` (_string (int64)_, nullable)
    
    The height of the photo in pixels, if known, otherwise this value is `null`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `photoMetadata` (_PhotoMetadata_)
*   `photoUrl` (_string (url)_)
    
    The URL of the photo.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `provider` (_string_, nullable) The provider of the image
*   `width` (_string (int64)_, nullable)
    
    The width of the photo in pixels, if known, otherwise this value is `null`.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### ThemeRecordAvatar

An avatar associated with a record.

Includes all fields of `AbstractRecordAvatar`.

*   `backgroundColor` (_string_, nullable)
    
    The background color of the theme as a six-letter hexadecimal value.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `eTag` (_string_, read-only)
    
    An entity tag that you can compare between responses to determine changes and also use to take advantage of browser caching.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    
*   `iconUrl` (_boolean (url)_, nullable)
    
    The URL of the image for the icon.
    
    _Available in: v41.0_
    
    _Filter group: Small_
    

### RecordAvatarTypeEnum

The type of record avatar. The value is `Theme`.

_Available in: v41.0_

_Filter group: Small_

Type: `string`.

Allowed values: `Photo`, `Theme`.

### SearchDataCategoryFilterDefinition

Data category filter definition

Includes all fields of `SearchFilterDefinition`.

*   `categories` (_array of SearchFilterOption_) Possible values
*   `groupName` (_string_) Group name

### SearchFieldFilterAffordance

Affordance for an individual filter.

Type: `string`.

Allowed values: `Autocomplete`, `Range`, `Select`, `Text`.

### SearchFieldFilterAttributes

Attributes of the different filters.

Discriminator: `affordance` selects the concrete type. Mapping: `Select` → `SearchFieldFilterSelectAttributes`, `Text` → `SearchFieldFilterTextAttributes`.

*   `affordance` (_SearchFieldFilterAffordance_, required)

### SearchFieldFilterDefinition

Field filter definition

Includes all fields of `SearchFilterDefinition`.

*   `affordance` (_SearchFieldFilterAffordance_)
*   `attributes` (_SearchFieldFilterAttributes_)
*   `targetFieldPath` (_string_) The field's path targeted by this filter. Examples: CaseNumber, Account.ParentId

### SearchFieldFilterSelectAttributes

Attributes for Select affordances.

Includes all fields of `SearchFieldFilterAttributes`.

*   `isStatic` (_boolean_) Indicates if this select has static options.
*   `minNumValues` (_integer_) Indicates how many values are required. By default: 0
*   `multiple` (_boolean_) Indicates if this select allows multiple values selection
*   `staticOptions` (_array of SearchFilterOption_) Static options that will populate the select filter.

### SearchFieldFilterTextAttributes

Attributes for Text affordances.

Includes all fields of `SearchFieldFilterAttributes`.

*   `placeholder` (_string_) Placeholder to default the text affordance.

### SearchFilterDefinition

Definition of the different filters.

Discriminator: `type` selects the concrete type. Mapping: `DataCategory` → `SearchDataCategoryFilterDefinition`, `Field` → `SearchFieldFilterDefinition`.

*   `defaultValues` (_array of string_) List of default values
*   `helpMessage` (_string_, nullable) An optional help message.
*   `label` (_string_) The filter display label.
*   `type` (_SearchFilterType_, required)

### SearchFilterType

Type of the search filter.

Type: `string`.

Allowed values: `DataCategory`, `Field`.

### SearchFilterOption

Individual Search Filter option.

*   `label` (_string_) Display label for the search filter option.
*   `value` (_string_) Value of the search filter option.