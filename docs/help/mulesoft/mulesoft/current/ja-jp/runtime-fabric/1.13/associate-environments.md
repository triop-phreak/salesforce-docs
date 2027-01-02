---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78ded7231fae796140e6201474c2e26669308826237d11564570c33e602c9c4a
title: ビジネスグループと環境の Runtime Fabric への関連付け
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/associate-environments.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/associate-environments
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c5654a8acbe8cf91b1816c601b835480f4049995d349b9bfece3bff6c6ae61f
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# ビジネスグループと環境の Runtime Fabric への関連付け

アプリケーションまたは API ゲートウェイを Anypoint Runtime Fabric にデプロイする前に、Runtime Fabric を 1 つ以上の Anypoint Platform 環境に関連付ける必要があります。デプロイする環境でこの手順を実行するまで、Mule アプリケーションをデプロイするときに、デプロイメント対象として Runtime Fabric を選択することはできません。

環境を Runtime Fabric に関連付ける手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左サイドバーで、​**\[Runtime Fabric\]**​ セクションを選択します。
3. インストール中に使用された名前に基づいて、Runtime Fabric を選択します。
4. **\[Associated Environments (関連付けられた環境)\]**​ タブから、この Runtime Fabric に関連付ける環境を選択します。
5. **\[Apply (適用)\]**​ をクリックして変更を確認します。

## [](#本番設定)本番設定

本番環境を選択すると、Runtime Fabric が本番設定で動作するように設定されていることを確認するダイアログが表示されます。これには、適切なハードウェア設定、ログ転送、アラート、および考えられる障害モードに関する情報が含まれます。

サポートされない設定で Runtime Fabric が実行されている場合、または Runtime Fabric が本番環境の要件を満たさない場合、次のいずれかのメッセージが表示されます。

- `This Runtime Fabric is not supported for any workloads. Learn more.`
- `This Runtime Fabric is suitable for non-production workloads only. Learn more.`

詳細は、​[「Anypoint Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​を参照してください。

Runtime Fabric で本番アプリケーションを運用およびデプロイする前に、適切な設定が完了している必要があります。

## [](#ビジネスグループ全体で共有する)ビジネスグループ全体で共有する

Runtime Fabric を組織のビジネスグループと共有できます。これにより、他のビジネスグループが 1 つの Runtime Fabric にアプリケーションをデプロイできます。この機能を使用するには、Runtime Fabric が登録されている組織のスコープにビジネスグループが含まれている必要があります。

ビジネスグループ全体で Runtime Fabric を共有する手順は、次のとおりです。

1. Anypoint Platform から ​**\[Runtime Manager\]**​ を選択します。
2. 左サイドバーで、​**\[Runtime Fabric\]**​ タブを選択します。
3. 管理する Runtime Fabric を選択します。
4. **\[Associated Environments (関連付けられた環境)\]**​ タブで、​**\[Add business group (ビジネスグループを追加)\]**​ をクリックします。
5. この Runtime Fabric と共有するビジネスグループを選択します。
    
    ビジネスグループの環境のリストが表示されます。
6. この Runtime Fabric に関連付けるビジネスグループの環境を選択します。
7. **\[Apply (適用)\]**​ をクリックして変更を確認します。

## [](#関連情報)関連情報

- [Runtime Fabric へのインバウンドトラフィックの有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)
- [Anypoint Runtime Fabric でのログ転送の設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)
- [Anypoint Runtime Fabric でのアラートの設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)