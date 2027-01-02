---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cb2f895b7e8ab4d31e3a539f2bc02fb96d1caafe8071312499d652238008a1f8
title: Performing an HTTP Call
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/pdk/latest/policies-pdk-configure-features-http-request.md
canonical_url: https://docs.mulesoft.com/pdk/latest/policies-pdk-configure-features-http-request
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 774874ce542c50690e22eb3f8e1a2f488419a7f9d81ff208769a4f0e506e9a18
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.11"
latest: true
---
---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.11
is-latest-version: true
---

# Performing an HTTP Call

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] To view an example policy project that makes HTTP calls, see
> [Simple OAuth 2.0 Validation Policy Example](https://github.com/mulesoft/pdk-custom-policy-examples/blob/1.11.0/simple-oauth-2-validation/README.md).

To interact with external services, a policy can use HTTP calls. You can only make HTTP calls from
the request filter or the response filter.

## Define the HTTP Service

Define your service as a parameter in your schema definition to make HTTP requests. To learn more
about defining parameters, see
[Defining a Policy Schema Definition](https://docs.mulesoft.com/pdk/latest/policies-pdk-create-schema-definition)

The following code snippet provides an example schema definition for an external service:

```yaml
properties:
  externalService:
    type: string
    format: service
  endpointPath:
    type: string
```

In the policy’s Rust source code, you can access the defined external service in the `Config`
struct. To perform requests, call the HTTP client in your policy, for example:

```rust
let response = client
    .request(&config.external_service)
    .path(&config.endpoint_path)
    .headers(vec![("Content-Type", "application/json")])
    .body(r#"{"key": "value"}"#.as_bytes())
    .put().await?;
```

## Inject the HTTP Client Parameters to Enable Requests

To perform an HTTP call, either inject the `HTTPClient` into the `[entrypoint]` function or the
wrapper functions:

- To enable requests in the request and response filters, inject the client parameter into the
  `#[entrypoint]` function:

  ```Rust
  #[entrypoint]
  async fn configure(launcher: Launcher, Configuration(bytes): Configuration, client: HttpClient) -> Result<()> {
      let config: Config = serde_json::from_slice(&bytes).unwrap();

      // Both request and the response handlers will use the client
      let filter = on_request(|request_state| request_filter(request_state, &config, &client))
          .on_response(|response_state, request_data| {
              response_filter(response_state, request_data, &config, &client)
          });

      launcher.launch(filter).await?;
      Ok(())
  }
  ```

- To enable requests only in the request or the response, inject the client parameters either in the
  `on_request` or `on_response` wrapper functions:

  ```Rust
  // Handler with the logic for incoming requests
  ​​async fn request_filter(state: RequestState, conf: &Config, client: HttpClient) {
   ...
  }

  #[entrypoint]
  async fn configure(launcher: Launcher, Configuration(bytes): Configuration) -> Result<()> {
      let config: Config = serde_json::from_slice(&bytes).unwrap();

      // For incoming request events, using the on_request wrapper, inject the client and pass it to the request_filter handler
      launcher
          .launch(on_request(|request, client| {
              request_filter(request, &config, client)
          }))
          .await?;
      Ok(())
  }
  ```

## See Also

- [Implementing Your Custom Policy Features in Rust](https://docs.mulesoft.com/pdk/latest/policies-pdk-configure-features)
