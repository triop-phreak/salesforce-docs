---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f8cbd30083a957fd0d4c2971e2ae062f773dd3980d604a2823be8131ac39c7d
title: API プラットフォームプロキシのアドレスの許可
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.1/config-add-proxy-allowlist.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.1/config-add-proxy-allowlist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b0ceeadbb1d52b3ec62da356f902e6f3ccbcca5b89d68f6c66fe90ed5a30945f
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.1"
latest: false
---
# API プラットフォームプロキシのアドレスの許可

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) バージョン 4.0 以降でアドレスを許可する手順は、次のとおりです。

1. api-manager/api-platform-web-env ConfigMap から、次のコマンドを実行して ​`APW_FEATURES_PROXYWHITELIST`​ が ​`true`​ に設定されていることを確認します。

`kubectl get cm -n api-manager api-platform-web-env -o jsonpath={.data.APW_FEATURES_PROXYWHITELIST} true`

1. 応答が ​`true`​ でない場合、次のコマンドを実行して値を ​`true`​ に設定します。

`kubectl patch cm -n api-manager api-platform-web-env -p '{"data":{"APW_FEATURES_PROXYWHITELIST": "true" }}`

1. 次のコマンドを実行して、目的の許可リストルールが含まれる ConfigMap にパッチを適用し、同じ ConfigMap の ​`APW_PROXYWHITELIST_RULES`​ を更新します。

`kubectl patch cm -n api-manager api-platform-web-env -p '{"data":{"APW_PROXYWHITELIST_RULES": ".**\\.somewhere\\.com,.**​\\.somewhereelse\\.com" }}`

前の例では、​`.somewhere.com/`​ および ​`.somewhereelse.com/`​ ドメイン (​`*`​ は DNS 名または URL の任意の部分) に対する要求を許可する方法を示しており、カンマ区切りでルールをリストしています。

1. パッチが正しく適用されていることを確認します。確認したら、次のコマンドを実行して、クラスター内の各ノードで最新の設定が使用されるようにポッドを再作成します。

`kubectl delete pod -n api-manager -l component=api-platform-web`

## [](#関連情報)関連情報

- [Anypoint Platform PCE の管理](https://docs.mulesoft.com/jp/private-cloud/4.1/operating-about)