---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797c6a4e77f8a45039407002a9e5fef3a2dd5fc96d125f2bc7933b44c9c54cec
title: devops request status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/devops/cli_reference_devops_request_status.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_devops_request_status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d50764b7a3d32e72b7fb4f8092e9873dfab9cfae541045dfb523acbd34cf10f
products:
  - Salesforce Platform
---


# devops request status

Get the status of a request.

## Description for devops request status

Returns the current status of a request identified by its request token.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--request-token` | `-i` | **Type:** Value<br>**Required**<br><br>Request token from the promote response. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for devops request status

Get the status of a request:

```shell
sf devops request status --target-org my-devops-org --request-token a0B000000000001
```

