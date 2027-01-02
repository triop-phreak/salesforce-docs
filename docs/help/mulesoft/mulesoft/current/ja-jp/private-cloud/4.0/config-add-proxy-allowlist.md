---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ccf54494e19438420ade7dc11e11482c8ddb7ba81fb2854e9d6207241486397e
title: API プラットフォームプロキシのアドレスの許可
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/config-add-proxy-allowlist.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/config-add-proxy-allowlist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5d943e7043839562774887104ca12ff3d09ce8dcd519f0e6175de01e11bedff7
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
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

- [Anypoint Platform PCE の管理](https://docs.mulesoft.com/jp/private-cloud/4.0/operating-about)