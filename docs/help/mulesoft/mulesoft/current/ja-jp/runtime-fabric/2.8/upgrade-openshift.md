---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dc48a992aaba6aec9599d9bf0be7e1bed8aa7b5264bfad187f33ee028d67123b
title: Red Hat OpenShift での Runtime Fabric のアップグレード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.8/upgrade-openshift.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.8/upgrade-openshift
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 53be3d684663b0b9150f78041d0d4e7e8d8414ffb9ed2ca5fe2c70f462df3516
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.8"
latest: false
---
# Red Hat OpenShift での Runtime Fabric のアップグレード

Red Hat OpenShift コンソールでは、自動 (デフォルト) または手動でアップグレードを実行できます。この設定は Runtime Fabric Operator の ​**\[Subscription (サブスクリプション)\]**​ タブで変更できます。

Runtime Fabric エージェントバージョン 2.4.0 以降では、新しい Mule アプリケーションをデプロイするには、2023 年 8 月 8 日以降にビルドされた Mule Runtime イメージを使用する必要があります。

## [](#red-hat-openshift-で-runtime-fabric-をアップグレードする)Red Hat OpenShift で Runtime Fabric をアップグレードする

Red Hat OpenShift で Runtime Fabric をアップグレードするには、Red Hat OpenShift コンソールで Runtime Fabric Operator を使用します。

1. Red Hat OpenShift コンソールで、​**\[Operators (Operator)\] > \[Installed Operators (インストール済み Operator)\]**​ に移動します。
2. Runtime Fabric Operator を選択します。
3. **\[Upgrade (アップグレード)\]**​ をクリックします。

## [](#red-hat-openshift-で中間-runtime-fabric-にアップグレードする)Red Hat OpenShift で中間 Runtime Fabric にアップグレードする

中間 Runtime Fabric OpenShift Operator にアップグレードするには、以前のバージョンをアンインストールさいて、中間バージョンをインストールする必要があります。

1. OpenShift コンソールから、Runtime Fabric インスタンスまたはクラスターの削除やアンインストールは行わず Runtime Fabric Operator をアンインストールします。
2. OpenShift コンソールの \[Operator Hub (オペレーターハブ)\] で Runtime Fabric Operator を見つけて、目的のバージョンをインストールします。

これにより、既存の Runtime Fabric インスタンスのアップグレードが自動的にトリガーされます。

## [](#関連情報)関連情報

- [Runtime Fabric のアップグレード](https://docs.mulesoft.com/jp/runtime-fabric/2.8/upgrade-index)