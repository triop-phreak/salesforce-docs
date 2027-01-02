---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7c2f3e81a28f75f462f799ad838b25bd714b653c7fc947b5cf9a14004e550896
title: アプリケーションデプロイメント用の名前空間の作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/create-custom-namespace.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/create-custom-namespace
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fed570925910416920bdb9c5e4c5f091448086d49585c0537a7e0c4f9070188c
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# アプリケーションデプロイメント用の名前空間の作成

Anypoint Runtime Fabric バージョン 1.12 以降では、アプリケーションデプロイメント用に独自の名前空間を作成できます。

アプリケーションを Anypoint Platform 環境にデプロイすると、Runtime Fabric によって環境の識別子を使用して新しいデフォルトの名前空間が作成されます。ただし、適切な Kubernetes 表示ラベルを使用して名前空間を作成または変更できる場合、Runtime Fabric によってアプリケーションがデフォルトの名前空間ではなくその名前空間にデプロイされます。

## [](#名前空間を作成する)名前空間を作成する

1. 名前空間を作成する権限を持つユーザーとして Kubernetes ワークステーションにログインします。
2. 次のコマンドを実行します。
    
    kubectl create ns <YOUR\_ENVIRONMENT\_NAME>
    kubectl label ns <YOUR\_ENVIRONMENT\_NAME> rtf.mulesoft.com/role=workers rtf.mulesoft.com/envId=<YOUR\_ANYPOINT\_PLATFORM\_ENVIRONMENT\_ID>
    
    - `<YOUR_ENVIRONMENT_NAME>`​ を名前空間の名前に置き換えます。
    - `<YOUR_ANYPOINT_PLATFORM_ENVIRONMENT_ID>`​ を環境の正しい ID に置き換えます。

これらのコマンドを実行した後で、​`<YOUR_ANYPOINT_PLATFORM_ENVIRONMENT_ID>`​ によって識別される Anypoint Platform 環境にデプロイされるアプリケーションが ​`<YOUR_ENVIRONMENT_NAME>`​ 名前空間内に作成されます。 . アプリケーションを新しい名前空間にデプロイする前に、自動生成された名前空間とその中にあり新しい名前空間と同じ環境 ID を使用するアプリケーションをすべて削除します。

## [](#カスタム名前空間のトラブルシューティング)カスタム名前空間のトラブルシューティング

Runtime Fabric 用の名前空間を作成しようとしたときにエラーが発生した場合、次のようにトラブルシューティングしてください。

### [](#複数の名前空間で同じ環境-id-を使用)複数の名前空間で同じ環境 ID を使用

次の例で示しているように、同じ環境 ID を使用する名前空間を複数作成したとしましょう。

$ kubectl get ns custom-namespace-1 -oyaml
labels:
    rtf.mulesoft.com/envId: b164ad54-7e15-4c8b-a7ab-18011a361d81
    rtf.mulesoft.com/role: workers

$ kubectl get ns custom-namespace-2 -oyaml
labels:
    rtf.mulesoft.com/envId: b164ad54-7e15-4c8b-a7ab-18011a361d81
    rtf.mulesoft.com/role: workers

このような場合、Runtime Fabric はデプロイメントに失敗し、Runtime Manager でエラーメッセージが作成されます。

名前空間を削除する前に、本番アプリケーションをその名前空間にデプロイしていないことを確認してください。