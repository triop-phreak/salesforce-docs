---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88ee084849cda2622289d03bf1d93ec32fb4481f7fdcf18df7a9d4d7a2bc1632
title: Call External Services in Code Extension Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/function/use-external-callout-in-custom-function.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-function.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f6cef534a976fa3488897593f995c5a93c202a665fcafb3d91824903966ddca
products:
  - Data 360
---
# Call External Services in Code Extension Functions

Call an external HTTPS service from your code extension function through a named credential. Use this capability when your chunking or classification logic depends on an external API. For example, send each chunk to a third-party service for classification and attach the result as a citation.

| Edition Table                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

## Prerequisites

- Set up Salesforce CLI, the Code Extension plugin, and the Python SDK. See [Set Up Salesforce CLI for Custom Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-sdk-for-functions.md).
- Initialize a function package. See [Write a Custom Chunking Function](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/write-custom-chunking-function.md).
- Set up a named credential with a named principal that the code extension can use. See [Set Up Named Credentials for Code Extension Callouts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/set-up-external-callouts.md).

## Call an External Service from Your Function

In `payload/entrypoint.py`, use `HTTPRequestBuilder` to build the request and send it with `runtime.named_credential.request()` from `function(request, runtime)`. Format the request body as required by the external service. The function receives the response body as a string and parses it.

```python
import json

from datacustomcode.named_credential.types.http_method import HTTPMethod
from datacustomcode.named_credential.types.http_request_builder import (
    HTTPRequestBuilder,
)

CALLOUT_URL = "callout:My_External_API"  # callout:<NAMED_CREDENTIAL_API_NAME>[/<PATH>]

request = (
    HTTPRequestBuilder()
    .set_url(CALLOUT_URL)
    .set_method(HTTPMethod.POST)
    .set_headers({"Content-Type": "application/json"})
    .set_response_timeout_seconds(60)  # Optional timeout for each callout, in seconds.
    .build()
)

response = runtime.named_credential.request(request, json.dumps(payload))

if response.is_success:
    result = json.loads(response.body)
    # Extract fields that match the external API response schema.
    value = result["value"]
else:
    value = None
```

For a reference implementation, see `example/chunking_with_external_callout/entrypoint.py` in the initialized function package.

## Validate External Callouts Locally

For local validation, use `external_callout_config.json` to provide the authentication settings that the local callout sends with its request. The file can also provide a fallback endpoint. This approach keeps local credentials separate from production configuration. When you create a deployment package, the `external_callout_config.json` file isn't included in the package.

1. Create `external_callout_config.json` in the parent directory of your `payload/` folder. Add one entry per named credential that your function calls.

   ```json
   {
     "credentials": {
       "callout:My_External_API": {
         "auth_type": "Custom",
         "custom_headers": { "X-API-Key": "YOUR_API_KEY" },
         "target_url": "https://api.example.com/v1/resource"
       }
     }
   }
   ```

   The configuration includes these fields:

   - `credentials`: Contains the local callout configurations.
   - `callout:My_External_API`: Replace `My_External_API` with the named credential API name in your `callout:<NAME>` URL.
   - `auth_type`: The authentication type for the local callout.
      Use the same `auth_type` and equivalent authentication settings in local testing that you configure for the named credential in Data 360. The local configuration and the deployed credential are stored separately, but matching their authentication behavior helps you validate the same callout flow. For example, if that external credential uses Custom authentication with an API key header, set `"auth_type": "Custom"` and supply the same header in `custom_headers`.
   - `custom_headers`: Headers that the local callout sends. For custom authentication, include the API key or other headers required by the external service.
   - `target_url` (required when you omit `--target-org` in the `sf data-code-extension function run`): The endpoint for the local callout when you omit a target org. 

   When you specify `--target-org`, the local run first tries to resolve the named credential URL from that org. If successful, it uses that URL. If the lookup fails or the org doesn't provide a URL, the run logs a warning and falls back to `target_url`. If neither source provides a URL, the run fails with `CredentialError`.

   For supported protocols, see [Authentication Protocols for Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_auth_protocols.htm&type=5).

    **note:** For local testing with `OAuth` or `JWT`, provide the token in the local configuration. The local run uses that token instead of retrieving or refreshing one through the named credential.

    **Example**

    This Google API callout configuration uses custom authentication:
    

      ```json
      {
        "credentials": {
          "callout:googleapi": {
            "auth_type": "Custom",
            "custom_headers": {
              "X-Google-Api-Key": "YOUR_GOOGLE_API_KEY"
            },
            "target_url": "https://www.googleapis.com"
          }
        }
      }
      ```

2. Point the CLI at your config file and run local validation against your function entrypoint and test payload. 

    ```bash
    DATACUSTOMCODE_EXTERNAL_CALLOUT_CONFIG=<CONFIG_FILE_PATH> \
      sf data-code-extension function run \
        --entrypoint <ENTRYPOINT_PATH> \
        --test-with <TEST_JSON_PATH> \
        [--target-org <ORG_ALIAS>]
    ```

   - `DATACUSTOMCODE_EXTERNAL_CALLOUT_CONFIG=<CONFIG_FILE_PATH>`: The absolute path to `external_callout_config.json`. This file provides the local callout authentication settings and, when needed, the fallback `target_url`.
   - `--target-org <ORG_ALIAS>` (optional): The alias or username of the org that contains the named credential.

## See Also

- [Set Up External Callouts for Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/set-up-external-callouts.md)
- [Write a Custom Chunking Function](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/write-custom-chunking-function.md)
- [Considerations When Writing Custom Chunking Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/considerations-when-writing-custom-function.md)
- [Call External Services in Code Extension Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/use-external-callout-in-custom-script.md)
- [Use Custom Functions in Data 360](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-function.md)
