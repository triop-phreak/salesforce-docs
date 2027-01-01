---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d24980fae54125d195d32064805f002bf1705e764b3423936871ab6cda94785
title: Supported Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/user-interface/guides/user-interface/get-started/ui-api-get-started-supported-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-get-started-supported-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 571005308d689e9c0877126f1e1ae686f986df8f26d67031ef19fc2ef8a10769
products:
  - Salesforce Platform
---

# Supported Objects

User Interface API supports all custom objects and external objects and many standard objects.

To get a directory of objects that are supported by the API and accessible to the context user, use the [`/ui-api/object-info`](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getObjectInfoDirectory) resource.

To understand how the API operates on supported objects, let’s look at some examples.

This resource gets object metadata. It operates on any supported object.

```nolang
GET /ui-api/object-info/{objectApiName}
```

This example gets Account metadata.

```nolang
GET /ui-api/object-info/Account
```

This resource gets record data and metadata. It operates on any supported object record.

```nolang
GET /ui-api/record-ui/{recordIds}
```

This example gets data and metadata to display an Opportunity record.

```nolang
GET /ui-api/record-ui/006RM000002XCd1YAG
```

Most User Interface API resources support these objects. Related lists resources support every object supported by User Interface API. The list views and most recently used list views resources support smaller sets of objects. For a list of all supported objects, see [All Supported Objects](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-all-supported-objects.md).

- **[All Supported Objects](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-all-supported-objects.md)**


    User Interface API supports many standard objects as well as all custom and external objects.

- **[List View Supported Objects](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-list-view-supported-objects.md)**


    List views support a subset of the standard objects that User Interface API supports.

- **[Most Recently Used List View Supported Objects](https://developer.salesforce.com/docs/platform/user-interface/guide/ui-api-mru-list-view-supported-objects.md)**


    Most recently used (MRU) list views support a subset of the standard objects that User Interface API supports.

**See Also**

- [Get a Directory of Supported Objects](https://developer.salesforce.com/docs/platform/user-interface/references/user-interface#tag/Records/operation/getObjectInfoDirectory)
