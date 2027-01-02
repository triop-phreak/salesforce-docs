---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88b75d3ee64e35b193bc698ed9867c13d71fb5fae2756bce23aeaa3a1d414f69
title: Handle Errors Without Leaking Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-handle-errors-without-leaking-information.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-handle-errors-without-leaking-information.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af338ee8a183d5f1acd77b6b03979e45c39fc61d1c1f1da67030699479a80b15
products:
  - AppExchange
---

# Handle Errors Without Leaking Information

Errors from your connector reach Flow Builder users and downstream consumers. Sanitize error output so it doesn't expose implementation details or raw upstream responses.

## Don't Propagate Raw Upstream Error Bodies

The connector framework can return the upstream API's raw error body to Flow Builder. The body can contain stack traces, internal hostnames, and account IDs. The same path can become a data-smuggling channel: a crafted upstream error body passes through to Flow variables, where downstream consumers can capture it.

**Do:** Return a generic error message and a correlation ID for log lookup.

**Don't:** Pass response.error.value.body or response.error.value.body.^raw to the error output.


## Example
**Vulnerable**

```nolang
if (response.success is false and response.error.value.body?)
  (error:
    if (isEmpty(response.error.value.body.^raw))
      write(response.error.value.body, "application/dw") as String
    else
      response.error.value.body.^raw as String)
```

**Secure**

Apply the principle: return only a generic message and a correlation ID for log lookup.

```nolang
if (response.success is false and (response.error.value.body? default false))
{
error: "upstream-failed",
correlationId: (vars.correlationId default attributes.headers."x-correlation-id") default ""
}
else
response.payload
```

## Strip Implementation Details from Error Messages

DataWeave's default error messages expose internal type names, field names, and stack details. Users see these details when a connector operation fails in Flow.

**Do:** Return a stable, generic error code or message.

**Don't:** Pass result.error or coercion errors directly into the response.


## Example
**Vulnerable**

```nolang
var result = try(() -> payload.amount as Number)
---
if (result.success) result.result else { error: result.error }
```

**Secure**

```nolang
var result = try(() -> payload.amount as Number)
---
if (result.success) result.result else { error: "invalid-amount" }
```

