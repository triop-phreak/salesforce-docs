---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4729a8e59f2f266d44e4bca7d242490f97cdf84f562aadd0d63a5d061b6b6408
title: apex get compile-status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/apex/cli_reference_apex_get_compile-status.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_get_compile-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 792fceb3d8ad31e9b992afdbc75493f87cf0a46608f770241335244d272380ff
products:
  - Salesforce Platform
---


# apex get compile-status

Fetches the compilation status for Apex classes that are currently invalid or have compilation warnings.

## Description for apex get compile-status

Return compile results for only Apex classes and triggers with validation errors or warnings, instead of recompiling the entire org.

Apex compile results are available in API version 68.0 and later. If no Apex compiler issues are found, the command displays a message stating that no results were found.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for apex get compile-status

Fetch invalid Apex classes or classes that have compilation warnings for a target org:

```shell
sf apex get compile-status --target-org me@my.org
```


