---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7a4e3ec3283b53c409a368a558c7a6e00ed92347e7a22916bac0c2a5d611e04d
title: 非公開の場所の作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-create-private-location.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-private-location
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c05570740fce60efa8830d66044fa1b6f2fa1d6e26751eeadd6748674cb711ee
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# 非公開の場所の作成

非公開の場所は、CloudHub 1.0 の環境で実行される Mule アプリケーションです。非公開の場所内でのみアクセスできる API に対してテストを実行できます。非公開の場所の環境には、Anypoint VPC を関連付けることができます。Anypoint VPC の 1 つのインスタンスに複数の非公開の場所を作成できます。

次の場合に、非公開の場所を作成できます。

- [監視を作成する](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)
- 監視に​[スケジュールを追加](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-add-schedule)​する
- 監視の​[スケジュールを変更](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-modify-schedule)​する

この手順では、スケジュールを変更するときに非公開の場所を作成する方法について説明しています。

非公開の場所とその使用方法についての詳細は、​[「非公開 API のエンドポイントの監視」](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-monitoring-private-apis)​を参照してください。

## [](#始める前に)始める前に

- Anypoint Platform 組織に Anypoint Virtual Private Cloud のサブスクリプションがあることを確認します。
- \[Access Management (アクセス管理)\] で、次の権限セットがあることを確認します。
    
    - **\[Runtime Manager\] > \[Create Applications (アプリケーションの作成)\]**

組織の Anypoint Platform 管理者が権限を付与します。​[「権限を管理する」](https://docs.mulesoft.com/jp/access-management/managing-permissions)​を参照してください。

## [](#非公開の場所の作成)非公開の場所の作成

非公開の場所を作成する手順は、次のとおりです。

1. テストまたはスケジュールを作成しているときに ​**\[Select location (場所を選択)\]**​ で項目をクリックし、​**\[Create new location (新しい場所を作成)\]**​ を選択します。
2. 場所に名前を付けます。
    
    名前は最大 255 文字で、スペースと特殊文字を含めることができます。
3. テストの環境を選択します。
4. テストまたはスケジュールの作成を完了します。
    
    API 機能監視が非公開の場所を登録している間、状況インジケーターは黄色になります。場所が正常に登録されると、状況インジケーターは緑色になります。
5. 状況インジケーターが赤色の場合、次の操作を行います。
    
    1. Runtime Manager に移動して、アプリケーション/ワーカー CloudHub アプリケーションを再起動します。
    2. アプリケーション/ワーカー CloudHub アプリケーションのログを確認して、問題をトラブルシューティングします。

## [](#次のステップ)次のステップ

これで、非公開の場所を使用するスケジュールを追加するか、非公開の場所を使用するように既存のスケジュールを変更して、非公開の場所からテストを実行できます。

## [](#関連情報)関連情報

- [監視の作成](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)
- [スケジュールの追加](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-add-schedule)
- [スケジュールの変更](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-modify-schedule)
- [権限の管理](https://docs.mulesoft.com/jp/access-management/managing-permissions)
- [Virtual Private Cloud](https://docs.mulesoft.com/cloudhub/virtual-private-cloud)