---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c14acc422275f86d30f2913a2aa19d3aa25838667a7a9d817624c057e3e6fb49
title: Protect Credentials and Sensitive Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-protect-credentials-and-sensitive-data.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-protect-credentials-and-sensitive-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 282dcb1279eb3ac12efb7e929f74bc592bb12226bc4a960b8af2e6073c687db8
products:
  - AppExchange
---

# Protect Credentials and Sensitive Data

Your connector handles sensitive data, including credentials, PII, and secrets. Apply these guidelines to keep that data out of source control, logs, and response payloads.

Your connector handles sensitive data, including:

-   Credentials: API keys, tokens, and passwords
-   PII (personally identifiable information): Personal information such as names, emails, and addresses
-   Secrets: Any value that must remain confidential

This guide uses "credentials" for authentication data and "sensitive data" for all confidential information.

## Don't Hardcode Secrets

Hardcoded API keys, tokens, and passwords ship to every subscriber org and persist in source control.

**Do:** Read credentials from environment variables that your runtime injects, not from hardcoded values in your script.

**Don't:** Inline credential values as DataWeave variables.


## Example
**Vulnerable**

```nolang
var apiKey = "sk_live_123456"
---
{ key: apiKey }
```

**Secure**

```nolang
import * from dw::System
var apiKey = envVar("API_KEY")
---
{ hasKey: apiKey != null }
```

## Don't Log Payloads

DataWeave log() output appears in customer debug logs. Full payloads leak tokens, personally identifiable information (PII), and credentials into every customer's logging backend.

**Do:** Log only specific scalar fields that you've confirmed are safe to expose.

**Don't:** Pass payload or other composite values into log().


## Example
**Vulnerable**

```nolang
log("incoming-payload", payload)
```

**Secure**

```nolang
log("user-event", { userId: payload.userId, action: payload.action })
```

## Don't Expose Environment Variables

The envVar() and envVars() functions return system properties that often hold secrets. When you echo them into a response shape, those secrets leak to Flow Builder and downstream consumers.

**Do:** Use envVar("WHITELISTED_KEY") for narrowly scoped lookups when justified.

**Don't:** Use envVars() or echo system properties into output.


## Example
**Vulnerable**

```nolang
import * from dw::System
---
{ env: envVars() }
```

**Secure**

```nolang
import * from dw::System
---
{ serviceMode: envVar("SERVICE_MODE") }
```

