---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3718e7b84934ca9aa78ac902818fcca7c5fd79e37b97dd8fb11cea8b7499bc3
title: CustomObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-customobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99619b4f39c2ac02da5049f4a77d951fbe2813f9e78edaa456ed28e48bede992
products:
  - Salesforce Platform
---
# CustomObject

Represents a custom object that stores data unique to your org or an external object that maps to data stored outside your org.

Specify all relevant fields when you create or update a custom object. You can’t update a single field on the object. For more information about custom objects, see [Store Information That’s Unique to Your Organization](https://help.salesforce.com/s/articleView?id=platform.dev_object_def.htm&type=5).

You can also use this metadata type to work with customizations of standard objects, such as accounts. For an example, see the section on Standard Objects in [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm).

All metadata components have a `fullName` field, which must be fully specified for any custom object.

For example, the following are fully specified names for a standard object and a custom object respectively:

```
Account
MyCustomObject__c
```

And the following is a fully specified name for an external object:

```
MyExternalObject__x
```

For sample Java code that creates a custom object, see Step 3: Walk Through the Java Sample Code.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Custom object names are automatically appended with __c. The file suffix is `.object` for the custom object or standard object file.

External object names are automatically appended with __x. The file suffix is `.object` for the external object file.

Custom, standard, and external objects are stored in the `objects` folder in the corresponding package directory.

**note:** Retrieving a component of this metadata type in a project makes the component appear in any Profile and PermissionSet components that are retrieved in the same package.

## Version

Custom objects are available in API version 10.0 and later. External objects are available in API version 32.0 and later.

Unless otherwise noted, all fields are creatable, filterable, and nillable.

## Fields

### actionOverrides

- **Type:** [ActionOverride[]](./metadata-actionoverride.md)
- **Required:** No

### allowInChatterGroups

- **Type:** boolean
- **Required:** No

### articleTypeChannelDisplay

- **Type:** [ArticleTypeChannelDisplay](#articletypechanneldisplay-type)
- **Required:** No

### businessProcesses

- **Type:** [BusinessProcess[]](./metadata-businessprocess.md)
- **Required:** No

### compactLayoutAssignment

- **Type:** string
- **Required:** No

### compactLayouts

- **Type:** [CompactLayout[]](./metadata-compactlayout.md)
- **Required:** No

### customHelp

- **Type:** string
- **Required:** No

### customHelpPage

- **Type:** string
- **Required:** No

### customSettingsType

- **Type:** [CustomSettingsType (enumeration of type string)](#customsettingstype-type)
- **Required:** No

### deploymentStatus

- **Type:** [DeploymentStatus (enumeration of type string)](#deploymentstatus-type)
- **Required:** No

### deprecated

- **Type:** boolean
- **Required:** No

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### enableActivities

- **Type:** boolean
- **Required:** No

### enableBulkApi

- **Type:** boolean
- **Required:** No

### enableDataTranslation

- **Type:** boolean
- **Required:** No

### enableDivisions

- **Type:** boolean
- **Required:** No

### enableEnhancedLookup

- **Type:** boolean
- **Required:** No

### enableFeeds

- **Type:** boolean
- **Required:** No

### enableHistory

- **Type:** boolean
- **Required:** No

### enableLicensing

- **Type:** boolean
- **Required:** No

### enablePublishStatusTracking

- **Type:** boolean
- **Required:** No

### enableReports

- **Type:** boolean
- **Required:** No

### enableSearch

- **Type:** boolean
- **Required:** No

### enableSharing

- **Type:** boolean
- **Required:** No

### enableStreamingApi

- **Type:** boolean
- **Required:** No

### eventType

- **Type:** PlatformEventType (enumeration of type string)
- **Required:** No

### externalDataSource

- **Type:** string
- **Required:** No

### externalName

- **Type:** string
- **Required:** No

### externalRepository

- **Type:** string
- **Required:** No

### externalSharingModel

- **Type:** [SharingModel (enumeration of type string)](#sharingmodel-type)
- **Required:** No

### fields

- **Type:** [CustomField[]](./metadata-customfield.md)
- **Required:** No

### fieldSets

- **Type:** [FieldSet[]](./metadata-fieldset.md)
- **Required:** No

### gender

- **Type:** [Gender (enumeration of type string)](#gender-type)
- **Required:** No

### historyRetentionPolicy

- **Type:** [HistoryRetentionPolicy](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-historyretentionpolicy.md)
- **Required:** No

### household

- **Type:** boolean
- **Required:** No

### indexes

- **Type:** [Index[]](./metadata-index.md)
- **Required:** No

### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

### listViews

- **Type:** [ListView[]](./metadata-listview.md)
- **Required:** No

### marketingObjectIndexes

- **Type:** [MarketingObjectIndex[]](#marketingobjectindex-type)
- **Required:** No

### mktDataLakeAttributes

- **Type:** [MktDataLakeAttributes](#mktdatalakeattributes-type)
- **Required:** No

### mktDataModelAttributes

- **Type:** [MktDataModelAttributes](#mktdatamodelattributes-type)
- **Required:** No

### nameField

- **Type:** [CustomField](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md)
- **Required:** No

### pluralLabel

- **Type:** string
- **Required:** No

### profileSearchLayouts

- **Type:** [ProfileSearchLayouts[]](./metadata-profilesearchlayouts.md)
- **Required:** No

### publishBehavior

- **Type:** PlatformEventPublishBehavior (enumeration of type string)
- **Required:** No

### recordTypes

- **Type:** [RecordType[]](./metadata-recordtype.md)
- **Required:** No

### recordTypeTrackFeedHistory

- **Type:** boolean
- **Required:** No

### recordTypeTrackHistory

- **Type:** boolean
- **Required:** No

### searchLayouts

- **Type:** [SearchLayouts](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-searchlayouts.md)
- **Required:** No

### sharingModel

- **Type:** [SharingModel (enumeration of type string)](#sharingmodel-type)
- **Required:** No

### sharingReasons

- **Type:** [SharingReason[]](./metadata-sharingreason.md)
- **Required:** No

### sharingRecalculations

- **Type:** [SharingRecalculation[]](./metadata-sharingrecalculation.md)
- **Required:** No

### startsWith

- **Type:** [StartsWith (enumeration of type string)](#startswith-type)
- **Required:** No

### validationRules

- **Type:** [ValidationRule[]](./metadata-validationrule.md)
- **Required:** No

### visibility

- **Type:** SetupObjectVisibility (enumeration of type string)
- **Required:** No

### webLinks

- **Type:** [WebLink[]](./metadata-weblink.md)
- **Required:** No

## ArticleTypeChannelDisplay Type

### Fields

#### articleTypeTemplates

- **Type:** [ArticleTypeTemplate[]](#articletypetemplate-type)
- **Required:** No

## ArticleTypeTemplate Type

### Fields

#### channel

- **Type:** Channel (enumeration of type string)
- **Required:** Yes

#### page

- **Type:** string
- **Required:** No

#### template

- **Type:** Template (enumeration of type string)
- **Required:** Yes

## CustomSettingsType Type

- **Field Type**: CustomSettingsType (enumeration of type string)
- **Description**: When this field is present, this component isn’t a custom object, but a custom setting. This field returns the type of custom setting. This field is available in API version 17.0 and later.
- **Possible values**:
  - `List`—static data stored in cache, accessed as part of your app, and available org-wide.
- `Hierarchy`—static data stored in cache, accessed as part of your app, and available based on a hierarchy of user, profile, or org. This value is the default.

## DeploymentStatus Type

- **Field Type**: DeploymentStatus (enumeration of type string)
- **Description**: Indicates the deployment status of the object.

## externalSharingModel Type

- **Field Type**: SharingModel (enumeration of type string)
- **Description**:
  External org-wide defaults for the object, which determines the access level for external users.
This field is available in API version 31.0 and later.

## Gender Type

- **Field Type**: Gender
- **Description**: Gender of the noun that represents the object. This is used for languages where words need different treatment depending on their gender.

## MarketingObjectIndex Type

### Fields

#### fields

- **Type:** [MarketingObjectIndexField[]](#marketingobjectindexfield-type)
- **Required:** No

#### isPrimary

- **Type:** boolean
- **Required:** Yes

#### isUnique

- **Type:** boolean
- **Required:** Yes

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

## MarketingObjectIndexField Type

### Fields

#### name

- **Type:** string
- **Required:** Yes

#### ordinal

- **Type:** int
- **Required:** Yes

#### sortDirection

- **Type:** string
- **Required:** No

## MktDataLakeAttributes Type

### Fields

#### creationType

- **Type:** DefinitionCreationType (enumeration of type string)
- **Required:** No

#### isEnabled

- **Type:** boolean
- **Required:** No

#### objectCategory

- **Type:** string
- **Required:** No

## MktDataModelAttributes Type

### Fields

#### creationType

- **Type:** DefinitionCreationType (enumeration of type string)
- **Required:** No

#### dataModelTaxonomy

- **Type:** string
- **Required:** No

#### dataSpaceName

- **Type:** string
- **Required:** No

#### dataSpacePrefix

- **Type:** string
- **Required:** No

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### isEnabled

- **Type:** boolean
- **Required:** No

#### isSegmentable

- **Type:** boolean
- **Required:** No

#### isSqlDmo

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the data model object uses SQL as its query language.

#### isUsedForMetrics

- **Type:** boolean
- **Required:** No

#### labelOverride

- **Type:** string
- **Required:** No

#### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

#### objectCategory

- **Type:** string
- **Required:** No

#### referenceEntityGroup

- **Type:** string
- **Required:** No

#### referenceEntityName

- **Type:** string
- **Required:** No

#### referenceEntitySubjectArea

- **Type:** string
- **Required:** No

## PicklistValue Type

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### allowEmail

- **Type:** boolean
- **Required:** No

#### closed

- **Type:** boolean
- **Required:** No

#### color

- **Type:** string
- **Required:** No

#### controllingFieldValues

- **Type:** string[]
- **Required:** No

#### converted

- **Type:** boolean
- **Required:** No

#### cssExposed

- **Type:** boolean
- **Required:** No

#### default

- **Type:** boolean
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### forecastCategory

- **Type:** ForecastCategories (enumeration of type string)
- **Required:** No

#### highPriority

- **Type:** boolean
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### probability

- **Type:** int
- **Required:** No

#### reverseRole

- **Type:** string
- **Required:** No

#### reviewed

- **Type:** boolean
- **Required:** No

#### won

- **Type:** boolean
- **Required:** No

## SharingModel Type

- **Field Type**: SharingModel(enumeration of type string)
- **Description**: Indicates the org-wide defaults for the object. **Note:** In API version 29.0 and earlier, this field is read only and can’t be set using the Metadata API; you must use the Salesforce user interface. In API version 30.0 and later, you can set this field for internal users using the API and the Salesforce user interface.

## StartsWith Type

- **Field Type**: StartsWith (enumeration of type string)
- **Description**: Indicates whether the noun starts with a vowel, consonant, or is a special character (`true`) or not (`false`). This is used for languages where words need different treatment depending on the first character. Valid values are listed in [StartsWith](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_field_types.htm#startsWith_ul).

## ValueSet Type

### Fields

#### controllingField

- **Type:** string
- **Required:** No

#### restricted

- **Type:** boolean
- **Required:** No

#### valueSetDefinition

- **Type:** [ValueSetValuesDefinition](#valuesetvaluesdefinition-type)
- **Required:** No

#### valueSetName

- **Type:** string
- **Required:** No

#### valueSettings

- **Type:** [ValueSettings[]](#valuesettings-type)
- **Required:** No

## ValueSettings Type

### Fields

#### controllingFieldValue

- **Type:** string[]
- **Required:** No

#### valueName

- **Type:** string
- **Required:** Yes

## ValueSetValuesDefinition Type

### Fields

#### sorted

- **Type:** boolean
- **Required:** Yes

#### value

- **Type:** [CustomValue[]](./metadata-customvalue.md)
- **Required:** No

## actionOverrides

- **Field Type**: [ActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md)[]
- **Description**: List of action overrides on the object. This field is available in API version 18.0 and later.

## allowInChatterGroups

- **Field Type**: boolean
- **Description**: Indicates whether records of this custom object type can be added to Chatter groups (`true`) or not (`false`). This field is available in API version 34.0 and later.

## businessProcesses

- **Field Type**: [BusinessProcess](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocess.md)[]
- **Description**: List of business processes associated with the object. This field is available in API version 17.0 and later.

## compactLayoutAssignment

- **Field Type**: string
- **Description**: Compact layout assigned to the object. This field is available in API version 29.0 and later. This field is available for external objects in API version 42.0 and later.

## compactLayouts

- **Field Type**: [CompactLayout](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-compactlayout.md)[]
- **Description**: List of compact layouts associated with the object. This field is available in API version 29.0 and later. This field is available for external objects in API version 42.0 and later.

## customHelp

- **Field Type**: string
- **Description**: S-control that contains the help content if the object has customized help content. This field is available in API version 14.0 and later.

## customHelpPage

- **Field Type**: string
- **Description**: Visualforce page that contains the help content if the object has customized help content. This field is available in API version 16.0 and later.

## customSettingsVisibility

- **Field Type**: CustomSettingsVisibility (enumeration of type string)
- **Description**: When this field is present, this component isn’t a custom object, but a custom setting. This field returns the visibility of the custom setting. This field is available in API versions 17.0 through 33.0. In versions 34.0 and later, use the `visibility` field instead of this field.
- **Possible values**:
 - `Public`—if the custom setting is packaged, it’s accessible to all subscribing orgs.
 - `Protected`—if the custom setting is in a managed package, it’s accessible only to the developer org. Subscribing orgs can’t access it. This value is the default.

## dataStewardGroup

- **Field Type**: string
- **Description**: Removed in API version 47.0.

## dataStewardUser

- **Field Type**: string
- **Description**: Removed in API version 47.0.

## deprecated

- **Field Type**: boolean
- **Description**: Reserved for future use. Indicates whether a developer deprecated a custom object in a package (`true`) or not (`false`).

## description

- **Field Type**: string
- **Description**: Description of the object. Maximum length is 1000 characters.

## enableActivities

- **Field Type**: boolean
- **Description**: Indicates whether the object is enabled for activities (`true`) or not (`false`). Not available for external objects.

## enableBulkApi

- **Field Type**: boolean
- **Description**: When enabled, the object is classified as an Enterprise Application object for usage tracking. When enabled, `enableSharing` and `enableStreamingApi` must also be enabled.
 This field is available in API version 31.0 and later.

## enableDivisions

- **Field Type**: boolean
- **Description**: Indicates whether the object is enabled for divisions (`true`) or not (`false`). For more information on this field, see [Division](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_division.htm).

## enableEnhancedLookup

- **Field Type**: boolean
- **Description**: Indicates whether the object is enabled for enhanced lookups (`true`) or not (`false`). The custom object must be searchable for `enableEnhancedLookup` to work. Set `enableSearch` as `true` before setting `enableEnhancedLookup` as `true`. In API version 28.0 and later, this field can also be used for the Account, Contact, and User objects. Enhanced lookups provide an updated lookup dialog interface that lets users filter, sort, and page through search results and customize search result columns. For more information about enhanced lookups, see [Enable Enhanced Lookups](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_enable.htm&type=5).

## enableFeeds

- **Field Type**: boolean
- **Description**: Indicates whether the object is enabled for feed tracking (`true`) or not (`false`). For more information, see [Customize Chatter Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&type=5). This field is available in API version 18.0 and later.

## enableHistory

- **Field Type**: boolean
- **Description**: Indicates whether the object is enabled for history tracking (`true`) or not (`false`). Also available for standard objects in API version 29.0 and later. History tracking on the Account object includes person account history tracking.

## enableLicensing

- **Field Type**: boolean
- **Description**: Indicates whether this object is licensed by Salesforce and users require a permission set license for it (`true`) or not (`false`). This field is available in API version 45.0 and later.

## enableReports

- **Field Type**: boolean
- **Description**: Indicates whether the object is enabled for reports (`true`) or not (`false`). Support for external objects is available in API version 38.0 and later.

## enableSearch

- **Field Type**: boolean
- **Description**: Indicates whether the object’s records can be found via Salesforce Object Search Language and Salesforce searches (`true`) or not (`false`). Corresponds to `Allow Search` in the user interface. By default, search is turned off for new custom objects. This field is available for custom objects in API version 35.0 and later.
 To enhance Einstein Search performance, searchability is turned off for custom objects that haven't been searched for more than 120 days. To enable object and field searchability, contact your admin.
 By default, search is turned off for new external objects. However, you can validate and sync an external data source to automatically create external objects. Syncing always enables search on the external object when search is enabled on the external data source, and vice versa. This field is available for external objects in API version 37.0 and later.

## enableSharing

- **Field Type**: boolean
- **Description**: Indicates whether the object is classified as an Enterprise Application object for usage tracking (`true`) or not (`false`). When enabled, `enableBulkApi` and `enableStreamingApi` must also be enabled.
 This field is available in API version 31.0 and later.

## enableStreamingApi

- **Field Type**: boolean
- **Description**: Indicates whether the object is classified as an Enterprise Application object for usage tracking (`true`) or not (`false`). When enabled, `enableBulkApi` and `enableSharing` must also be enabled.
 This field is available in API version 31.0 and later.

## eventType

- **Field Type**: PlatformEventType (enumeration of type string)
- **Description**: This field applies only to platform events. Type of event. This field is available in API version 41.0 and later.
- **Possible values**:
 - `HighVolume`—For a high-volume platform event.
 - `StandardVolume`—Deprecated. Creating a platform event with this event type is supported and returns an error.

## externalDataSource

- **Field Type**: string
- **Description**: Required and available only for external objects. The name of the external data source that stores the data for the external object. The data source is represented by the ExternalDataSource component. This field is available in API version 32.0 and later.

## externalName

- **Field Type**: string
- **Description**: Required and available only for external objects. The name of the table in the external data source that contains the data for the external object. This field is available in API version 32.0 and later.

## externalRepository

- **Field Type**: string
- **Description**: Available only for Salesforce Connect external objects. Corresponds to the `Display URL Reference Field` in the user interface. The external object’s `Display URL` standard field values are automatically generated from the external system. For example, with the OData 2.0 adapter for Salesforce Connect, the value is based on the `link href` that’s defined on the OData producer. You can override the default values with the values of a custom field on the same external object. Select the field name, and ensure the custom field’s values are valid URLs.
 This field is available in API version 32.0 and later.

## fieldSets

- **Field Type**: [FieldSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldset.md)
- **Description**: Field set that exists on the object.

## fullName

- **Field Type**: string
- **Description**: Full name of the object. It must be specified when creating, updating, or deleting the object. See `createMetadata()` to see an example of this field specified for a call. This value can't be `null`.

## household

- **Field Type**: boolean
- **Description**: Support for relationship groups, a feature available only with Salesforce for Wealth Management.

## indexes

- **Field Type**: [Index[]](./metadata-index.md)
- **Description**: Index for a custom big object.

## label

- **Field Type**: string
- **Description**: Label that represents the object throughout the Salesforce user interface. We recommend that you make object labels unique across all standard, custom, and external objects in the org.

## listViews

- **Field Type**: [ListView](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-listview.md)[]
- **Description**: One or more list views associated with the object.

## namedFilter

- **Field Type**: [NamedFilter](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-namedfilter.md)[]
- **Description**: Represents the metadata associated with a lookup filter. This metadata type is used to create, update, or delete lookup filter definitions. This component has been removed as of API version 30.0 and is only available in previous API versions. The metadata associated with a lookup filter is now represented by the lookupFilter field in the CustomField component. This field is available in API version 17.0 and later.
 This field has been removed as of API version 30.0 and is only available in prior versions. The metadata associated with a lookup filter is now represented by the lookupFilter field in the CustomField component.

## nameField

- **Field Type**: [CustomField](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md)
- **Description**: Required for custom objects. On external objects, the name field can instead be specified by setting `isNameField` to `true` in the CustomField component. The field that this object's name is stored in. Every custom object must have a name, usually a string or auto number.
 Identifier for the custom object record. This name appears in page layouts, related lists, lookup dialogs, search results, and key lists on tab home pages. By default, this field is added to the custom object page layout as a required field.

## pluralLabel

- **Field Type**: string
- **Description**: Plural version of the label value. Custom objects require a plural version of the label to ensure object names are localizable.

## publishBehavior

- **Field Type**: PlatformEventPublishBehavior (enumeration of type string)
- **Description**: This field applies only to platform events. Indicates when platform event messages are published in a Lightning Platform transaction. This field applies to event messages published through the Lightning Platform, such as Apex, Process Builder, and Flow Builder, but not through Salesforce APIs. If you don’t specify this field, the default value used is `PublishImmediately`.
 This field is available in API version 46.0 and later.
- **Possible values**:
 - `PublishAfterCommit`—The event message is published only after a transaction commits successfully. If the transaction fails, the event message isn't published.
 - `PublishImmediately`—The event message is published when the publish call executes, regardless of whether the transaction succeeds.

## recordTypes

- **Field Type**: [RecordType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordtype.md)[]
- **Description**: Array of one or more record types defined for this object.

## recordTypeTrackFeedHistory

- **Field Type**: boolean
- **Description**: Indicates whether the record type is enabled for feed tracking (`true`) or not (`false`). To set this field to `true`, the `enableFeeds` field on the associated CustomObject must also be `true`. For more information, see [Customize Chatter Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&type=5). This field is available in API version 19.0 and later.

## recordTypeTrackHistory

- **Field Type**: boolean
- **Description**: Indicates whether history tracking is enabled for this record type (`true`) or not (`false`). To set `recordTypeTrackHistory` to true, the `enableHistory` field on the associated custom object must also be `true`. This field is available in API version 19.0 and later.

## sharingReasons

- **Field Type**: [SharingReason](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingreason.md)[]
- **Description**: Reasons why the object is being shared.

## sharingRecalculations

- **Field Type**: [SharingRecalculation](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrecalculation.md)[]
- **Description**: List of custom sharing recalculations associated with the object.

## validationRules

- **Field Type**: [ValidationRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-validationrule.md)[]
- **Description**: Array of one or more validation rules on the object.

## visibility

- **Field Type**: SetupObjectVisibility (enumeration of type string)
- **Description**: Visibility of the custom object, custom setting, or custom metadata type.
 This field is available in API version 34.0 and later. For custom settings, this field replaces the `customSettingsVisibility` field.
- **Default value**: `Public`
- **Possible values**:
 - `Public`—If the custom object, custom setting, or custom metadata type is packaged, it’s accessible to all subscribing orgs.
 - `Protected`—If the custom object, custom setting, or custom metadata type is in a managed package, it’s accessible only to the developer org. Subscribing orgs can’t access it.
 - `PackageProtected`— (Custom metadata type only) It’s only accessible by the custom Apex code in the package. Use this value to secure secrets such as API access keys and security tokens. Available in API version 47.0 and later.

## webLinks

- **Field Type**: [WebLink](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-weblink.md)[]
- **Description**: Array of one or more weblinks defined for the object.

Represents the Data 360 data model object (DMO) attributes for a custom object. This is a subtype of CustomObject.

## creationType

- **Field Type**: DefinitionCreationType enumeration
- **Description**: Indicates how the object was added. In API version 62.0 and later,
- **Possible values**:
 - `Activation_Audience`
 - `Ad_Audience_Insights`
 - `ADG`
 - `Calculated_Insight`
 - `CG_Audience`
 - `Chunk`
 - `Directory_Table`
 - `External`
 - `Problem_Records`
 - `Segment_Membership`
 - `Semantic`
 - `Transform`
 - `Vector_Embedding`
 In API version 67.0 and later, additional valid values are:
 - `Auxiliary`
 - `Clean_Room`
 - `Deletion_Records`

## dataModelTaxonomy

- **Field Type**: string
- **Description**:
 Reference to the data model on which the object is based. For a standard Data 360 model, the value must be `Reference` when `creationType` is `Standard`, or `View` when `creationType` is `Custom`.

## description

- **Field Type**: string
- **Description**: Description of the object. Maximum length is 521 characters. This field is available in API version 55.0 and later.

## isEnabled

- **Field Type**: boolean
- **Description**: Indicates whether the DMO is enabled (`true`) or not (`false`).

## isSegmentable

- **Field Type**: boolean
- **Description**: Indicates whether you can use the DMO as a target for segmentation (`true`) or not (`false`).

## isUsedForMetrics

- **Field Type**: boolean
- **Description**: Indicates whether the DMO is used for metrics (`true`) or not (`false`). This field includes additional object attributes that aren't present in the DMO POJO. This field is available in API version 55.0 and later.

## labelOverride

- **Field Type**: string
- **Description**: Custom label that overrides the object’s default display label in the data model. If unspecified, the default label is used. Maximum length is 255 characters. This field is available in API version 66.0 and later.

## masterLabel

- **Field Type**: string
- **Description**: Master label for this component. Maximum length is 40 characters. This field is available in API version 66.0 and later.

## objectCategory

- **Field Type**: string
- **Description**: Object category used for modeling. Valid values are `Engagement`, `Profile`, and `Other`.

## referenceEntityGroup

- **Field Type**: string
- **Description**: Entity group of the object in the reference model. Applied to standard objects.

## referenceEntityName

- **Field Type**: string
- **Description**: Name of the object in the reference model. Applies to standard objects.

## referenceEntitySubjectArea

- **Field Type**: string
- **Description**: Subject area of the object in the reference model. Applies only to standard objects.

Represents the Data 360 data lake object (DLO) attributes for a custom object. This is a subtype of CustomObject. Its components are available in API version 50.0 and later.

## Special Access Rules

You need an org with a Data Cloud license to access this object.

## creationType

- **Field Type**: DefinitionCreationType enumeration of type string
- **Description**: How this object was added.
- **Possible values**:
 - `Activation_Audience`
 - `Bridge`
 - `Curated`
 - `Custom`
 - `Derived`
 - `Ml_Prediction`
 - `Segment_Membership`
 - `Standard`
 - `System`
 In API version 62.0 and later, additional valid values are:
 - `Activation_Audience`
 - `Ad_Audience_Insights`
 - `ADG`
 - `Calculated_Insight`
 - `CG_Audience`
 - `Chunk`
 - `Directory_Table`
 - `External`
 - `Problem_Records`
 - `Segment_Membership`
 - `Semantic`
 - `Transform`
 - `Vector_Embedding`
 In API version 67.0 and later, additional valid values are:
 - `Ad_Audience_Insights`
 - `Auxiliary`
 - `Clean_Room`
 - `Deletion_Records`
 - `Problem_Records`

## isEnabled

- **Field Type**: boolean
- **Description**: Indicates whether the landing object is enabled (`true`) or not (`false`).

## objectCategory

- **Field Type**: string
- **Description**: Object category used for modeling. Valid values are `Behavioral`, `Profile`, and `Other`.

CustomObject definitions can include additional components defined in the custom object for declarative metadata. The following components are defined in the CustomObject:

- [ActionOverride](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md)
- [BusinessProcess](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-businessprocess.md)
- [CompactLayout](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-compactlayout.md)
- [CustomField](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customfield.md)
- [FieldSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldset.md)
- [HistoryRetentionPolicy](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-historyretentionpolicy.md)
- [ListView](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-listview.md)
- [RecordType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-recordtype.md)
- [SearchLayouts](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-searchlayouts.md)
- [SharingReason](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingreason.md)
- [SharingRecalculation](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingrecalculation.md)
- [ValidationRule](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-validationrule.md)
- [WebLink](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-weblink.md)

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
 <deploymentStatus>Deployed</deploymentStatus>
 <description>test object with one field for eclipse ide testing</description>
 <fields>
 <fullName>Comments__c</fullName>
 <description>add your comments about this object here</description>
 <inlineHelpText>This field contains comments made about this object</inlineHelpText>
 <label>Comments</label>
 <length>32000</length>
 <type>LongTextArea</type>
 <visibleLines>30</visibleLines>
 </fields>
 <label>MyFirstObject</label>
 <nameField>
 <label>MyFirstObject Name</label>
 <type>Text</type>
 </nameField>
 <pluralLabel>MyFirstObjects</pluralLabel>
 <sharingModel>ReadWrite</sharingModel>
</CustomObject>
```

The following is the metadata definition of an external object for Salesforce Connect.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
 <actionOverrides>
 <actionName>CancelEdit</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>Delete</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>Edit</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>Follow</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>List</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>New</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>SaveEdit</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>Tab</actionName>
 <type>Default</type>
 </actionOverrides>
 <actionOverrides>
 <actionName>View</actionName>
 <type>Default</type>
 </actionOverrides>
 <deploymentStatus>InDevelopment</deploymentStatus>
 <description>Products</description>
 <enableFeeds>false</enableFeeds>
 <externalDataSource>OData</externalDataSource>
 <externalIndexAvailable>false</externalIndexAvailable>
 <externalName>Products</externalName>
 <fields>
 <fullName>DiscontinuedDate__c</fullName>
 <description>DiscontinuedDate</description>
 <externalDeveloperName>DiscontinuedDate</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>DiscontinuedDate</label>
 <required>false</required>
 <type>DateTime</type>
 </fields>
 <fields>
 <fullName>ID__c</fullName>
 <description>ID</description>
 <externalDeveloperName>ID</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>ID</label>
 <precision>18</precision>
 <required>false</required>
 <scale>0</scale>
 <type>Number</type>
 <unique>false</unique>
 </fields>
 <fields>
 <fullName>Name__c</fullName>
 <description>Name</description>
 <externalDeveloperName>Name</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>Name</label>
 <length>128</length>
 <required>false</required>
 <type>Text</type>
 <unique>false</unique>
 </fields>
 <fields>
 <fullName>Price__c</fullName>
 <description>Price</description>
 <externalDeveloperName>Price</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>Price</label>
 <precision>16</precision>
 <required>false</required>
 <scale>2</scale>
 <type>Number</type>
 <unique>false</unique>
 </fields>
 <fields>
 <fullName>Products__c</fullName>
 <externalDeveloperName>Products</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>Products</label>
 <length>20</length>
 <referenceTo>Products__x</referenceTo>
 <relationshipLabel>Products</relationshipLabel>
 <relationshipName>Products</relationshipName>
 <type>ExternalLookup</type>
 </fields>
 <fields>
 <fullName>Rating__c</fullName>
 <description>Rating</description>
 <externalDeveloperName>Rating</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>Rating</label>
 <precision>18</precision>
 <required>false</required>
 <scale>0</scale>
 <type>Number</type>
 <unique>false</unique>
 </fields>
 <fields>
 <fullName>ReleaseDate__c</fullName>
 <description>ReleaseDate</description>
 <externalDeveloperName>ReleaseDate</externalDeveloperName>
 <externalId>false</externalId>
 <isFilteringDisabled>false</isFilteringDisabled>
 <isNameField>false</isNameField>
 <isSortingDisabled>false</isSortingDisabled>
 <label>ReleaseDate</label>
 <required>false</required>
 <type>DateTime</type>
 </fields>
 <label>Products</label>
 <pluralLabel>Products</pluralLabel>
 <searchLayouts>
 <customTabListAdditionalFields>ExternalId</customTabListAdditionalFields>
 <lookupDialogsAdditionalFields>ExternalId</lookupDialogsAdditionalFields>
 <lookupPhoneDialogsAdditionalFields>ExternalId</lookupPhoneDialogsAdditionalFields>
 <searchResultsAdditionalFields>ExternalId</searchResultsAdditionalFields>
 <searchResultsAdditionalFields>DisplayUrl</searchResultsAdditionalFields>
 <searchResultsAdditionalFields>ID__c</searchResultsAdditionalFields>
 </searchLayouts>
</CustomObject>
```

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file for field sets and record types but not for other components. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

