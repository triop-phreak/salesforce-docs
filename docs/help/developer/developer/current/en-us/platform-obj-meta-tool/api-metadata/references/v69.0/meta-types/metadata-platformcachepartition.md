---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0492a218fc5289e4e2e372f556ee937f681565c69c2d9240f6ffaee7436cd1f
title: PlatformCachePartition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-platformcachepartition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-platformcachepartition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e18c3e324278e6c859ab916852a4b7c34191820ef3753362dfebe737946e5702
products:
  - Salesforce Platform
---
# PlatformCachePartition

Represents a partition in the Platform Cache.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PlatformCachePartition components have the suffix `.cachePartition` and are stored in the `cachePartitions` folder.

## Version

Introduced in API version 35.0.

## Special Access Rules

The “Author Apex” permission is required to deploy and retrieve PlatformCachePartition components.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Describes the cache partition.

### isDefaultPartition

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this cache partition is the default partition in your organization (`true`) or not (`false`).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the cache partition that appears in the Salesforce user interface.

### platformCachePartitionTypes

- **Type:** [PlatformCachePartitionType[]](#platformcachepartitiontype-type)
- **Required:** No
- **Description:** An array of cache types that the partition can store.

## PlatformCachePartitionType Type

Contains information about a partition type, including its minimum and allocated capacity.

### Fields

#### allocatedCapacity

- **Type:** int
- **Required:** Yes
- **Description:** Required. The total storage capacity, in megabytes (MB), that is allocated for the cache type, including free, purchased, and trial cache. Purchased capacity includes organization-wide cache, which can be used in any partition, and namespace-specific cache, which can be used only in partitions associated with a namespace.

#### allocatedPartnerCapacity

- **Type:** int
- **Required:** Yes
- **Introduced:** API version 51.0
- **Description:** Required. Free capacity, in megabytes (MB). allocated to Developer Edition orgs for the cache type. Use this capacity with security-reviewed managed packages.

#### allocatedPurchasedCapacity

- **Type:** int
- **Required:** Yes
- **Description:** Required. The amount of namespace-specific purchased storage capacity, in MB, that is allocated for the cache type.

#### allocatedTrialCapacity

- **Type:** int
- **Required:** Yes
- **Description:** Required. The amount of trial cache space, in MB, that is allocated for the cache type.

#### cacheType

- **Type:** PlatformCacheType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of cache.
- **Possible values:**
  - **Session** — Session cache
  - **Organization** — Org cache

## Declarative Metadata Sample Definition

The following is an example of a PlatformCachePartition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformCachePartition xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Custom partition and marked as default.</description>
    <isDefaultPartition>true</isDefaultPartition>
    <masterLabel>myPartition</masterLabel>
    <platformCachePartitionTypes>
   ​​     <​allocatedCapacity>10</​allocatedCapacity>
​​        <​​allo​ca​tedPurchasedCapacity>5</​​allo​ca​tedPurchasedCapacity>
        <cacheType>Session</cacheType>
    </platformCachePartitionTypes>
    <platformCachePartitionTypes>
    ​​    <​allocatedCapacity>5</​allocatedCapacity>
​​        <​​allo​ca​tedPurchasedCapacity>5</​​allo​ca​tedPurchasedCapacity>
        <cacheType>Organization</cacheType>
    </platformCachePartitionTypes>​
</PlatformCachePartition> 
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>myPartition</members>
        <name>PlatformCachePartition</name>
    </types>
    <version>68.0</version>
</Package>
```

If a namespace is defined in your organization, add the namespace prefix to your partition name. For example:

```
<members>Namespace.myPartition</members>
```

To retrieve all cache partitions from your organization, use the wildcard character (*) as follows.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PlatformCachePartition</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

