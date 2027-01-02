---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9a4bdabe22f5e6e4369fe621dfd4ea91bba89b7f7f2105693f07d762a489ec4
title: MetadataPackageVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-metadatapackageversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metadatapackageversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e006394bc87939cc0c12fba1198cd977e5de2eec635b8a232a95bdf3467a2b19
products:
  - Salesforce Platform
---
# MetadataPackageVersion

Represents a package version (managed or unmanaged) that has been uploaded from the org you’re logged in to.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### BuildNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The build number of the version. For example, if you upload two beta versions, they have build numbers 1 and 2. Then, when you upload a non-beta version, the build number is 3. When you upload a new version, the build number resets to 1.

### IsDeprecated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 46.0
- **Description:** Indicates whether the package version is deprecated.
- **Default value:** false

### MajorVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The first number in a package version number. A version number either has an `x.y` format or an `x.y.z` format. The `x` represents the major version, `y` the minor version, and `z` the patch version.

### MetadataPackageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 18-character package ID starting with `033`.
- **Relationship name:** MetadataPackage
- **Relationship type:** relationship
- **Refers to:** [MetadataPackage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metadatapackage.html)

### MinorVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The second number in a package version number. A version number either has an `x.y` format or an `x.y.z` format. The `x` represents the major version, `y` the minor version, and `z` the patch version.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the package version.

### PatchVersion

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The third number in a package version number, if present. A version number either has an `x.y` format or an `x.y.z` format. The `x` represents the major version, `y` the minor version, and `z` the patch version.

### ReleaseState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** If the package version is a beta version, the value is `Beta`. Otherwise, the value is `Released`.

## Usage

Here are examples of the types of API queries you can perform.

| Query | String |
| --- | --- |
| Get all package versions for the package that has a `MetadataPackageID` of 033D00000001xQlIAI | `SELECT Id, Name, ReleaseState, MajorVersion, MinorVersion, PatchVersion FROM MetadataPackageVersion WHERE MetadataPackageId = '033D00000001xQlIAI'` |
| Get the package version for the package with a specific `MetadataPackageID` and a major version greater than 1 | `SELECT Id FROM MetadataPackageVersion WHERE MetadataPackageId ='033D00000001xQlIAI' AND MajorVersion > 1` |
| Get released package versions for the package with a specific `MetadataPackageID` | `SELECT Id FROM MetadataPackageVersion WHERE MetadataPackageId = '033D00000001xQlIAI' AND ReleaseState = 'Released'` |

**Java Code Sample**

Suppose you want to push version 3.4.6 of your package to all orgs. Let’s write some code to identify the orgs eligible for the upgrade. This example demonstrates how to generate the list of subscriber orgs eligible to be upgraded to version 3.4.6 of a package.

This code sample uses the Web Services Connector (WSC).

```
// Finds all Active subscriber orgs that have the package installed
String PACKAGE_SUBSCRIBER_ORG_KEY_QUERY = "Select OrgKey from PackageSubscribers where OrgStatus = 'Active' and InstalledStatus = 'I'";

// Finds all MetadataPackageVersions lower than the version given, including the list 
// of subscribers for each version
String METADATA_PACKAGE_VERSION_QUERY = "Select Id, Name, ReleaseState, (%s) from"
	+ " MetadataPackageVersion where MetadataPackageId = '%s' AND ReleaseState = 'Released'"
	+ " AND (MajorVersion < 3 OR (MajorVersion = 3 and MinorVersion < 4)"
	+ " OR (MajorVersion = 3 and MinorVersion = 4 and PatchVersion < 6))";

// conn is an EnterpriseConnection instance initialized with a ConnectionConfig object
// representing a connection to the developer org of the package
QueryResult results = conn.query(String.format(METADATA_PACKAGE_VERSION_QUERY, PACKAGE_SUBSCRIBER_ORG_KEY_QUERY));

// This list will hold all of the PackageSubscriber objects that are eligible for upgrade
// to the given version
List<PackageSubscriber> subscribers = new ArrayList<>();
for (SObject mpvso : results.getRecords()) {

		// Cast the sObject to a MetadataPackageVersion
		MetadataPackageVersion mpv = (MetadataPackageVersion) mpvso;

		// Add subscribers to our list
		if (mpv.getPackageSubscribers() != null) {
			for (SObject psso : mpv.getPackageSubscribers().getRecords()) {
				subscribers.add((PackageSubscriber) psso);
			}
	}
}
```

**Next Step**

Create a push request using PackagePushRequest.

