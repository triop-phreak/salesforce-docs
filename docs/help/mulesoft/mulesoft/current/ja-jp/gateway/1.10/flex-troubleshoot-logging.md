---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f6b549383b69ebf47236fd19e74d9ed3e8c65c699995c98a4009423579ccd82a
title: 自己管理ゲートウェイのログの問題のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-troubleshoot-logging.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-logging
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8a2f327cbff2f4324c5f163e27b00a90201140c342e16119eb8da5da36636495
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 自己管理ゲートウェイのログの問題のトラブルシューティング

Anypoint Flex Gateway のログを設定しているときに、正しくないディレクトリ権限などによるログの問題が発生することがあります。以下のトピックでは、ログの問題の考えられる原因とトラブルシューティング方法について説明します。

- [ログがサードパーティログサービスに表示されない](#third-party-service)
- [VM での動作中にログが表示されない](#incorrect-permissions)

## [](#third-party-service)ログがサードパーティログサービスに表示されない

ログ設定 YAML ファイルを適用すると、数分以内にログが表示され始めます。ログがサードパーティログサービスに表示されない場合は、次の手順を実行してください。

1. サードパーティサービスが実行されていることを確認します。
2. サービスが実行されている場合は、ランタイムログで設定エラーがないか確認します。
    
    [標準出力ログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-view-logs). Additionally, for Flex Gateways running in Connected Mode, you can [view runtime logs in Runtime Manager](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager)​ の手順に従い、接続モードとローカルモードのどちらで実行されている Flex Gateway のランタイムログでも表示できます。
    
    潜在的な設定エラーは、次のように表示されます。
    
    \[flex-gateway-fluent\] \[2023/09/07 20:17:49\] \[error\] \[output:http:http.1\] hzk83039.live.dynatrace.com:443, HTTP status=401
    \[flex-gateway-fluent\] {"error":{"code":401,"message":"Missing authorization parameter."}}
    \[flex-gateway-fluent\] \[2023/09/07 20:17:49\] \[ warn\] \[engine\] failed to flush chunk '20-1694117863.683606251.flb', retry in 7 seconds: task\_id=2, input=emitter\_for\_rewrite\_tag.11 > output=http.1 (out\_id=1)
3. 設定エラーがランタイムログに表示されているかどうかに関係なく、/var/tmp/mulesoft/flex-gateway/fluent-bit.conf ファイルを参照して設定値が正しいことを確認してください。

## [](#incorrect-permissions)VM での動作中にログが表示されない

アクセスログポリシーで対象ログディレクトリを指定した後で、ログファイルが表示されません。ログディレクトリの例は ​`/var/log`​ などです。

### [](#原因)原因

ログ出力ディレクトリに ​`write`​ 権限が付与されていません。

### [](#解決策)解決策

この問題を解決するには、出力ディレクトリに ​`write`​ 権限を付与する必要があります。