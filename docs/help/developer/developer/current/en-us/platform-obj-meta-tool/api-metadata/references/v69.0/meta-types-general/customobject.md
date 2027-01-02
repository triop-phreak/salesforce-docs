---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d768d53e1a60319081c3f6056ae34b2d9ae81babb90c6fd9edc51de067b35379
title: CustomObject Additional Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types-general/customobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/customobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3795512afe34587dc143ca81b8298a8e4c74a2dbe6f5903d53e8a262fe0695be
products:
  - Salesforce Platform
---

# CustomObject Additional Reference

Field definitions and subtypes for this metadata type are in [CustomObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md). Unless otherwise noted, all fields are creatable, filterable, and nillable.

Specify all relevant fields when you create or update a custom object. Include every field you want to keep, because you can’t update one field on its own. For more information about custom objects, see [Store Information That’s Unique to Your Organization](https://help.salesforce.com/s/articleView?id=platform.dev_object_def.htm&type=5).

You can also use this metadata type to work with customizations of standard objects, such as accounts. For an example, see the section on Standard Objects in [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/manifest_samples.htm).

Use a fully specified `fullName`. These examples show a standard object, a custom object, and an external object.



```nolang
Account
MyCustomObject__c
MyExternalObject__x
```

For sample Java code that creates a custom object, see [Step 3: Walk Through the Java Sample Code](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-java-sample.html). To see `fullName` in a create call, see [`createMetadata()`](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-createmetadata.html).

## Object Name Suffixes

Custom object names are automatically appended with `__c`. External object names are automatically appended with `__x`.

**note:** Retrieving a component of this metadata type in a project makes the component appear in any Profile and PermissionSet components that are retrieved in the same package.

## Version

Custom objects are available in API version 10.0 and later. External objects are available in API version 32.0 and later.

## Additional Field Behavior

### Custom settings

When `customSettingsType` is present, the component is a custom setting. This field is available in API version 17.0 and later.

- `List`—Static data stored in cache. Your app can access it org-wide.
- `Hierarchy`—Static data stored in cache. Access depends on a hierarchy of user, profile, or org. This value is the default.

`customSettingsVisibility` is available in API versions 17.0 through 33.0. In API version 34.0 and later, use `visibility`.

- `Public`—If the custom setting is packaged, it’s accessible to all subscribing orgs.
- `Protected`—If the custom setting is in a managed package, it’s accessible only to the developer org. Subscribing orgs can’t access it. This value is the default.

### Labels and names

- `description` has a maximum length of 1000 characters.
- Make `label` values unique across all standard, custom, and external objects in the org.
- `nameField` is required for custom objects. On an external object, you can set `isNameField` to `true` on a CustomField instead. The name appears in page layouts, related lists, lookup dialogs, search results, and key lists on tab home pages. By default, this field is added to the custom object page layout as a required field.
- Custom objects require `pluralLabel` so that object names can be localized.

### Search

`enableSearch` corresponds to `Allow Search` in the user interface. Search is off by default for new custom objects. This field is available for custom objects in API version 35.0 and later.

To improve Einstein Search performance, searchability is turned off for custom objects that haven’t been searched for more than 120 days. To turn object and field searchability back on, contact your admin.

Search is off by default for new external objects. You can validate and sync an external data source to create external objects. Syncing turns on search for the external object when search is turned on for the external data source, and the reverse is also true. This field is available for external objects in API version 37.0 and later.

Set `enableSearch` to `true` before you set `enableEnhancedLookup` to `true`. In API version 28.0 and later, you can also use `enableEnhancedLookup` on Account, Contact, and User. For more information, see [Enable Enhanced Lookups](https://help.salesforce.com/s/articleView?id=ai.search_enhanced_lookup_enable.htm&type=5).

### Feeds, history, and reports

`enableFeeds` is available in API version 18.0 and later. For more information, see [Customize Chatter Feed Tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&type=5).

`enableHistory` is also available for standard objects in API version 29.0 and later. History tracking on Account includes person account history tracking.

`enableActivities` isn’t available for external objects. `enableReports` supports external objects in API version 38.0 and later.

To set `recordTypeTrackFeedHistory` to `true`, set `enableFeeds` to `true` on the associated custom object. To set `recordTypeTrackHistory` to `true`, set `enableHistory` to `true` on the associated custom object. Both fields are available in API version 19.0 and later.

### Sharing and enterprise application usage

`enableBulkApi`, `enableSharing`, and `enableStreamingApi` classify the object as an Enterprise Application object for usage tracking. When you enable any one of these fields, enable the other two as well. These fields are available in API version 31.0 and later.

In API version 29.0 and earlier, `sharingModel` is read-only. Set it in the Salesforce user interface. In API version 30.0 and later, you can set this field for internal users with the API or in the user interface.

`externalSharingModel` sets the external org-wide default, which determines access for external users. This field is available in API version 31.0 and later.

### External objects

`externalDataSource` and `externalName` are required for external objects. Both fields are available in API version 32.0 and later. `externalDataSource` is the name of the external data source that stores the object’s data. `externalName` is the name of the table in that data source.

`externalRepository` corresponds to `Display URL Reference Field` in the user interface. Salesforce generates the external object’s Display URL values from the external system. For example, with the OData 2.0 adapter for Salesforce Connect, the value is based on the `link href` defined on the OData producer. You can override those values with a custom field on the same external object. Select a field whose values are valid URLs. This field is available in API version 32.0 and later.

`compactLayoutAssignment` and `compactLayouts` are available in API version 29.0 and later, and for external objects in API version 42.0 and later.

### Platform events

`eventType` applies only to platform events and is available in API version 41.0 and later.

- `HighVolume`—A high-volume platform event.
- `StandardVolume`—Deprecated. Creating a platform event with this event type returns an error.

`publishBehavior` applies only to platform events. It controls when a platform event message is published in a Lightning Platform transaction. It applies to messages published through the Lightning Platform, such as Apex, Process Builder, and Flow Builder. Messages published through Salesforce APIs aren’t covered by this field. If you omit this field, the default is `PublishImmediately`. This field is available in API version 46.0 and later.

- `PublishAfterCommit`—The event message is published only after a transaction commits successfully. A failed transaction doesn’t publish the message.
- `PublishImmediately`—The event message is published when the publish call executes, whether or not the transaction succeeds.

### Visibility

`visibility` is available in API version 34.0 and later. For custom settings, this field replaces `customSettingsVisibility`. The default value is `Public`.

- `Public`—If the custom object, custom setting, or custom metadata type is packaged, it’s accessible to all subscribing orgs.
- `Protected`—If the custom object, custom setting, or custom metadata type is in a managed package, it’s accessible only to the developer org. Subscribing orgs can’t access it.
- `PackageProtected`—Custom metadata types only. The value is accessible only to Apex in the same package. Use it for secrets such as API access keys and security tokens. Available in API version 47.0 and later.

### Other fields

- `enableLicensing` indicates whether Salesforce licenses the object and users need a permission set license for it. Available in API version 45.0 and later.
- `household` supports relationship groups, available only with Salesforce for Wealth Management.
- `indexes` defines an index for a custom big object.
- `namedFilter` was removed in API version 30.0. It’s available in earlier versions, starting with API version 17.0. Lookup filter metadata is now `lookupFilter` on CustomField.
- `dataStewardGroup` and `dataStewardUser` were removed in API version 47.0.

## Data 360 Attributes

These notes add version and value constraints for the [MktDataModelAttributes](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md#mktdatamodelattributes) and [MktDataLakeAttributes](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customobject.md#mktdatalakeattributes) subtypes.

### MktDataModelAttributes

MktDataModelAttributes represents the Data 360 data model object (DMO) attributes for a custom object.

In API version 62.0 and later, valid `creationType` values are:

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

In API version 67.0 and later, these additional values are valid:

- `Auxiliary`
- `Clean_Room`
- `Deletion_Records`

For a standard Data 360 model, set `dataModelTaxonomy` to `Reference` when `creationType` is `Standard`, or to `View` when `creationType` is `Custom`.

- `description` has a maximum length of 521 characters and is available in API version 55.0 and later.
- `isUsedForMetrics` includes object attributes that aren’t present in the DMO POJO. It’s available in API version 55.0 and later.
- `labelOverride` has a maximum length of 255 characters and is available in API version 66.0 and later.
- `masterLabel` has a maximum length of 40 characters and is available in API version 66.0 and later.
- Valid `objectCategory` values are `Engagement`, `Profile`, and `Other`.
- `referenceEntityGroup`, `referenceEntityName`, and `referenceEntitySubjectArea` apply to standard objects.

### MktDataLakeAttributes

MktDataLakeAttributes represents the Data 360 data lake object (DLO) attributes for a custom object. Its components are available in API version 50.0 and later. To access this object, the org needs a Data Cloud license.

Valid `creationType` values are:

- `Activation_Audience`
- `Bridge`
- `Curated`
- `Custom`
- `Derived`
- `Ml_Prediction`
- `Segment_Membership`
- `Standard`
- `System`

In API version 62.0 and later, these additional values are valid:

- `Ad_Audience_Insights`
- `ADG`
- `Calculated_Insight`
- `CG_Audience`
- `Chunk`
- `Directory_Table`
- `External`
- `Problem_Records`
- `Semantic`
- `Transform`
- `Vector_Embedding`

In API version 67.0 and later, these additional values are valid:

- `Auxiliary`
- `Clean_Room`
- `Deletion_Records`

Valid `objectCategory` values are `Behavioral`, `Profile`, and `Other`.

## Declarative Metadata Sample Definition



```xml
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



```xml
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

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file for field sets and record types but not for other components. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/api-metadata/guide/file-based-zip-file.html).
