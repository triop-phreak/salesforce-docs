---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46ca68d50574eed723ff349f7d56bb40974b5928144b61c5cccb5b6352b42908
title: AnalyticsDatasetDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-api-objects-analyticsdatasetdefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-api-objects-analyticsdatasetdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60f98af606e57c09bffa2d502f61d3fee7c7348926c750b71ff1504ec7e11d56
products:
  - Loyalty Management
---

# AnalyticsDatasetDefinition

Represents the datasets used for analytics, such as those in CRM Analytics and Tableau. This object is available in API version 65.0 and later. 

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DatasetCategory

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The type of metric that the dataset is designed to support.

Possible values are:

-   `PromotionsByMembers`—Members
-   `PromotionsByRevenue`—Revenue
-   `PromotionsByTransactions`—Transaction Journals

The default value is `PromotionsByRevenue`.

### DatasetName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The name of the dataset.

### DeveloperName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The developer name of the dataset.

### Language

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The language of the dataset.

### MasterLabel

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The label of the dataset.

### NamespacePrefix

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `NAMESPACE_PREFIX__COMPONENT_NAME`notation.

The namespace prefix can have one of the following values:

-   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
-   In organizations that aren’t Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

### UsageCategory

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The category of usage that uniquely identifies an agent topic.

Possible values are:

-   `PromotionPerformanceInsights`

The default value is `PromotionPerformanceInsights`.

