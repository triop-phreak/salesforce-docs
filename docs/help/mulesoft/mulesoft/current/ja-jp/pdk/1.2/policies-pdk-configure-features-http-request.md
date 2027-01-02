---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a03a25ae9cbfd2c5b913f3e2bb23419fa8bfd16b481a180b163e0ccaefd6a3ea
title: HTTP コールの実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/pdk/1.2/policies-pdk-configure-features-http-request.md
canonical_url: https://docs.mulesoft.com/jp/pdk/1.2/policies-pdk-configure-features-http-request
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 850807888646f0e2adc1438a21ca52f0350ba8666ef130264eac77a750cfd7f5
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.2"
latest: false
---
# HTTP コールの実行

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">HTTP コールを実行するポリシープロジェクトの例は、 <a href="https://github.com/mulesoft/pdk-custom-policy-examples/blob/1.2.0/simple-oauth-2-validation/README.md" target="_blank" rel="noopener">「Simple OAuth 2.0 Validation Policy Example (簡単な OAuth 2.0 検証ポリシーの例)」</a>​を参照してください。</td></tr></tbody></table>

外部サービスとやりとりするために、ポリシーで HTTP コールを使用できます。HTTP コールは、要求検索条件または応答検索条件からのみ実行できます。

## [](#http-サービスの定義)HTTP サービスの定義

HTTP 要求を実行するには、スキーマ定義のパラメーターとしてサービスを定義します。パラメーターの定義の詳細については、[policy-pdk-create-schema-definition.adoc](#policy-pdk-create-schema-definition.adoc)を参照してください。

外部サービスのスキーマを定義するコードスニペットの例を示します。

```yaml
properties:
      externalService:
          type: string
          format: service
      endpointPath:
          type: string
```

ポリシーの Rust ソースコードでは、​`Config`​ 構造体で定義された外部サービスにアクセスできます。要求を実行するには、ポリシーで HTTP クライアントをコールします。例:

```rust
let response = client
    .request(&config.external_service)
    .path(&config.endpoint_path)
    .headers(vec![("Content-Type", "application/json")])
    .body(r#"{"key": "value"}"#.as_bytes())
    .put().await?;
```

## [](#要求の有効化するための-http-クライアントパラメーターの挿入)要求の有効化するための HTTP クライアントパラメーターの挿入

HTTP コールを実行するには、​`[entrypoint]`​ 関数またはラッパー関数に ​`HTTPClient`​ を挿入します。

- 要求検索条件と応答検索条件で要求を有効にするには、クライアントパラメーターを ​`#[entrypoint]`​ 関数に挿入します。
    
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
- 要求または応答でのみ要求を有効にするには、クライアントパラメーターを ​`on_request`​ または ​`on_response`​ ラッパー関数に挿入します。
    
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

## [](#関連情報)関連情報

- [Rust でのカスタムポリシー機能の実装](https://docs.mulesoft.com/jp/pdk/1.2/policies-pdk-configure-features)