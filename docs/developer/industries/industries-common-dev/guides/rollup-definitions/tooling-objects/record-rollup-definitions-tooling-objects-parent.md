---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4e7866e869b12e6b60460fbc54bddf5a0ddbdc0435f62cf14a5acfcbec12b37
title: Record Rollup Definitions Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/tooling-objects/record-rollup-definitions-tooling-objects-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/record-rollup-definitions-tooling-objects-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 919d650c94b16285df4d6678820f5ab5e852f144dba80ed9c03899f1d5d08d15
products:
  - Industry Solutions
---

# Record Rollup Definitions Tooling API Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata.

- **[RecordAggregationDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationdefinition.md)**

  Represents a data aggregation from one object to another object to which it is connected by other objects in the data model. This object is available in API version 59.0 and later.

- **[RecordAggregationJoinCondition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationjoincondition.md)**

  Represents a condition in a join between two record aggregation objects. This object is available in API version 59.0 and later.

- **[RecordAggregationObject](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationobject.md)**

  Represents an object in the record aggegation join sequence. This object is available in API version 59.0 and later.

- **[RecordAggregationObjectFilter](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-recordaggregationobjectfilter.md)**

  Represents a filter that is applied to the records of an object in the record aggregation join sequence. This object is available in API version 60.0 and later.

**See Also**

- [_Developer Guide_: Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)
