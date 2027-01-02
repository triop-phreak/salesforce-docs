---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d636a86f0cfab6a494eedb14df03c47ad634b985811c3750279afd1d2ef28da
title: Filter Response Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-filter-response-data.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-filter-response-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de153f7c1b665a22fd11c80cf2bf6650f40547668c2e04484743ee5b47feaad5
products:
  - AppExchange
---

# Filter Response Data

Return only the data that Flow needs. When you return more data than necessary, you expose internal fields and sensitive data to every Flow that uses your connector.

## Return Only the Fields That Flow Needs

When you return the entire upstream payload, you expose internal fields, admin-only fields, and PII that Flow doesn't need. Flow Builder users and downstream consumers receive every field that your connector returns.

**Do:** Explicitly list the fields that each operation returns.

**Don't:** Return payload or payload.records without filtering.


## Example
**Vulnerable**

```nolang
payload
```

**Secure**

```nolang
{ id: payload.id, email: payload.email, displayName: payload.displayName }
```

## Don't Copy All Object Fields

When you map an upstream object with ($), you copy every field, including hidden, admin, and internal fields that the partner didn't intend to expose.

**Do:** List each field explicitly in the mapping.

**Don't:** Use map ($) or mapObject ($) to copy whole objects.


## Example
**Vulnerable**

```nolang
payload.users map ($)
```

**Secure**

```nolang
payload.users map ((u) -> { id: u.id, name: u.name, email: u.email })
```

## Don't Echo Internal Metadata Selectors

DataWeave's metadata selectors, such as .^class and .^encoding, expose internal Java class names and encoding details. When you echo these selectors into a response, you leak implementation details to Flow Builder and downstream consumers.

**Do:** Strip metadata selectors before you return a response.

**Don't:** Include .^class, .^encoding, or other metadata selectors in your output shape.


## Example
**Vulnerable**

```nolang
{ type: payload.^class, enc: payload.^encoding }
```

**Secure**

```nolang
{ status: "ok" }
```

## Annotate Sensitive Fields

When your connector returns sensitive data, downstream consumers (Flow Builder, Data 360, and the customer's flow) handle masking. Your connector's job is to identify which fields are sensitive so that consumers can mask them correctly. If you mask values in DataWeave, handle complex-valued fields explicitly. The mask() function replaces only scalar values. It leaves fields with object or array values unchanged.

**Do:** Annotate sensitive fields with @Sensitive or @PII so downstream consumers can apply appropriate masking.

**Don't:** Rely on mask() alone for fields whose values are objects or arrays.


## Example
**Vulnerable**

```nolang
payload mask field("credentials") with "*****"
```

**Secure**

```nolang
payload update {
  case c at .credentials ->
    if (c is Object) { token: "*****", expiry: c.expiry } else "*****"
}
```

