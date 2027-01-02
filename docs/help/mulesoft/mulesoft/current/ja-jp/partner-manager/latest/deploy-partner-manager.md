---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94e1e3de92aa7a59d3977638fc425ef00278bcff5ed8ca96fe58ed717643d204
title: Partner Manager ランタイムアプリケーションのデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/deploy-partner-manager.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/deploy-partner-manager
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad868ae9196b27f3ca54d1a149e005308814e505325840af3760532e441c056b
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# Partner Manager ランタイムアプリケーションのデプロイ

Anypoint Partner Manager ランタイムアプリケーションを CloudHub または Anypoint Runtime Fabric にデプロイできます。

Partner Manager のデプロイメント設定を定義するには、アクセス管理の ​**\[Partner Manager Settings (Partner Manager 設定)\]**​ ページを使用します。ビジネスグループ環境ごとに個別のデプロイメント設定を定義できます。デプロイメント設定を定義または変更するには、​`「Partner Manager Administrator (Partner Manager システム管理者)」`​権限が必要です。

## [](#partner-manager-ランタイムアプリケーションを新しい環境にデプロイする)Partner Manager ランタイムアプリケーションを新しい環境にデプロイする

特定のビジネスグループのどの環境にも Partner Manager 設定がない場合は、新しい環境で Partner Manager 設定を定義する必要があります。

1. `「組織のシステム管理者」`​権限を持つアカウントを使用して Anypoint Platform にログインします。
2. Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. \[Access Management (アクセス管理)\] サイドバーで、​**\[Business Groups (ビジネスグループ)\]**​ をクリックします。
4. **\[Partner Manager\]**​ をクリックし、​**\[Configure new environment (新しい環境を設定)\]**​ をクリックします。
5. 環境とデプロイメント対象種別を選択します。
6. **\[Configure a Partner Manager environment (Partner Manager 環境を設定)\]**​ ウィンドウで、​[\[CloudHub 1.0 deployment settings (CloudHub 1.0 デプロイメント設定)](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings)\]​、​[\[CloudHub 2.0 deployment settings (CloudHub 2.0 デプロイメント設定)](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings)\]​、または ​[\[Runtime Fabric deployment settings (Runtime Fabric デプロイメント設定)](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings)\]​ を定義します。

## [](#partner-manager-ランタイムアプリケーションを既存の環境にデプロイする)Partner Manager ランタイムアプリケーションを既存の環境にデプロイする

Partner Manager を既存のビジネスグループ環境にデプロイする手順は、次のとおりです。

1. `「組織のシステム管理者」`​権限を持つアカウントを使用して Anypoint Platform にログインします。
2. Anypoint Platform のメインページで、​**\[Access Management (アクセス管理)\]**​ をクリックします。
3. \[Access Management (アクセス管理)\] サイドバーで、​**\[Business Groups (ビジネスグループ)\]**​ をクリックします。
4. **\[Partner Manager\]**​ をクリックします。
5. **\[Configure a Partner Manager environment (Partner Manager 環境を設定)\]**​ ウィンドウで、​[\[CloudHub 1.0 deployment settings (CloudHub 1.0 デプロイメント設定)](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub-deployment-settings)\]​、​[\[CloudHub 2.0 deployment settings (CloudHub 2.0 デプロイメント設定)](https://docs.mulesoft.com/jp/partner-manager/latest/cloudhub2-deployment-settings)\]​、または ​[\[Runtime Fabric deployment settings (Runtime Fabric デプロイメント設定)](https://docs.mulesoft.com/jp/partner-manager/latest/rtf-deployment-settings)\]​ を定義します。

## [](#partner-manager-デプロイメント設定を変更する)Partner Manager デプロイメント設定を変更する

メッセージフローを環境にデプロイしていない場合は、その環境のすべての Partner Manager デプロイメント設定を変更できます。

メッセージフローを環境にデプロイした場合は、次の設定を変更できます。

- CloudHub デプロイメントでは、デプロイメント対象 (CloudHub から Runtime Fabric) とデプロイメントリージョンを除くすべての設定を変更できます。
- Runtime Fabric デプロイメントでは、デプロイメント対象 (Runtime Fabric から CloudHub)、アプリケーション名プレフィックス、Anypoint MQ リージョンを除くすべての設定を変更できます。

他のデプロイメント設定を変更する手順は、次のとおりです。

1. 環境内のすべてのメッセージフローをデプロイ解除します。
2. デプロイメント設定を変更します。
3. メッセージフローを再デプロイします。

## [](#関連情報)関連情報

- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [メッセージフローのアンデプロイ](https://docs.mulesoft.com/jp/partner-manager/latest/undeploy-message-flows)