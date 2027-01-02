---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f163e27f87bbcb64e10f9da0fe7e9f823d56cc93fcfbf24ca0e685c39eaa8bd1
title: Sample package.xml Manifest Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/manifest-samples.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/manifest-samples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44db085ef7a43ea575fe6efbe388ab65c5f0402ad97c476dcc1f2ec98997bc6a
products:
  - Salesforce Platform
---

# Sample `package.xml` Manifest Files

This section includes sample package.xml manifest files that show you how to work with different subsets of metadata. A manifest file can include multiple \<types> elements so you could combine the individual samples into one package.xml manifest file if you want to work with all the metadata in one batch.

The following samples are listed:

- [Standard Objects](#standard-objects)
- [All Custom Objects](#all-custom-objects)
- [Standard Picklist Fields](#standard-picklist-fields)
- [Custom and Standard Fields](#custom-and-standard-fields)
- [List Views for Standard Objects](#list-views-for-standard-objects)
- [Packages](#packages)
- [Security Settings](#security-settings)
- [Assignment Rules, Auto-Response Rules, Escalation Rules](#assignment-rules-auto-response-rules-escalation-rules)
- [Sharing Rules](#sharing-rules)
- [Managed Component Access](#managed-component-access)

For more information about the structure of a manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/api-metadata/guide/file-based-zip-file.md).

## Standard Objects

This sample `package.xml` manifest file illustrates how to work with the standard Account object. Retrieving or deploying a standard object includes all custom and standard fields except for standard fields that aren’t customizable. All custom fields are supported. Only standard fields that you can customize are supported, that is, standard fields to which you can add help text or enable history tracking or Chatter feed tracking. Other standard fields aren't supported, including system fields (such as `CreatedById` or `LastModifiedDate`) and autonumber fields.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Account</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

Note how you work with the standard Account object by specifying it as a member of a CustomObject type. However, you can’t use an asterisk wildcard to work with all standard objects; each standard object must be specified by name.

## All Custom Objects

This sample `package.xml` manifest file illustrates how to work with all custom objects.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

This manifest file can be used to retrieve or deploy all custom objects, but not all standard objects.

## Standard Picklist Fields

In API version 38.0 and later, the StandardValueSet type represents standard picklists. Picklists are no longer represented by fields as in earlier versions. This sample `package.xml` represents the `Industry` standard picklist as a StandardValueSet type.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Industry</members>
        <name>StandardValueSet</name>
    </types>
    <version>68.0</version>
</Package>
```

**note:** The name of a standard value set is case-sensitive.

The `Industry` standard value set corresponds to the `Account.Industry` or `Lead.Industry` field in API version 37.0 and earlier. This example shows a `package.xml` sample for the `Account.Industry` picklist.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Account.Industry</members>
        <name>CustomField</name>
    </types>
    <version>37.0</version>
</Package>
```

**note:** The name of a picklist field is case-sensitive.

Note the `objectName.picklistField` syntax in the `<members>` field where _objectName_ is the name of the object, such as `Account`, and _picklistField_ is the name of the standard picklist field, such as `Industry`.

This next `package.xml` sample represents opportunity team roles in API version 38.0 and later. Specify opportunity team roles as a `SalesTeamRole` standard value set. Opportunity team roles have the same picklist values as the account team roles.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SalesTeamRole</members>
        <name>StandardValueSet</name>
    </types>
    <version>68.0</version>
</Package>
```

The `SalesTeamRole` standard value set corresponds to one of these field names in API version 37.0 and earlier: `OpportunityTeamMember.TeamMemberRole`, `UserAccountTeamMember.TeamMemberRole`, `UserTeamMember.TeamMemberRole`, and `AccountTeamMember.TeamMemberRole`. Opportunity team roles are represented in this sample `package.xml` as the `OpportunityTeamMember.TeamMemberRole` field.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>OpportunityTeamMember.TeamMemberRole</members>
        <name>CustomField</name>
    </types>
    <version>37.0</version>
</Package>
```

To learn about the names of standard value sets and how they map to picklist field names, see [StandardValueSet Names and Standard Picklist Fields](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/standardvalueset-names.html).

## Custom and Standard Fields

This sample `package.xml` manifest file illustrates how to work with custom fields in custom and standard objects and standard fields in a standard object.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyCustomObject__c.MyCustomField__c</members>
        <name>CustomField</name>
    </types>
    <types>
        <members>Account.SLA__c</members>
        <members>Account.Phone</members>
        <name>CustomField</name>
    </types>
    <version>68.0</version>
</Package>
```

Note the `objectName.field` syntax in the `<members>` field where _objectName_ is the name of the object, such as Account, and _field_ is the name of the custom or standard field, such as an `SLA` picklist field representing a service-level agreement option. The `MyCustomField` custom field in the MyCustomObject custom object is uniquely identified by its full name `MyCustomObject__c.MyCustomField__c`. Similarly, the `Phone` standard field in the Account standard object is uniquely identified by its full name `Account.Phone`.

All custom fields are supported. Only standard fields that you can customize are supported, that is, standard fields to which you can add help text or enable history tracking or Chatter feed tracking. Other standard fields aren't supported, including system fields (such as `CreatedById` or `LastModifiedDate`) and autonumber fields.

## List Views for Standard Objects

The easiest way to retrieve list views for a standard object is to retrieve the object. The list views are included in the retrieved component. See the section of this topic on Standard Objects.

You can also work with individual list views if you don’t want to retrieve all the details for the object. This sample `package.xml` manifest file illustrates how to work with a list view for the standard Account object.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Account.AccountTeam</members>
        <name>ListView</name>
    </types>
    <version>68.0</version>
</Package>
```

Note the `objectName.listViewUniqueName` syntax in the `<members>` field where _objectName_ is the name of the object, such as Account, and _listViewUniqueName_ is the `View Unique Name` for the list view. If you retrieve this list view, the component is stored in `objects/Account.object`.

## Packages

To retrieve a package, set the name of the package in the [`packageNames`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve-request.html#retrieverequest) field in [RetrieveRequest](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve-request.html) when you call `retrieve()`. The `package.xml` manifest file is automatically populated in the retrieved `.zip` file. The `<fullName>` element in `package.xml` contains the name of the retrieved package.

If you use an asterisk wildcard in a `<members>` element to retrieve all the components of a particular metadata type, the retrieved contents don’t include components in managed packages.

For more information about managed packages, see the [Second-Generation Managed Packaging Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm).

The easiest way to retrieve a component in a managed package is to retrieve the complete package by setting the name of the package in the [`packageNames`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve-request.html#retrieverequest) field in [`RetrieveRequest`](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve-request.html), as described earlier. The following sample `package.xml` manifest file illustrates an alternative to retrieve an individual component in a package.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>myns__MyCustomObject__c</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

Note the `namespacePrefix`\_\__objectName_ syntax in the `<members>` field where _namespacePrefix_ is the namespace prefix of the package and _objectName_ is the name of the object. A namespace prefix is a 1-character to 15-character alphanumeric identifier that distinguishes your package and its contents from other publishers’ packages. For more information, see [Create and Register Your Namespace for Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_namespace.htm).

**note:** The namespace prefix is important to help identify the source of items like fields, custom objects, and more from different managed packages. For example, when working with FlexiPages in your org, we recommend against removing namespaces for object fields, because it can cause unexpected results such as name collisions.

## Security Settings

This sample `package.xml` manifest file illustrates how to work with an org’s security settings. You specify Security in the `<members>` element and Settings in the name element when retrieving the SecuritySettings component type.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Security</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Assignment Rules, Auto-Response Rules, Escalation Rules

Assignment rules, auto-response rules, and escalation rules use different `package.xml` type names to access sets of rules or individual rules for object types. For example, this sample `package.xml` manifest file illustrates how to access an org’s assignment rules for just Cases and Leads.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Case</members>
        <members>Lead</members>
        <name>AssignmentRules</name>
    </types>
    <version>68.0</version>
</Package>
```

The following sample `package.xml` manifest file illustrates how to access just the “samplerule” Case assignment rule and the “newrule” Lead assignment rule. Notice that the type name is `AssignmentRule` and not `AssignmentRules`.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Case.samplerule</members>
        <members>Lead.newrule</members>
        <name>AssignmentRule</name>
    </types>
    <version>68.0</version>
</Package>
```

Similarly, for accessing individual auto-response rules and escalation rules, use `AutoResponseRule` and `EscalationRule` instead of `AutoResponseRules` and `EscalationRules`.

## Sharing Rules

In API version 33.0 and later, you can retrieve and deploy sharing rules for all standard and custom objects. This sample `package.xml` manifest file illustrates how to work with an org’s sharing rules, such as retrieving a specific criteria-based sharing rule for the lead object, retrieving all ownership-based sharing rules for all objects, and retrieving all territory-based sharing rules for the account object.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Lead.testShareRule</members>
         <name>SharingCriteriaRule</name>
    </types>
    <types>
        <members>*</members>
        <name>SharingOwnerRule</name>
    </types>
    <types>
        <members>Account.*</members>
        <name>SharingTerritoryRule</name>
    </types>
    <version>33.0</version>
</Package>

```

## Managed Component Access

In API version 29.0 and later, you can retrieve and deploy access settings for these managed components in profiles and permission sets:

- Apex classes
- Apps
- Custom field permissions
- Custom object permissions
- Custom tab settings
- External data sources
- Record types
- Visualforce pages

In API version 51.0 and later, you can retrieve and deploy access settings for login flows.

When retrieving and deploying managed component permissions, specify the namespace followed by two underscores. Wildcards aren’t supported.

For example, let’s say you install a managed package with the namespace `MyNamespace` and the custom object `JobRequest__c`. To set object permissions for `JobRequest__c` in the package to the custom profile MyProfile, you would add the following to the `.profile` file.

To deploy:



```xml
<objectPermissions>
    <allowCreate>true</allowCreate>
    <allowDelete>true</allowDelete>
    <allowEdit>true</allowEdit>
    <allowRead>true</allowRead>
    <viewAllRecords>false</viewAllRecords>
    <modifyAllRecords>false</modifyAllRecords>
    <object>MyNamespace__JobRequest__c</object>
</objectPermissions>
```

To retrieve:



```xml
<types>
    <members>MyNamespace__JobRequest__c</members>
    <name>CustomObject</name>
</types>
<types>
    <members>MyProfile</members>
    <name>Profile</name>
</types>
```

When retrieving permission sets and profiles, make sure that you also retrieve any components that are related to the permissions and settings. For example, when retrieving app visibilities, you must also retrieve the associated app, and when retrieving object or field permissions, you must also retrieve the associated object.


