---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 574523e8f00209982704a2ca6cb27c5c4b0812d32bcc9b12ae8ec60abc14aeb2
title: 自己管理型 Kubernetes の Runtime Fabric のアンインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/uninstall-self.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/uninstall-self
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a3c2ca9b1e751e8d03110ff9748c9ddbcc5c43f282bb610d6d57297158ca86c8
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# 自己管理型 Kubernetes の Runtime Fabric のアンインストール

インストール方法に応じて、Runtime Fabric コマンドラインツール (​`rtfctl`​) または Helm を使用して Runtime Fabric をアンインストールできます。

## [](#rtfctl-を使用して-runtime-fabric-をアンインストールする)rtfctl を使用して Runtime Fabric をアンインストールする

`rtfctl`​ を使用して自己管理型 Kubernetes 上の Runtime Fabric をアンインストールする手順は次のとおりです。

1. Runtime Manager を使用して、Runtime Fabric でデプロイされたすべての Mule アプリケーションと API ゲートウェイを削除します。
2. 関連するすべての環境で、すべてのアプリケーションを削除したことを確認します。
3. Runtime Manager を使用して、Runtime Fabric を削除します。
4. `rtfctl uninstall`​ コマンドを実行して、Kubernetes クラスターから Runtime Fabric サービスをアンインストールします。
5. `rtfctl uninstall --confirm`​ コマンドを実行して、アンインストール操作を確認します。
6. アンインストールコマンドが終了したら、クラスターで Runtime Fabric アプリケーションまたはサービスが実行されていないことを確認します。

## [](#helm-を使用して-runtime-fabric-をアンインストールする)Helm を使用して Runtime Fabric をアンインストールする

Helm を使用して自己管理型 Kubernetes 上の Runtime Fabric をアンインストールする手順は次のとおりです。

1. Runtime Manager を使用して、Runtime Fabric でデプロイされたすべての Mule アプリケーションと API ゲートウェイを削除します。
2. 関連するすべての環境で、すべてのアプリケーションを削除したことを確認します。
3. Runtime Manager を使用して、Runtime Fabric を削除します。
4. 次のコマンドを実行します。
    
    helm uninstall runtime-fabric -n rtf

インストールプロセス中のエラー (例: インストールが正常に完了しなかった) によってアンインストールが必要になった場合は、次のコマンドを実行します。

+

helm uninstall runtime-fabric -n rtf --no-hooks