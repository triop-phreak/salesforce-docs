---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c058e458bd6e6e0c63fb57084eda433932a8cf5eaf32041710b84def9a5dca97
title: Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/tooling-objects/criteria-based-search-and-filter-tooling-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/criteria-based-search-and-filter-tooling-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c750a464556462356a3348251f9ff9760a74547c47076d32a45f23603cfe075d
products:
  - Industry Solutions
---

# Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see **[Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)**.

- **[SearchableObjDataSyncInfo](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-searchableobjdatasyncinfo.md)**

  Represents information about the data synchronization for a search object, such as frequency of synchronization, status, and the date and time of the last synchronization. This object is available in API version 58.0 and later.

- **[SearchCriteriaConfiguration](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-searchcriteriaconfiguration.md)**

  Represents the configuration details of searchable field sets such as the group of fields used as the basis for search, aggregation, sort, and result display. This object is available in API version 58.0 and later.

- **[SearchResultActionConfig](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-searchresultactionconfig.md)**

  Represents a collection of fields to set up the actions that a user can perform on results returned by criteria-based search. This object is available in API version 59.0 and later.
