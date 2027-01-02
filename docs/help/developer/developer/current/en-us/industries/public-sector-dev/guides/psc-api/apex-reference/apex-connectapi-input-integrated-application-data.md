---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0c19896640ad8ac1d28c55d10ee2d8e72137d1727a8886268759ddac36de992
title: ConnectApi.IntegratedApplicationDataInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-input-integrated-application-data.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-input-integrated-application-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed8392c3fe53383ef3c99b4b4b39c74d89734640d570173f09998ed84d210735
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationDataInputRepresentation

Holds the information required to create, update, or delete application data records via the Context Service

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`applicationData`|`Object`|The full nested JSON payload representing the application data to be created or updated. Must include businessObjectType on every node.|Optional|68.0|
|`contextInfo`|`ContextInfoInputRepresentation`|Information to identify and hydrate the context (definition, mapping, and input data).|Required|68.0|
|`hydrationRecordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Optional. The Salesforce ID of the root record to hydrate. When provided WITHOUT applicationData, the service loads that record's existing nested tree and returns it as JSON (read). When provided together with applicationData (update of an existing tree), the request is not yet supported. The root node type is derived from the context mapping; the caller never supplies the sObject type.|Optional|68.0|
|`idempotencyKey`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Optional. Caller-supplied unique key (typically a UUID) used to deduplicate retries. If two requests arrive with the same idempotencyKey within the deduplication window, the second is a no-op and returns the result of the first. Strongly recommended for headless callers that may retry on network failure. Iteration 1 accepts this field but does not yet enforce deduplication; full enforcement is planned in a subsequent iteration.|Optional|68.0|

