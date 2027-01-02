---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d680ea14e55d620083c59413e2b3a9d3a66645bc1f9868e2127a441ad54d8cea
title: 自己管理 Flex Gateway のアンインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-gateway-uninstall.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-gateway-uninstall
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 117144991599c04388b3dc42342b56fea6747b86960b087894355e30a62ac5ae
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 自己管理 Flex Gateway のアンインストール

Linux サービスとして実行されている Flex Gateway は、コンテナまたは Kubernetes クラスターでアンインストールできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#linux"><img src="https://docs.mulesoft.com/jp/gateway/1.10/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#docker"><img src="https://docs.mulesoft.com/jp/gateway/1.10/_images/install-docker-logo.png" alt="25%" width="25%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#kubernetes"><img src="https://docs.mulesoft.com/jp/gateway/1.10/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#linux">Linux サービスとして実行されている Flex Gateway のアンインストール</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#docker">Docker コンテナで実行されている Flex Gateway をアンインストールする</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#kubernetes">Kubernetes クラスターで実行されている Flex Gateway をアンインストールする</a></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#linux)Linux サービスとして実行されている Flex Gateway のアンインストール

Flex Gateway は他のパッケージと同じようにアンインストールできます。

```ssh
sudo apt remove -y flex-gateway
```

## [](#docker)Docker コンテナで実行されている Flex Gateway をアンインストールする

Flex Gateway をアンインストールするには、Flex Gateway コンテナを停止して削除します。

1. 実行されているすべてのコンテナをりすとして Flex Gateway コンテナ ID を判断します。
    
    ```ssh
    docker ps
    ```
2. コンテナのリストで、アンインストールする Flex Gateway コンテナに関連付けられたコンテナ ID をメモします。
3. Flex Gateway コンテナを停止します。
    
    ```ssh
    docker stop <container id>
    ```
    
    `<container-id`​ を、停止する Flex Gateway コンテナのコンテナ ID に置き換えます。
4. Flex Gateway コンテナを削除します。
    
    ```ssh
    docker rm <container id>
    ```
    
    `<container-id`​ を、削除する Flex Gateway コンテナのコンテナ ID に置き換えます。このコマンドで、コンテナとその関連付けられたリソースが完全に削除されます。
5. 必要に応じて、Flex Gateway のコンテナイメージを削除します。
    
    ```ssh
    docker rmi mulesoft/flex-gateway
    ```
6. Flex Gateway がアンインストールされたことを確認するには、もう一度 ​`docker ps`​ コマンドを実行します。アンインストールしたコンテナはリストに表示されなくなります。

## [](#kubernetes)Kubernetes クラスターで実行されている Flex Gateway をアンインストールする

Kubernetes クラスターで実行されている Flex Gateway をアンインストールする手順は、次のとおりです。

1. Helm リリースをアンインストールします。次の例では、「my-release」というリリースを削除します。
    
    ```ssh
    helm delete my-release
    ```
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">実行中のリリースに ​<code>my-release</code>​ を更新します。すべてのリリースのリストを表示するには、コマンド ​<code>helm list -A</code>​ を使用します。</td></tr></tbody></table>
2. リリースの名前空間が指定されている場合は削除します。
    
    ```ssh
    kubectl delete namespace gateway
    ```
3. カスタムリソース定義を削除します。
    
    ```ssh
    kubectl delete crds \
         apiinstances.gateway.mulesoft.com \
         configurations.gateway.mulesoft.com \
         extensions.gateway.mulesoft.com \
         policybindings.gateway.mulesoft.com \
         services.gateway.mulesoft.com
    ```