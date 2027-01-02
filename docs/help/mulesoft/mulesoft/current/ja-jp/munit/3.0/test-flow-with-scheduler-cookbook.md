---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c7ce93bf8f0a883ef50e0b954fc444d475565bb9cae1458813a10ce1800a04f
title: スケジューラー提供元を使用したフローのテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/munit/3.0/test-flow-with-scheduler-cookbook.md
canonical_url: https://docs.mulesoft.com/jp/munit/3.0/test-flow-with-scheduler-cookbook
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6a311f503cfe2b5b6f450e0969da11174982b55a6c5bfef767534e330841ee70
description: MuleSoft Documentation Site
products:
  - MUnit
release: "3.0"
latest: false
---
# スケジューラー提供元を使用したフローのテスト

Scheduler コンポーネントによってトリガーされる次のフローをテストし、フローが正しくトリガーされていることを検証するには、次の手順を実行します。

```xml
<flow name="schedulerFlow">
    <scheduler>
        <scheduling-strategy >
            <fixed-frequency frequency="10" timeUnit="SECONDS"/>
        </scheduling-strategy>
    </scheduler>
    <set-payload value="#['test poll']"/>
</flow>
```

1. フロー提供元を有効にします。  
    MUnit ではフロー提供元 (トリガーやリスナーなど) が起動されないので、テスト用にどのフロー提供元を起動するかを設定する必要があります。
    
    次の例では、Scheduler を含むフローを有効にします。
    
    ```xml
    <munit:test name="test-schedulerFlowTest">
        <munit:enable-flow-sources>
            <munit:enable-flow-source value="schedulerFlow"/>
        </munit:enable-flow-sources>
    </munit:test>
    ```
2. Scheduler によってフロー実行がトリガーされることを検証します。  
    フロー内のプロセッサーがトリガーされていることを検証するには、​`munit-tools:verify-call`​ プロセッサーを使用します。
    
    テストしたいタイミングで Scheduler が動作しない場合は、​`until-successful`​ 内部に ​`munit-tools:verify-call`​ をラップして、処理時間を短縮します。
    
    次の例では、テスト中にペイロードが 1 回以上実行されることを 3 回検証します。
    
    ```xml
    <munit:execution>
        <until-successful maxRetries="3" millisBetweenRetries="100">
            <munit-tools:verify-call processor="set-payload" atLeast="1">
                <munit-tools:with-attributes >
                    <munit-tools:with-attribute whereValue="#['test poll']" attributeName="value" />
                </munit-tools:with-attributes>
            </munit-tools:verify-call>
        </until-successful>
    </munit:execution>
    ```

## [](#関連情報)関連情報

- [Enable Flow Sources](https://docs.mulesoft.com/jp/munit/3.0/enable-flow-sources-concept)
- [Verify イベントプロセッサー](https://docs.mulesoft.com/jp/munit/3.0/verify-event-processor)