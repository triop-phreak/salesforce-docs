---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0175a6b273736fd02ff1a3890c4f86aa16719ab59447b5ada50d443f0c0b082
title: RevenueSignalDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/revenue-insights/tooling-objects/tooling-api-objects-revenuesignaldefinition.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-revenuesignaldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28747345aa30ccea0f0a3b56657d751766c7742c2ad20d23af0f34a4a76eba38
products:
  - Revenue Cloud
---

# RevenueSignalDefinition

Represents the configuration that's used to define how revenue signals are generated and structured. This object is available in API version 69.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### AdditionalConfiguration

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The additional JSON configuration passed to the provider during execution.

### DataCloudObjectName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The API name of the Data Cloud object to query, required when Provider Type is Data Cloud.

### DataSpaceName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The developer name of the Data Cloud data space, required when Provider Type is Data Cloud.

### Description

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The purpose of the revenue signal definition.

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The unique API name of the revenue signal definition.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the revenue signal definition is active (`true`) or not (`false`).

The default value is `false`.

### Name

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The name of the revenue signal definition.

### OutputSchema

**Type:** textarea

**Properties:** Create, Update

**Description:** The JSON schema describing the structure of the provider’s output.

### ProviderApexClassId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the Apex class that computes the signal, required when Provider Type is External.

This field is a relationship field.

**Relationship Name:** ProviderApexClass

**Refers To:** ApexClass

### ProviderType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the platform or integration mechanism that computes the revenue signal.

Possible values are:

-   `Data Cloud`—Data 360
-   `External`
-   `Internal`

The default value is `Internal`.

### SignalExpirationTime

**Type:** double

**Properties:** Create, Filter, Sort, Update

**Description:** The duration in minutes that a computed signal remains valid. If blank, the framework default applies.

### TargetObject

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The object associated with the revenue signal definition.

Possible values are:

-   `Account`
-   `Asset`
-   `Contract`
-   `Order`
-   `Product2`
