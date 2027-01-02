---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a56464624b4ea6d421c5a7e643d0c76083a4546afb82bb451b902578bc344035
title: CustomApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e783065de47abad5ed012bed5e5d5ef30a3ce6d35410ad1b69187cafcbf3c63
products:
  - Salesforce Platform
---

# CustomApplication

CustomApplication represents a custom or standard application. In API version 29.0 and earlier, CustomApplication represents only a custom application. An application is a list of tab references, with a description and a logo.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Custom and standard applications have the suffix `.app` and are stored in the `applications` folder.

**note:** Retrieving a component of this metadata type in a project makes the component appear in any Profile and PermissionSet components that are retrieved in the same package.

## Version

Custom applications are available in API version 10.0 and later. Standard applications are available in API version 30.0 and later.

## Fields

### actionOverrides

- **Type:** [AppActionOverride[]](#appactionoverride-type)
- **Required:** No
- **Description:** Represents an action override for an application. Use it to create, update, edit, or delete action overrides.This field is available for Lightning Experience in API version 38.0 and later.

### brand

- **Type:** [AppBrand](#appbrand-type)
- **Required:** No
- **Description:** The color scheme and logo used for the app.This field is available for Lightning Experience in API version 38.0 and later.

### consoleConfig

- **Type:** [ServiceCloudConsoleConfig](#servicecloudconsoleconfig-type)
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** Represents configuration settings for a Salesforce console app.

### defaultLandingTab

- **Type:** string
- **Required:** No
- **Description:** The fullName of a standard tab or custom tab that opens when this application is selected.

### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text of the application.

### formFactors

- **Type:** FormFactor (enumeration of type string)[]
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** Indicates the form factors for which the app is visible for Lightning Experience.

As of API version 38.0, `formFactors` is set to `Large` for existing Salesforce Classic apps, except for Salesforce Classic consoles. Salesforce Classic apps installed from packages created before API version 38.0 also have `formFactors` set to `Large`. For Salesforce Classic apps in packages created with API 38.0 or later, you must set `formFactors` to `Large` for Salesforce Classic apps to appear in the Lightning Experience desktop.

As of API version 47.0, the `Small` value is supported for Lightning apps. The `formFactors` field can be set to `Small` or `Large` for Lightning apps, and it can be set to `Null` or `Large` for Salesforce Classic apps.
- **Possible values:**
  - **Null** — (no value)—For a desktop using Salesforce Classic
  - **Small** — For a mobile device using the Salesforce mobile app
  - **Medium** — Reserved for future use
  - **Large** — For a desktop using Lightning Experience

### isNavAutoTempTabsDisabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Indicates whether the navigation automatically creates temporary tabs settings. Applies only to Lightning apps with standard navigation.

### isNavPersonalizationDisabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 43.0
- **Description:** Indicates whether navigation personalization is disabled. Applies only to Lightning apps.

### isNavTabPersistenceDisabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether workspace tabs are cleared for each new console session (`true`) or not (`false`). Applies only to Lightning apps with console navigation.

### isOmniPinnedViewEnabled

- **Type:** boolean
- **Required:** No

### isServiceCloudConsole

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the application is a Salesforce Classic console app. For Lightning Experience console apps, this field is `null` and the `navType` field is set to `Console`.

### label

- **Type:** string
- **Required:** No
- **Description:** The name of the application.

### logo

- **Type:** string
- **Required:** No
- **Description:** The optional reference to the image document for a Salesforce app or Salesforce console app.

### navType

- **Type:** NavType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** Not updateable. Indicates the type of navigation the app uses. The value `Standard` is for a Lightning app with standard navigation. The value `Console` is for a Lightning app with console navigation.

### preferences

- **Type:** [AppPreferences](#apppreferences-type)
- **Required:** No
- **Introduced:** API version 42.0
- **Description:** Represents the preferences for a Salesforce Classic console app. All of the AppPreferences fields are required.

### profileActionOverrides

- **Type:** [AppProfileActionOverride[]](#appprofileactionoverride-type)
- **Required:** No
- **Description:** A list of the Lightning Experience record page ProfileActionOverrides that are assigned to this custom app. When a user invokes the custom app, a matching ProfileActionOverride assignment takes precedence over existing overrides for the record page specified in [ActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md). You can override a record page for the custom app by record type and profile.

In API version 45.0 and later, you can override a home page for the custom app by profile.

### setupExperience

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 39.0
- **Description:** The type of Setup experience associated with the app.

A `null` value is equivalent to `all`.

Previous valid values `AllSetup`, `ServiceSetup`, and `EssentialsSetup` have been deprecated.
- **Possible values:**
  - **all** — Represents the full Setup tree.
  - **essentials** — Represents the Essentials Setup tree, which contains a subset of Setup items configured for Essentials edition.
  - **service** — Represents the Service Setup tree, which contains a subset of Setup items configured for Service Console.

### subscriberTabs

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 41.0
- **Description:** Represents the list of tabs appended by a subscriber to a Lightning app installed from a managed package. Records in a subscriber tab always open as primary tabs.

### tabs

- **Type:** string[]
- **Required:** No
- **Description:** The list of tabs included in this application. In API version 12.0, the `fullName` for built-in tabs like Home, Account, and Reports, is the name of the tab (Home, for example). In API version 13.0 and later, built-in tabs are prefixed with `standard-`. For example, to reference the Account tab you would use `standard-Account`.

In API version 42.0, this field was renamed from `tab` to `tabs`.

### uiBundle

- **Type:** string
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** The fully qualified name of an interal React app, which is represented by the UIBundle metadata type, such as `c__propertymanagementapp`. When configured, makes the app available in the App Launcher.

### uiType

- **Type:** UiType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** Not updateable. Identifies the type of custom app. The value is:
- **Possible values:**
  - **Aloha** — for Salesforce Classic
  - **Lightning** — for Lightning Experience

### utilityBar

- **Type:** string
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** The developer name of the utility bar associated with this app.

We recommend assigning a utility bar to only one Lightning App, because utility bars are shared. Sharing means that if you change the utility bar in one app, it automatically changes in all apps associated with it.

### workspaceConfig

- **Type:** [AppWorkspaceConfig](#appworkspaceconfig-type)
- **Required:** No
- **Description:** isServiceCloudConsole` is true`.`Represents how records open in a Salesforce console app. Required if workspaceConfig` from `workspaceMappings`.

## AppActionOverride Type

Represents an action override for an application. Use it to create, update, edit, or delete action overrides. AppActionOverride inherits from [ActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md) and extends it by one field, `pageOrSobjectType`. Available for Lightning Experience in API version 38.0 and later.

### Parent Type

This type extends [ActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md) and inherits its fields.

### Fields

#### actionName

- **Type:** string
- **Required:** No
- **Description:** The only valid value is `view` for API version 43.0 and earlier. The value `tab` is supported for API version 44.0 and later.

#### comment

- **Type:** string
- **Required:** No
- **Description:** Any comments you want associated with the override.

#### content

- **Type:** string
- **Required:** No
- **Description:** Set this field if `type` is set to `flexipage`. It refers to the name of the page to use as the override. To reference installed components, use the format of `Component_namespace__Component_name`.

#### formFactor

- **Type:** FormFactor (enumeration of type string)
- **Required:** No
- **Introduced:** API version 37.0
- **Description:** The size of the page being overridden.

If the `type` field is set to `flexipage`, set this field to `Large` to override the View action with a Lightning page in Lightning Experience.

The `Large` value represents the Lightning Experience desktop environment and is valid only for the `flexipage` and `lightningcomponent` types. The `Small` value represents the Salesforce mobile app on a phone or tablet. The `Medium` value is reserved for future use. The `null` value (which is the same as specifying no value) represents Salesforce Classic.

This field is part of the feature for creating and editing record pages in Lightning Experience.

Lightning component overrides return different `FormFactor` values depending on the API version used.

- In API version 41.0 and earlier, Lightning component overrides return only the `null` value (no value), representing the Salesforce Classic environment.
- In API version 42.0, if you specify different Lightning component overrides for Lightning Experience and mobile, one component is selected randomly for both overrides and its `FormFactor` value is returned. If there’s a conflict between Lightning components, and a Visualforce page override is also specified for Salesforce Classic, the Visualforce page takes precedence.
- In API version 43.0 and later, a Lightning component override for Lightning Experience returns the `Large` value and a Lightning component override for mobile returns the `Small` value, as expected.

#### pageOrSobjectType

- **Type:** string
- **Required:** Yes
- **Description:** The name of the sObject type being overridden. Valid values are `standard` and `custom`.

This value must be `standard-home` when actionName is `tab`.

#### skipRecordTypeSelect

- **Type:** boolean
- **Required:** No
- **Description:** Set this field to `true` if you prefer that any new records created by this action override aren’t forwarded to the record type selection page. This field is only valid if the `actionName` is a “create” type (like `new`), and `type` is set to `visualforce`.

#### type

- **Type:** [ActionOverrideType (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md#actionoverridetype-type)
- **Required:** No
- **Description:** Required. Represents the type of action override. The valid values are `Flexipage` and `Default`.

A `Flexipage` AppActionOverride set to App Default can’t be deleted via Metadata API. Instead, remove the override using the page assignment wizard in the Lightning App Builder UI.

## AppBrand Type

The color scheme and logo used for the app. Available for Lightning apps in API version 38.0 and later.

### Fields

#### footerColor

- **Type:** string
- **Required:** No
- **Description:** Optional. Specify the color with a hexadecimal code, such as #0000FF for blue.Determines the footer color in the app.

#### headerColor

- **Type:** string
- **Required:** No
- **Description:** Optional. Specify the color with a hexadecimal code, such as #0000FF for blue.Determines the header color in the app.

#### logo

- **Type:** string
- **Required:** No
- **Description:** The optional reference to the image document for the application.

#### logoVersion

- **Type:** int
- **Required:** No
- **Description:** An optional version number for the logo.

#### shouldOverrideOrgTheme

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to override the global theme for the org. When `true`, the color scheme and logo that the user has set are used. When `false`, the global theme for the org is used, even if the user has set a color scheme and logo.

## AppComponentList Type

Represents custom console components (Visualforce pages) assigned to a Salesforce console app. In API version 42.0, this type was renamed from CustomApplicationComponents to AppComponentList.

### Fields

#### alignment

- **Type:** string
- **Required:** Yes
- **Description:** Required. Determines how custom console components are aligned in the footer of a Salesforce console app.

#### components

- **Type:** string[]
- **Required:** No
- **Description:** The name of a custom console component assigned to a Salesforce console app. In API version 42.0, this field was renamed from `customApplicationComponent` to `components`.

## AppPreferences Type

Represents the preferences for a Salesforce Classic console app. All of the AppPreferences fields are required.

### Version

Introduced in API version 42.0.

### Fields

#### enableCustomizeMyTabs

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app has Customize My Tabs enabled. If enabled, users can hide, display, and organize items in the navigation tab.

#### enableKeyboardShortcuts

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app has keyboard shortcuts enabled. Shortcuts let users perform actions by pressing a combination of keys instead of having to use a mouse. After keyboard shortcuts are enabled, several default shortcuts are available for customization. Before you can create custom shortcuts, a developer must define the shortcut’s action with the `addEventListener()` method in the Salesforce Console Integration Toolkit. You can’t create keyboard shortcuts for actions performed outside of the console. This field is required if isServiceCloudConsole` is true`.

#### enableListViewHover

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app has list view hovers enabled. If set to `true`, summary information is displayed about a record in a responsive list when the user hovers over a record name. For cases, hover over the subject field.

#### enableListViewReskin

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if Salesforce Classic console apps use responsive list views instead of Salesforce Classic lists views.

#### enableMultiMonitorComponents

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app has multi-monitor components enabled, which lets users move portions of a console from their browsers to locations on their screens. This field is required if isServiceCloudConsole` is true`.

#### enablePinTabs

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app has pinned tabs enabled, which lets users pin primary tabs to the tab bar for quick access.

#### enableTabHover

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app has tab hover enabled. If enabled, summary information is displayed about a record in an overlay when the user hovers over a tab.

#### enableTabLimits

- **Type:** boolean
- **Required:** Yes

#### saveUserSessions

- **Type:** boolean
- **Required:** Yes
- **Description:** Indicates if a Salesforce Classic console app saves user sessions automatically. If enabled, when console users close their browsers or log out of Salesforce, any previously open tabs display when users log in again. Required if isServiceCloudConsole` is true`.

## AppProfileActionOverride Type

Represents a ProfileActionOverride for a custom app. This type inherits from [ProfileActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profileactionoverride.md) and extends it by one field, `profile`. Available for Lightning Experience in API version 39.0 and later. In API version 45.0 and later, you can override a home page for the custom app by profile.

### Parent Type

This type extends [ProfileActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profileactionoverride.md) and inherits its fields.

### Fields

#### actionName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the action. The only valid values are `Tab` and `View`.

If `pageOrSobjectType` is `record-home`, this field must be `View`. The `View` action is supported only when ProfileActionOverride is being specified as part of a CustomApplication.

In API version 45.0 and later, this action is supported only when ProfileActionOverride is being specified as part of a CustomApplication, `pageOrSobjectType` is `standard-home`, and this field is `Tab`.

#### content

- **Type:** string
- **Required:** No
- **Description:** Read-only. Represents the name of the Lightning page being used as the override.

#### formFactor

- **Type:** FormFactor (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The size of the page being overridden. The `Large` value represents the Lightning Experience desktop environment.

#### pageOrSobjectType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the page being overridden. The only valid values are `record-home` and `standard-home`. If the `actionName` is `Tab`, this field must be `standard-home`

#### profile

- **Type:** string
- **Required:** Yes
- **Description:** The profile associated with the ProfileActionOverride.

#### recordType

- **Type:** string
- **Required:** No
- **Description:** The record type associated with the override. If `pageOrSobjectType` is `standard-home`, this field must be `null`. This field is required when `actionName` is set to `View`.

#### type

- **Type:** [ActionOverrideType (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md#actionoverridetype-type)
- **Required:** Yes
- **Description:** Required. Read-only. The type of action override. The only valid value is `flexipage`.

## AppWorkspaceConfig Type

Represents how records open in a Salesforce console app. Required if isServiceCloudConsole` is true`. Available for Salesforce Classic console apps in API version 25.0 and later. Available for Lightning console apps in API version 41.0 and later. In API version 42.0, this type was renamed from WorkspaceMappings to AppWorkspaceConfig.

### Fields

#### mappings

- **Type:** [WorkspaceMapping[]](#workspacemapping-type)
- **Required:** No
- **Description:** `Represents how records for a specific tab open in a Salesforce console app. Required for each tab specified in the CustomApplication.workspaceMapping` to `mappings`.

## CustomShortcut Type

Represents custom keyboard shortcuts assigned to a Salesforce console app in Salesforce Classic. Before you can create custom shortcuts, a developer must define the shortcut’s action with the `addEventListener()` method in the Salesforce Console Integration Toolkit. You can’t create keyboard shortcuts for actions performed outside of the console.

### Parent Type

This type extends [DefaultShortcut](#defaultshortcut-type) and inherits its fields.

### Version

Introduced in API version 28.0.

### Fields

#### action

- **Type:** string
- **Required:** Yes
- **Description:** Required. The action performed in the console when a user presses the keyboard shortcut.

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the keyboard shortcut is active (`true`) or not (`false`).

#### description

- **Type:** string
- **Required:** No
- **Description:** The optional description text for the keyboard shortcut.

#### eventName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Code available to developers who want to add custom shortcut functions to the console via the Salesforce Console Integration Toolkit.

#### keyCommand

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The combination of keys a user presses to trigger the keyboard shortcut. Keyboard shortcuts aren’t case-sensitive, but they display as uppercase on setup pages in the Salesforce user interface so that they’re easier to read.

Each key command can include up to four modifier keys followed by one non-modifier key. Modifier and non-modifier keys are separated by the `+` key. Modifier keys can occur in any order, but you must place non-modifier keys at the end of the key command sequence. For example, `SHIFT+CTRL+ALT+META +A`.

Valid modifier keys are:

Valid non-modifier keys are letters A through Z and numbers 0 through 9. Other valid keys are:
- **Possible values:**
  - **SHIFT**
  - **CTRL**
  - **ALT**
  - **META** — (represents the COMMAND key on Macs)
  - **TAB**
  - **ENTER**
  - **PAUSE/BREAK**
  - **CAPS LOCK**
  - **ESC**
  - **SPACE**
  - **PAGE UP**
  - **PAGE DOWN**
  - **END**
  - **HOME**
  - **LEFT ARROW**
  - **UP ARROW**
  - **RIGHT ARROW**
  - **DOWN ARROW**
  - **PRINT SCREEN**
  - **INSERT**
  - **DELETE**
  - **RIGHT WINDOW**
  - **NUMPAD 0**
  - **NUMPAD 1**
  - **NUMPAD 2**
  - **NUMPAD 3**
  - **NUMPAD 4**
  - **NUMPAD 5**
  - **NUMPAD 6**
  - **NUMPAD 7**
  - **NUMPAD 8**
  - **NUMPAD 9**
  - **MULTIPLY**
  - **ADD**
  - **SUBTRACT**
  - **DECIMAL POINT**
  - **DIVIDE**
  - **F1**
  - **F2**
  - **F3**
  - **F4**
  - **F5**
  - **F6**
  - **F7**
  - **F8**
  - **F9**
  - **F10**
  - **F11**
  - **F12**
  - **NUM LOCK**
  - **SCROLL LOCK**
  - **;**
  - **=**
  - **,**
  - **—**
  - **.**
  - **/**
  - **‘**
  - **[**
  - **]**
  - **\**
  - **'**

## DefaultShortcut Type

Represents default keyboard shortcuts assigned to a Salesforce console app. After you enable keyboard shortcuts for a console, several default shortcuts are available for customization. These include opening and closing tabs, moving between tabs, and saving records.

### Version

Introduced in API version 28.0.

### Fields

#### action

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The action performed in the console when a user presses the keyboard shortcut.
- **Possible values:**
  - **FOCUS_CONSOLE**
  - **FOCUS_NAVIGATOR_TAB**
  - **FOCUS_DETAIL_VIEW**
  - **FOCUS_PRIMARY_TAB_PANEL**
  - **FOCUS_SUBTAB_PANEL**
  - **FOCUS_LIST_VIEW**
  - **FOCUS_FIRST_LIST_VIEW**
  - **FOCUS_SEARCH_INPUT**
  - **MOVE_LEFT**
  - **MOVE_RIGHT**
  - **UP_ARROW**
  - **DOWN_ARROW**
  - **OPEN_TAB_SCROLLER_MENU**
  - **OPEN_TAB**
  - **CLOSE_TAB**
  - **ENTER**
  - **EDIT**
  - **SAVE**

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the keyboard shortcut is active (`true`) or not (`false`).

#### keyCommand

- **Type:** string
- **Required:** Yes
- **Description:** Each key command can include up to four modifier keys followed by one non-modifier key. Modifier and non-modifier keys are separated by the `+` key. Modifier keys can occur in any order, but you must place non-modifier keys at the end of the key command sequence. For example, `SHIFT+CTRL+ALT+META +A`.

## KeyboardShortcuts Type

Represents keyboard shortcuts assigned to a Salesforce console app. Required if `isServiceCloudConsole` is `true`.

### Version

Introduced in API version 28.0.

### Fields

#### customShortcuts

- **Type:** [CustomShortcut[]](#customshortcut-type)
- **Required:** No
- **Description:** `addEventListener()` method in the Salesforce Console Integration Toolkit. You can’t create keyboard shortcuts for actions performed outside of the console.

Represents custom keyboard shortcuts assigned to a Salesforce console app in Salesforce Classic. Before you can create custom shortcuts, a developer must define the shortcut’s action with the In API version 42.0, this field was renamed from `customShortcut` to `customShortcuts`.

#### defaultShortcuts

- **Type:** [DefaultShortcut[]](#defaultshortcut-type)
- **Required:** No
- **Description:** Represents default keyboard shortcuts assigned to a Salesforce console app. After you enable keyboard shortcuts for a console, several default shortcuts are available for customization. These include opening and closing tabs, moving between tabs, and saving records.In API version 42.0, this field was renamed from `defaultShortcut` to `defaultShortcuts`.

## ListPlacement Type

Represents how lists display in a Salesforce console app. Required if `isServiceCloudConsole` is `true`.

### Version

Introduced in API version 25.0.

### Fields

#### height

- **Type:** int
- **Required:** No
- **Description:** Height of the list in pixels or percentage. Required if `location` is top.

#### location

- **Type:** string
- **Required:** Yes
- **Description:** Required. Location of the list on the screen. Valid values are:

- full
- top
- left

#### units

- **Type:** string
- **Required:** No
- **Description:** Required. Represents if `height` or `width` is in pixels or percentage.

#### width

- **Type:** int
- **Required:** No
- **Description:** Width of the list in pixels or percentage. Required if `location` is left.

## LiveAgentConfig Type

Represents your organization's settings for using Chat in the Salesforce Console.

### Fields

#### enableLiveChat

- **Type:** boolean
- **Required:** No

#### openNewAccountSubtab

- **Type:** boolean
- **Required:** No

#### openNewCaseSubtab

- **Type:** boolean
- **Required:** No

#### openNewContactSubtab

- **Type:** boolean
- **Required:** No

#### openNewLeadSubtab

- **Type:** boolean
- **Required:** No

#### openNewVFPageSubtab

- **Type:** boolean
- **Required:** No

#### pageNamesToOpen

- **Type:** string[]
- **Required:** No

#### showKnowledgeArticles

- **Type:** boolean
- **Required:** No

## PushNotification Type

Represents a set of push notifications, which are visual indicators on lists and detail pages that show when a record or field has changed during a user’s session. Available for use if `isServiceCloudConsole` is `true`.

### Version

Introduced in API version 28.0.

### Fields

#### fieldNames

- **Type:** string[]
- **Required:** No
- **Description:** The name of the field or fields that trigger push notifications for the selected object.

#### objectName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the object that triggers push notifications.

## ServiceCloudConsoleConfig Type

Represents configuration settings for a Salesforce console app.

### Version

Introduced in API version 42.0.

### Fields

#### componentList

- **Type:** [AppComponentList](#appcomponentlist-type)
- **Required:** No
- **Description:** Represents custom console components (Visualforce pages) assigned to a Salesforce console app.

#### detailPageRefreshMethod

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Determines how detail pages refresh in a Salesforce console app. Required if `isServiceCloudConsole` is `true`.
- **Possible values:**
  - **none**
  - **autoRefresh**
  - **flag**

#### footerColor

- **Type:** string
- **Required:** No
- **Description:** Determines the footer color in a Salesforce console app. Specify the color with a hexadecimal code, such as #0000FF for blue.

#### headerColor

- **Type:** string
- **Required:** No
- **Description:** Specify the color with a hexadecimal code, such as #0000FF for blue.Determines the header color in a Salesforce console app.

#### keyboardShortcuts

- **Type:** [KeyboardShortcuts](#keyboardshortcuts-type)
- **Required:** Yes
- **Description:** Represents the keyboard shortcuts for a Salesforce console app. Keyboard shortcuts let users perform actions by pressing a combination of keys instead of having to use a mouse.

#### listPlacement

- **Type:** [ListPlacement](#listplacement-type)
- **Required:** Yes
- **Description:** Represents how lists display in a Salesforce console app. Required if `isServiceCloudConsole` is `true`.

#### listRefreshMethod

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Determines how lists refresh in a Salesforce console app. Required if `isServiceCloudConsole` is `true`.
- **Possible values:**
  - **none**
  - **refreshList**
  - **refreshListRows**

#### liveAgentConfig

- **Type:** [LiveAgentConfig](#liveagentconfig-type)
- **Required:** No
- **Description:** Represents the configurations for using Chat in the Salesforce Console.

#### primaryTabColor

- **Type:** string
- **Required:** No
- **Description:** Determines the primary tab color in a Salesforce console app. Specify the color with a hexadecimal code, such as #0000FF for blue.

#### pushNotifications

- **Type:** [PushNotification[]](#pushnotification-type)
- **Required:** No
- **Description:** Represents push notifications for a Salesforce console app. Push notifications are visual indicators on lists and detail pages that show when a record or field has changed during a user’s session. For example, assume that two support agents are working on the same case. If one agent changes the `Priority`, a push notification displays to the other agent so the agent notices the change and doesn’t duplicate the effort.

#### tabLimitConfig

- **Type:** [TabLimitConfig](#tablimitconfig-type)
- **Required:** No

#### whitelistedDomains

- **Type:** string[]
- **Required:** No
- **Description:** Any external domains that users can access from within a Salesforce console app. For example, `www.yourdomain.com`.

## TabLimitConfig Type

Represents the maximum number of primary tabs and subtabs allowed in one Salesforce console session. Required if `enableTabLimits` is `true`.

### Fields

#### maxNumberOfPrimaryTabs

- **Type:** string
- **Required:** No
- **Description:** The maximum number of primary tabs allowed in one console session. Valid values are:

- 5
- 10
- 20
- 30

#### maxNumberOfSubTabs

- **Type:** string
- **Required:** No
- **Description:** The maximum number of subtabs allowed in one console session. Valid values are:

- 5
- 10
- 15

## WorkspaceMapping Type

Represents how records for a specific tab open in a Salesforce console app. Required for each tab specified in the CustomApplication. Available in API version 25.0 and later for Salesforce Classic console apps. Available in API version 41.0 and later for Lightning console apps.

### Version

Introduced in API version 25.0.

### Fields

#### fieldName

- **Type:** string
- **Required:** No
- **Description:** The name of the field that specifies the primary tab in which to display `tab` as a subtab. If not specified, `tab` opens as a primary tab.

#### tab

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the tab.

## Declarative Metadata Sample Definition

Here’s the definition of a custom Lightning Experience app:

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomApplication xmlns="http://soap.sforce.com/2006/04/metadata">
    <actionOverrides>
        <actionName>View</actionName>
        <comment>Action override created by Lightning App Builder during activation.</comment>
        <content>Custom_Mobile_Oppty_Page</content>
        <formFactor>Small</formFactor>
        <skipRecordTypeSelect>false</skipRecordTypeSelect>
        <type>Flexipage</type>
        <pageOrSobjectType>Opportunity</pageOrSobjectType>
    </actionOverrides>
    <actionOverrides>
        <actionName>View</actionName>
        <comment>Action override created by Lightning App Builder during activation.</comment>
        <content>Custom_Mobile_Oppty_Page</content>
        <formFactor>Large</formFactor>
        <skipRecordTypeSelect>false</skipRecordTypeSelect>
        <type>Flexipage</type>
        <pageOrSobjectType>Opportunity</pageOrSobjectType>
    </actionOverrides>
    <brand>
        <headerColor>#EE1518</headerColor>
        <shouldOverrideOrgTheme>true</shouldOverrideOrgTheme>
    </brand>
    <description>Manage inventory and deliveries for our warehouses.</description>
    <formFactors>Small</formFactors>
    <formFactors>Large</formFactors>
    <isNavAutoTempTabsDisabled>false</isNavAutoTempTabsDisabled>
    <isNavPersonalizationDisabled>false</isNavPersonalizationDisabled>
    <label>Warehouse Lightning</label>
    <navType>Standard</navType>
    <profileActionOverrides>
        <actionName>View</actionName>
        <content>Warehouse_test_page</content>
        <formFactor>Large</formFactor>
        <pageOrSobjectType>Warehouse__c</pageOrSobjectType>
        <type>Flexipage</type>
        <profile>Admin</profile>
    </profileActionOverrides>
    <profileActionOverrides>
        <actionName>View</actionName>
        <content>Warehouse_test_page</content>
        <formFactor>Small</formFactor>
        <pageOrSobjectType>Warehouse__c</pageOrSobjectType>
        <type>Flexipage</type>
        <profile>Admin</profile>
    </profileActionOverrides>
    <setupExperience>all</setupExperience>
    <tabs>standard-Feed</tabs>
    <tabs>standard-File</tabs>
    <tabs>standard-Account</tabs>
    <tabs>standard-Case</tabs>
    <tabs>Merchandise__c</tabs>
    <tabs>Invoice__c</tabs>
    <tabs>Warehouse__c</tabs>
    <tabs>Delivery__c</tabs>
    <tabs>standard-report</tabs>
    <tabs>standard-Dashboard</tabs>
    <uiType>Lightning</uiType>
</CustomApplication>
```

The following is a definition of a standard app (Chatter):

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomApplication xmlns="http://soap.sforce.com/2006/04/metadata">
    <defaultLandingTab>standard-home</defaultLandingTab>
    <label>Collaboration</label>
    <tabs>standard-Chatter</tabs>
    <tabs>standard-UserProfile</tabs>
    <tabs>standard-OtherUserProfile</tabs>
    <tabs>standard-CollaborationGroup</tabs>
    <tabs>standard-File</tabs>
</CustomApplication>
```

## Declarative Metadata Sample Definition—Salesforce Console

The following is the definition of a custom app where `isServiceCloudConsole` is `true`:

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomApplication xmlns="http://soap.sforce.com/2006/04/metadata">
    <consoleConfig>
        <componentList>
            <alignment>left</alignment>
            <components>MyComponent</components>
        </componentList>
        <detailPageRefreshMethod>autoRefresh</detailPageRefreshMethod>
        <keyboardShortcuts>
            <customShortcuts>
                <action>MyCustomShortcutAction</action>
                <active>true</active>
                <keyCommand>X</keyCommand>
                <description>Custom Shortcut example</description>
                <eventName>myCustomShortcutExample</eventName>
            </customShortcuts>
            <defaultShortcuts>
                <action>FOCUS_CONSOLE</action>
                <active>true</active>
                <keyCommand>ESC</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_NAVIGATOR_TAB</action>
                <active>true</active>
                <keyCommand>V</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_DETAIL_VIEW</action>
                <active>true</active>
                <keyCommand>SHIFT+S</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_PRIMARY_TAB_PANEL</action>
                <active>true</active>
                <keyCommand>P</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_SUBTAB_PANEL</action>
                <active>true</active>
                <keyCommand>S</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_LIST_VIEW</action>
                <active>true</active>
                <keyCommand>N</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_FIRST_LIST_VIEW</action>
                <active>true</active>
                <keyCommand>SHIFT+F</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>FOCUS_SEARCH_INPUT</action>
                <active>true</active>
                <keyCommand>R</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>MOVE_LEFT</action>
                <active>true</active>
                <keyCommand>LEFT ARROW</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>MOVE_RIGHT</action>
                <active>true</active>
                <keyCommand>RIGHT ARROW</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>UP_ARROW</action>
                <active>true</active>
                <keyCommand>UP ARROW</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>DOWN_ARROW</action>
                <active>true</active>
                <keyCommand>DOWN ARROW</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>OPEN_TAB_SCROLLER_MENU</action>
                <active>true</active>
                <keyCommand>D</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>OPEN_TAB</action>
                <active>true</active>
                <keyCommand>T</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>CLOSE_TAB</action>
                <active>true</active>
                <keyCommand>C</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>ENTER</action>
                <active>true</active>
                <keyCommand>ENTER</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>EDIT</action>
                <active>true</active>
                <keyCommand>E</keyCommand>
            </defaultShortcuts>
            <defaultShortcuts>
                <action>SAVE</action>
                <active>true</active>
                <keyCommand>CTRL+S</keyCommand>
            </defaultShortcuts>
        </keyboardShortcuts>
        <listPlacement>
            <location>left</location>
            <units>percent</units>
            <width>20</width>
        </listPlacement>
        <listRefreshMethod>refreshList</listRefreshMethod>
        <pushNotifications>
            <fieldNames>CreatedBy</fieldNames>
            <objectName>Campaign</objectName>
        </pushNotifications>
        <pushNotifications>
            <fieldNames>CustomField1__c</fieldNames>
            <objectName>CustomObject1__c</objectName>
        </pushNotifications>
    </consoleConfig>
    <defaultLandingTab>standard-home</defaultLandingTab>
    <isServiceCloudConsole>true</isServiceCloudConsole>
    <label>MyConsole</label>
    <preferences>
        <enableCustomizeMyTabs>false</enableCustomizeMyTabs>
        <enableKeyboardShortcuts>true</enableKeyboardShortcuts>
        <enableListViewHover>true</enableListViewHover>
        <enableListViewReskin>true</enableListViewReskin>
        <enableMultiMonitorComponents>true</enableMultiMonitorComponents>
        <enablePinTabs>true</enablePinTabs>
        <enableTabHover>false</enableTabHover>
        <enableTabLimits>false</enableTabLimits>
        <saveUserSessions>false</saveUserSessions>
    </preferences>
    <tabs>standard-Case</tabs>
    <tabs>standard-Account</tabs>
    <tabs>standard-Contact</tabs>
    <tabs>standard-Contract</tabs>
    <workspaceConfig>
        <mappings>
            <tab>standard-Case</tab>
        </mappings>
        <mappings>
            <fieldName>ParentId</fieldName>
            <tab>standard-Account</tab>
        </mappings>
        <mappings>
            <fieldName>AccountId</fieldName>
            <tab>standard-Contact</tab>
        </mappings>
        <mappings>
            <tab>standard-Contract</tab>
        </mappings>
    </workspaceConfig>
</CustomApplication>
```

## Usage

You can't delete custom app ProfileActionOverrides by deploying with `destructiveChange.xml`. To delete a ProfileActionOverride, retrieve the app. In the app definition file, find the `<profileActionOverrides>` section, and remove the `<content>` row. Then, change the `<type>` value in that same section to `default` instead of `flexipage`. Do this for every override you want to reset. After making the changes, rezip the folder and deploy.

You can remove one override at a time each with its own deploy, or you can remove multiple overrides in a single deploy. However, we recommend that you do a fresh retrieve every time you want to delete a new override. Don’t use a previously retrieved file.

## Retrieving Apps

To retrieve apps in your organization, use the CustomApplication type name in the `package.xml` manifest file. You can either retrieve all apps or specify which apps to retrieve in the types section of `package.xml`.

To retrieve all apps in your organization—custom and standard apps, specify the wildcard character (`*`), as follows.

```
<types>
 <members>*</members>
 <name>CustomApplication</name>
</types>
```

**note:** In API version 29.0 and earlier, use of the wildcard returns only all custom applications but not standard applications.

To retrieve a custom app, specify the app name.

```
<types>
 <members>MyCustomApp</members>
 <name>CustomApplication</name>
</types>
```

To retrieve a standard app, add the `standard__` prefix to the app name. For example, to retrieve the Chatter standard app, specify `standard__Chatter`.

```
<types>
 <members>standard__Chatter</members>
 <name>CustomApplication</name>
</types>
```

To retrieve an app that is part of an installed package, add the package namespace prefix followed by two underscores and the app name. For example, if the package namespace is `myInstalledPackageNS` and the app name is `PackageApp`, specify `myInstalledPackageNS__PackageApp`, as follows.

```
<types>
 <members>myInstalledPackageNS__PackageApp</members>
 <name>CustomApplication</name>
</types>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

