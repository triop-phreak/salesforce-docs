---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 66cc667926249b6be95ea0c274a14993a74983534e5629e7a50dd6e15ab18693
title: Linux サービスのトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-troubleshoot-linux-services.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-linux-services
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 40d0315c1f5d1a6a0a8b321256a1433541d443f5718385b79f5bd3f2f399fa9f
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# Linux サービスのトラブルシューティング

以下のトピックでは、サービスの問題の考えられる原因とトラブルシューティング方法について説明します。

- [Flex Gateway サービスが実行できない](#flex-gateway-service-failed-to-run)
- [その他のサービスが実行できない](#other-services-failed-to-run)

## [](#flex-gateway-service-failed-to-run)Flex Gateway サービスが実行できない

`systemctl list-units flex-gateway*`​ コマンドの実行後、​`flex-gateway.service`​ の状況に ​`failed`​ と表示されます。

### [](#診断)診断

サービスの問題を診断するには、次のコマンドを実行します。

```ssh
journalctl -u flex-gateway
```

#### [](#エラー-1-panic-could-not-read-platform-configuration-パニック-プラットフォーム設定を読み込めませんでした)エラー 1: 「Panic: could not read platform configuration (パニック: プラットフォーム設定を読み込めませんでした)」

`journalctl`​ コマンドの出力には次の行が含まれます。

```ssh
flex-agent[3253]: panic: could not read platform configuration: open : no such file or directory
```

この問題は、登録時に作成されたファイルに対して ​`chmod`​ を実行することで解決できます。

## [](#other-services-failed-to-run)その他のサービスが実行できない

該当のエラーが表示されない場合、Flex Gateway を再起動します。

```ssh
sudo ldconfig
sudo systemctl restart flex-gateway
```