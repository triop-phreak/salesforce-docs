---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f33fc2c01f0554bb7edd81712847042deb89014788f17ae0be04f01e3369ab08
title: Call External Services in Code Extension Scripts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-code-ext/guides/use-external-callout-in-custom-script.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-external-callout-in-custom-script.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3a9fa2f8e631e12f5055ac157db4581c6479d346c8de2e25883d81552634ccc
products:
  - Data 360
---
# Call External Services in Code Extension Scripts

Call an external HTTPS service from your code extension script through a named credential. Use this capability to enrich, validate, or look up data with a third-party API during a batch data transform.

| Edition Table |
| :---- |
| Available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm&type=5). |

| Permission Sets Needed |  |
| :---- | :---- |
| To call external services from custom scripts: | Permission set: Data Cloud Architect  |

## Prerequisites

- Set up Salesforce CLI, the Code Extension plugin, and the Python SDK. See [Set Up Salesforce CLI for Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-sdk.md).
- Initialize a script package. See [Write and Validate Custom Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/author-custom-script.md).
- Set up a named credential with a named principal that code extension can use. See [Set Up Named Credentials for Code Extension Callouts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.md).

## Build a Callout Request

Build the request once with `HTTPRequestBuilder`, then reuse it for every callout through that named credential. The URL, method, and headers apply to every call built from this template. Only the request body varies per call.

```python
from datacustomcode.client import Client, named_credential_request_col
from datacustomcode.named_credential.types.http_method import HTTPMethod
from datacustomcode.named_credential.types.http_request_builder import (
    HTTPRequestBuilder,
)

request = (
    HTTPRequestBuilder()
    .set_url("callout:My_External_API")   # callout:<NAMED_CREDENTIAL_API_NAME>[/<PATH>]
    .set_method(HTTPMethod.POST)
    .set_headers({"Content-Type": "application/json"})
    .set_response_timeout_seconds(60)     # Optional timeout for each callout, in seconds.
    .build()
)
```

Code extension supports two ways to dispatch this request.

- Use the driver for a one-time lookup or a shared value that doesn't vary by row.
- Use `named_credential_request_col()` when each DataFrame row needs a request. Each row counts as one request against the external callout limit. See [Code Extension Callout Limits](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/considerations-when-writing-custom-code.md).

## Make a Single Callout on the Driver

Use `client.named_credential_request()` for a one-time lookup or a shared value that you reuse across the job. For example, use it for a reference value that every row needs but that doesn't vary per row. The call runs once on the driver and returns an `HTTPResponse` with `.status_code`, `.body`, `.headers`, and `.is_success`.

```python
import json

response = client.named_credential_request(request, body=json.dumps(payload))

if response.is_success:
    result = json.loads(response.body)
    # Extract fields that match the external API response schema.
    value = result["value"]
else:
    value = ""
```

## Make a Callout for Each Record

Use `named_credential_request_col()` when the callout depends on each row's data. For example, use it to enrich every record against an external API. This built-in user-defined function (UDF) sends one callout for each row in your `DataFrame`.

```python
from pyspark.sql.functions import col, get_json_object

df = df.withColumn(
    "_callout",
    named_credential_request_col(request, body=body_col),
)

summary = get_json_object(
    col("_callout")["response"]["body"],
    "$.value",
)
```

`named_credential_request_col()` returns a struct column:

```text
{status, response: {status_code, body, headers}, error_code, error_message}
```

- When the external service returns an HTTP response, `status` is `"SUCCESS"` because the callout received a response. The service can still return an error; check `response.status_code` to determine the HTTP result. In the example above, `summary` is `null` if the response body doesn't contain a `value` field.
- If the callout can't receive an HTTP response, such as when the request times out, `status` is `"ERROR"`. The row remains in the DataFrame, and the job continues.

Check the callout status and HTTP status code before using extracted values because not every row has a usable response.

For a reference implementation, see `examples/external_callout/entrypoint.py` in the initialized script package.

## Validate External Callouts Locally

For local validation, use `external_callout_config.json` to provide the authentication settings to include in local callout requests. The file can also provide a fallback endpoint. This approach keeps local credentials separate from production configuration. When you create a deployment package, the `external_callout_config.json` file isn't included in the package.

1. Create `external_callout_config.json` in the parent directory of your `payload/` folder. Add one entry for each callout that your script makes.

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
   - `auth_type`: The authentication type for the local callout. In local testing, set `auth_type` to match the named credential in Data 360, and provide equivalent authentication settings. The local configuration and the deployed credential are stored separately, but matching their authentication behavior helps you validate the same callout flow. For example, if that external credential uses Custom authentication with an API key header, set `"auth_type": "Custom"` and supply the same header in `custom_headers`.
   - `custom_headers`: Headers that the local callout sends. For custom authentication, include the API key or other headers required by the external service.
   - `target_url` (optional): A fallback endpoint for the local callout.

     The local run first tries to resolve the named credential URL from the target org specified with `--target-org` in the `sf data-code-extension script run` command. If the org provides a callout URL, the callout uses that URL. If the lookup fails or the org doesn't provide a URL, the local run logs a warning and uses `target_url` from `external_callout_config.json`. If neither source provides a URL, the run fails with `CredentialError`.

   For supported protocols, see [Authentication Protocols for Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_auth_protocols.htm&type=5).

   **note:** For local testing with `OAuth` or `Jwt`, provide the token directly in `external_callout_config.json`; the local run doesn't acquire or refresh tokens. At runtime, the named credential acquires the token.

   **Example**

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

2. Copy `entrypoint.py` into your `payload/` folder, or point `--entrypoint` to its location. Set the `DATACUSTOMCODE_EXTERNAL_CALLOUT_CONFIG` environment variable to the configuration file and run the script locally.

   ```sh
   DATACUSTOMCODE_EXTERNAL_CALLOUT_CONFIG=/absolute/path/to/external_callout_config.json \
     sf data-code-extension script run \
       --entrypoint entrypoint.py \
       --target-org YOUR_ORG_ALIAS
   ```

   - Replace `YOUR_ORG_ALIAS` with the alias for the org that contains the source DLO data.

## Next Step

- [Invoke Code Extension by Creating a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/create-batch-transform.md)

## See Also

- [Set Up Named Credentials for External Callouts in Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/set-up-external-callouts.md)
- [Write and Validate Custom Scripts](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/author-custom-script.md)
- [Considerations When Writing Code Extension](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/considerations-when-writing-custom-code.md)
- [Call External Services in Code Extension Functions](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/function/use-external-callout-in-custom-function.md)
- [Invoke Code Extension by Creating a Batch Data Transform](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/create-batch-transform.md)
