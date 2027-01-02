---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8220ad39dc533602906e39fd9caefdfaab0799872f8632793e62924c3c24b6f8
title: Custom Address Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/caf-dev/guides/caf/caf-dev-guide.md
canonical_url: https://developer.salesforce.com/docs/platform/caf-dev/guide/caf-dev-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b04b4f761d5bc076c1518562d8aca70aa9286254a26fb5b4a9f25e51c1103483
products:
  - Salesforce Platform
---

# Custom Address Fields

Use the Address field type to create custom fields that store address data in a structured compound data type. Compound fields are an abstraction that can simplify application code that handles the values, leading to more concise, understandable code. With Custom Address Fields, custom addresses are accessible as a single, structured field, or as individual component fields.

|Required Editions|
|-----------------|
|Available in: all editions|

**note:** Before you enable custom address fields, review the [Custom Address Fields Requirements and Limitations](https://developer.salesforce.com/docs/platform/caf-dev/guide/caf-dev-limitations.md). To discuss the feature and ask questions, join the [Custom Address Fields Discussion](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000H3KISA0) group on the Trailblazer Community.

Address compound fields are delivered for standard fields on standard objects. Now with Custom Address Fields, custom fields can mirror the standard address field behavior. End users can add and retrieve address data via these custom Address fields on standard and custom objects. Users can edit the custom address field data in records and view custom address data in list views and reports.

**note:** For custom compound fields, each component counts as one custom field toward your org’s allocations. Thus each custom address field counts as nine custom fields: one each for street, city, postal code, country code, state code, geocode accuracy level, longitude, and latitude, plus one for internal use. For more information on the allocations for your org, see [Salesforce Features and Edition Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_general.htm&type=5) in Salesforce Help.

