---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4f3b97ee4e6aa7c7c3e880104bf570d194de7d2b9cb909d44ddae3a28d86684
title: PackageSubscriber
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-packagesubscriber.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-packagesubscriber.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 850088a40334fa6bf95cfc2721a3e461858cd8b2c483df4e91508ce89b05a594
products:
  - Salesforce Platform
---
# PackageSubscriber

Represents an installation of a package in an org. This object contains installation information for managed or unlocked packages developed in the org you’re logged in to.

One record is created per installation. For example, if 5 orgs installed 2 packages, 10 records are created.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To initiate a push upgrade for a first-generation managed package, the Upload AppExchange Packages user permission is required.
- To initiate a push upgrade for an unlocked or second-generation managed package, the Create and Update Second-Generation Packages user permission is required.
- The push upgrade feature is only available to first- and second-generation managed packages that have passed AppExchange security review. To enable push upgrades for your managed package, log a support case in the [Salesforce Partner Community.](https://partners.salesforce.com/)
- For unlocked packages, push upgrades are enabled by default.

## Fields

### CustomUpgradeType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The type of push upgrade customization.

Possible values are:

The default value is `None`.
- **Possible values:**
  - **BlockedBySubscriber** — BlockedBySubscriber — Blocked By Subscriber
  - **None** — None (default)
- **Default value:** None

### HasRestrictionEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Description:** Indicates whether the subscriber org has blocked push upgrades.

The default value is `false`.
- **Default value:** false

### InstalledStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** If the package is installed in the org, the value is `i`.

### InstanceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The instance that hosts the subscriber org.

### IsCustomUpgradeAllowed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 60.0
- **Description:** Indicates whether the package developer has allowed a subscriber to opt into customized push upgrades.

The default value is `false`.
- **Default value:** false

### MetadataPackageId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The package ID. Package Ids have a prefix of `033`.
- **Relationship name:** MetadataPackage
- **Relationship type:** relationship
- **Refers to:** [MetadataPackage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metadatapackage.html)

### MetadataPackageVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 18-character package version ID starting with `04t`.
- **Relationship name:** MetadataPackageVersion
- **Relationship type:** relationship
- **Refers to:** [MetadataPackageVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metadatapackageversion.html)

### OrgKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID that represents the Salesforce org.

### OrgName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the org where the package is installed.

### OrgStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Orgs with an `OrgStatus` of `Inactive` can’t receive push upgrades.
- **Possible values:**
  - **Active** — Active
  - **Demo** — Demo
  - **Free** — Free
  - **Inactive** — Inactive
  - **Trial** — Trial

### OrgType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Valid values are: Production Sandbox
- **Possible values:**
  - **Production** — Production
  - **Sandbox** — Sandbox

### ParentOrg

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** The production org from which a sandbox was created.

## Usage

Here are examples of the types of API queries you can perform.

| Query | String |
| --- | --- |
| Get all package subscriber orgs with a specific package ID | `SELECT Id, OrgKey, OrgStatus, OrgName, OrgType FROM PackageSubscriber WHERE MetadataPackageVersionId = '04t...'` |
| Get all package subscriber orgs that have an installed package created by the org you’re logged in to | `SELECT Id, OrgKey, OrgStatus, OrgName, OrgType FROM PackageSubscriber WHERE InstalledStatus = 'i'` |

**Filter PackageSubscriber Objects by Instance**

If you have packages with many subscribers, querying PackageSubscriber objects can take a while. To improve query performance, add filters to your PackageSubscriber queries, such as an `InstanceName` filter. `InstanceName` is a field that represents the instance that the subscriber org is hosted on.

1. Get the org’s package and the latest released version of the package.
  ```
  /**
  * Get the MetadataPackage object corresponding to this org's managed package
  */
  public MetadataPackage getMetadataPackage() throws ConnectionException {
  	// retrieve the managed package, which won’t have an empty namespace
  	QueryResult result = conn.query("select id from  MetadataPackage where namespaceprefix <> ''");

  	return (MetadataPackage) result.getRecords()[0];
  }

  /**
  * Get the latest MetadataPackageVersion object of the given MetadataPackage
  */
  public MetadataPackageVersion getLatestMetadataPackageVersion(MetadataPackage metadataPackage) 
  throws ConnectionException {
  	// get the latest released version of the given package
  	String query = "Select id, ReleaseState, MajorVersion, MinorVersion, PatchVersion, 
  MetadataPackageId"
  		+ " From MetadataPackageVersion"
  		+ " Where MetadataPackageId = '%s' and ReleaseState = 'Released'"
  		+ " Order by majorversion desc, minorversion desc, patchversion desc";

  	QueryResult result = conn.query(String.format(query, metadataPackage.getId()));

  	return (MetadataPackageVersion) result.getRecords()[0];
  }
  ```
2. Get eligible subscribers. The following query strings and methods are modified to allow querying for PackageSubscribers filtered by an instance.
  ```
  static final String PACKAGE_SUBSCRIBER_ORG_KEY_QUERY = "Select OrgKey from PackageSubscribers where OrgStatus = 'Active'"
  	+ " and InstalledStatus = 'I'"
  	+ " and InstanceName = '%s'"; // placeholder for instance values

  static final String METADATA_PACKAGE_VERSION_QUERY = "Select Id, Name, ReleaseState, (%s) from MetadataPackageVersion"
  	+ " where MetadataPackageId = '%s' AND ReleaseState = 'Released'"
  	+ " AND (MajorVersion < %s OR (MajorVersion = %s and MinorVersion < %s)"
  	+ " OR (MajorVersion = %s and MinorVersion = %s and PatchVersion < %s))";

  /**
  * Get all PackageSubscribers on the given instance that are eligible to upgrade to the given 
  * MetadataPackageVersion
  */
  public PackageSubscriber[] getEligibleSubscriberIds(MetadataPackageVersion version, String instanceName) throws ConnectionException {
  	String allPackageId = version.getMetadataPackageId();
  	Integer major = version.getMajorVersion();
  	Integer minor = version.getMinorVersion();
  	Integer patch = version.getPatchVersion();

  	return getEligibleSubscriberIds(major, minor, patch, allPackageId, instanceName);
  }
  ```
  ```
  public PackageSubscriber[] getEligibleSubscriberIds(Integer major, Integer minor, Integer patch, String packageId, String instanceName) throws ConnectionException {
  	String subscriberQuery = String.format(PACKAGE_SUBSCRIBER_ORG_KEY_QUERY, instanceName);
  QueryResult results = conn.query(String.format(METADATA_PACKAGE_VERSION_QUERY, 
  subscriberQuery, packageId, major, major, minor, major, minor, patch));

  	return Arrays.stream(results.getRecords()).map(MetadataPackageVersion.class::cast)
  		.filter(mpv -> mpv.getPackageSubscribers() != null)
  		.flatMap(mpv -> Arrays.stream(mpv.getPackageSubscribers().getRecords()))
  		.map(PackageSubscriber.class::cast)
  		.toArray(PackageSubscriber[]::new);
  }
  ```
3. Put it all together. The following code sample shows how to use the previous methods to modify the workflow to perform package pushes by instance.
  ```
  String[] instances = { "NA4" }; // Here we list the instances we would like to push to
  MetadataPackage metadataPackage = api.getMetadataPackage();
  MetadataPackageVersion version = api.getLatestMetadataPackageVersion(metadataPackage);

  // do pushes by instance to avoid API timeouts retrieving PackageSubscribers
  for (String instanceName : instances) {
  PackageSubscriber[] eligibleSubscribers = api.getEligibleSubscriberIds(version, 
  instanceName);

  // ... proceed with creating PushRequests and PushJobs as before
  ```

