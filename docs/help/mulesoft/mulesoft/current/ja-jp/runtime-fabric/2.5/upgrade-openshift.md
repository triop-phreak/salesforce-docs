---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 60b9c3b50ba19bfea740bee3c767adbfd42918fbc701f2580a8b57ff418851c6
title: Red Hat OpenShift での Runtime Fabric のアップグレード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.5/upgrade-openshift.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.5/upgrade-openshift
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 23eebe69942dc3fa3906bedbe08df18e4e9afa426f3dc3ffb8c80ca135780402
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.5"
latest: false
---
# Red Hat OpenShift での Runtime Fabric のアップグレード

Red Hat OpenShift コンソールでは、自動 (デフォルト) または手動でアップグレードを実行できます。この設定は Runtime Fabric Operator の ​**\[Subscription (サブスクリプション)\]**​ タブで変更できます。

Runtime Fabric エージェントバージョン 2.4.0 以降では、新しい Mule アプリケーションをデプロイするには、2023 年 8 月 8 日以降にビルドされた Mule Runtime イメージを使用する必要があります。

Red Hat OpenShift で Runtime Fabric をアップグレードするには、Red Hat OpenShift コンソールで Runtime Fabric Operator を使用します。

1. Red Hat OpenShift コンソールで、​**\[Operators (Operator)\]**​ > ​**\[Installed Operators (インストール済み Operator)\]**​ に移動します。
2. Runtime Fabric Operator を選択します。
3. **\[Upgrade (アップグレード)\]**​ をクリックします。