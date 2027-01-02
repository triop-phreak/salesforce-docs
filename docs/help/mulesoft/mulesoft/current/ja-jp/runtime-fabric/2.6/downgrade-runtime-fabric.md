---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8bd049e5e5c33c31a7cede2f0e3528bb21a10b9caf9999896ce776bda3b776d0
title: Runtime Fabric バージョンのダウングレード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/downgrade-runtime-fabric.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/downgrade-runtime-fabric
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4f3366bdbe1b5b7a1ecefd5ff06da0dd8bf9a9a621b50ab915df20d1f6824def
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# Runtime Fabric バージョンのダウングレード

Runtime Fabric バージョン 2.6.x をダウングレードする必要がある場合、Runtime Fabric を下位バージョンにパッチ適用することで、バージョンをダウングレードする必要があります。

- RTFCTL
- Helm

`rtfctl`​ を使用してインストールされた Runtime Fabric の場合、次の PATCH 要求を使用してダウングレードするエージェントバージョンを指定します。

curl -X PATCH -H 'Authorization: Bearer xxx' -H 'Content-Type: application/json;charset=UTF-8' -H 'Accept: application/json, text/plain, \*/\*' \\
https://anypoint.mulesoft.com/runtimefabric/api/organizations/<org id>/fabrics/<rtf id> --data-binary '{"version":"x.x.x"}'

Helm を使用してインストールされた Runtime Fabric の場合、次の Helm コマンドを使用します。

helm upgrade --install runtime-fabric rtf/rtf-agent -f values.yaml -n <rtf-namespace> --version x.x.x

AM ログ転送を使用している場合、次のステップを追加で実行する必要があります。

1. 次の API をコールして daemon-set ログ転送を有効にします (ベアラートークンが必要です)。
    
    curl -X PATCH -H 'Authorization: Bearer <bearer-token-here>' -H 'Content-Type: application/json;charset=UTF-8' -H 'Accept: application/json, text/plain, \*/\*' \\
    https://anypoint.mulesoft.com/runtimefabric/api/organizations/<orgId>/fabrics/<fabricId>/logforwarding/appScoped?enabled=false
2. 必要に応じて、am-log-forwarder の daemon-set が稼働中でない場合は、次のいずれかのオプションを使用してサービスを開始します。
    
    - Anypoint Monitoring UI (​**RuntimeFabrics -→ Fabric -→ LogForwarding**​) で、​**\[Show logs in Anypoint Monitoring (Anypoint Monitoring でログを表示する)\]**​ をオンにします。
    - または API 要求を送信します。
    
    curl -X PATCH -H 'Authorization: Bearer <bearer-token-here>' -H 'Content-Type: application/json;charset=UTF-8' -H 'Accept: application/json, text/plain, \*/\*' \\
    https://anypoint.mulesoft.com/runtimefabric/api/organizations/<orgId>/fabrics/<fabricId>/logforwarding -d '{"anypointMonitoring": true}'

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Runtime Fabric エージェントバージョンが 2.6.x であるときに再デプロイされた Mule アプリケーションは、ダウングレードされた rtf-agent バージョンに応じてリソース割り当てを減らすために再デプロイする必要があります。</td></tr></tbody></table>