---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 420dda6192f61a157fbba702918f90f9f573d457548ae2dbaf36f20a5ec5c110
title: DateTime Property
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/custom-interface-template-configuration/properties/datetime.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/datetime.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2d88377d263d8834de247d12f7441e00a8ddf2a99749e8332fb102aac93b4ba
products:
  - Salesforce Personalization
---
# DateTime Property

## Date Picker

A date picker input.

```typescript
dateProperty: DateTime;
```

![Date Picker](https://developer.salesforce.com/media/interface-template-configuration/DateTime.png)

The value returned from the selection is structured as an object with a single `dateTime` property. The property is an array of strings representing the date and time in ISO 8601 format (for example, 2019-10-08T16:00:00.000Z).

The object structure is as follows:

```typescript
{
    dateTime: string[]
}
```

**note:** Even if the `DateTime` picker only intends to return a single date, it still returns an array.

---

## Date Range

The picker can be configured to return a range using the `@range` decorator.

```typescript
@range(true)
dateProperty: DateTime;
```

In this case, the returned array value has the start of the range in the 0 index of the array, and the end of the range in the 1 index.
