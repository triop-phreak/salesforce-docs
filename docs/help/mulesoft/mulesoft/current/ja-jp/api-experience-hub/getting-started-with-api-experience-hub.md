---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1ac8598048738094abf40e9b327d37475977abba765662ec15c79b00e5c7841b
title: API Experience Hub の使用開始
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/getting-started-with-api-experience-hub.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/getting-started-with-api-experience-hub
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f009d004caf4bb68089bb79ef109728f8c72cd6abc225545132ddcf6541b19db
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# API Experience Hub の使用開始

必要なアカウント、アクセス権、セットアップがあることを確認してから、API Experience Hub の使用を開始します。

## [](#始める前に)始める前に

次の必要なアカウントとアクセス権があることを確認してください。

- 本番環境の Anypoint Platform 組織
- Salesforce 組織
- メイン組織の組織のシステム管理者
- システム管理者プロファイルを持っているか、リンクプロセス中に接続先となる Salesforce 組織に割り当てられた ​AEH\_A​nypoint 権限セットを持つ Salesforce ユーザーである必要があります。詳細は、[権限の割り当て](https://docs.mulesoft.com/jp/api-experience-hub/assigning-permissions)を参照してください。
    
    API Portal を作成するプロセスには、Salesforce Experience Cloud と接続して Anypoint Platform 組織を Salesforce 組織にリンクすることが含まれます。
- API Experience Hub ライセンス
- 2000 以上の外部 ID ライセンス
    
    現在のパッケージには 100 以上の API アクセス権の要求があり、2000 以上の外部 ID ライセンスが必要です。

組織を設定するには、次の Salesforce エディションを使用できます。

- Unlimited Edition
- Enterprise Edition
- Salesforce の Performance Edition

必要なアカウントとアクセス権がない場合、API Portal 作成時の Salesforce リンクプロセス中に問題が発生する場合があります。

## [](#api-experience-hub-の使用を開始する)API Experience Hub の使用を開始する

次のユーザーは以下のタスクを開始できます。

**管理者**​:

管理者は、次の簡単な手順で API Portal を作成できます。

1. [権限を割り当てる](https://docs.mulesoft.com/jp/api-experience-hub/assigning-permissions)
    
    管理者が Salesforce に接続してポータルを作成するために必要な権限を設定します。
2. [Salesforce に接続する](https://docs.mulesoft.com/jp/api-experience-hub/connecting-to-salesforce)
    
    インスタンスとしては新規または既存の Salesforce 組織を使用できます。接続するには、環境種別を指定してカスタム Salesforce ドメインを入力 (ある場合) し、権限を許可してアカウントを確認します。
3. [ポータルをセットアップしてスタイル設定する](https://docs.mulesoft.com/jp/api-experience-hub/setting-up-the-api-portal)
    
    Salesforce に接続したら、ロゴ、フォント、配色などを使用してポータルの標準のページをスタイル設定します。
4. [ポータルを管理する](https://docs.mulesoft.com/jp/api-experience-hub/managing-your-portal)
    
    Exchange から API を追加して API バージョンの表示を設定することで API を管理します。ゲストユーザーからのアクセス権の要求を承認することでユーザーを管理します。
5. [ポータルをプレビューしてパブリッシュする](https://docs.mulesoft.com/jp/api-experience-hub/previewing-and-publishing-your-portal)​
    
    ポータルをパブリッシュしてコミュニティが使用できるようにします。

**開発者**​:

開発者は次のタスクを使用して API を検出してコンシュームできます。

1. [ポータルにアクセスするために登録する](https://docs.mulesoft.com/jp/api-experience-hub/registering-for-access-to-portal)
2. [API を検索する](https://docs.mulesoft.com/jp/api-experience-hub/searching-for-apis)
3. [\[API Details (API 詳細)](https://docs.mulesoft.com/jp/api-experience-hub/viewing-api-details) ページを表示する\]
4. [API インスタンスへのアクセス権を要求する](https://docs.mulesoft.com/jp/api-experience-hub/requesting-access-to-an-api-instance)
5. [API とのコントラクトを保持するアプリケーションを表示する](https://docs.mulesoft.com/jp/api-experience-hub/my-applications)
6. [API 仕様をダウンロードする](https://docs.mulesoft.com/jp/api-experience-hub/downloading-an-api-specification)
7. [API Console の仕様とドキュメントを調べる](https://docs.mulesoft.com/jp/api-experience-hub/using-the-api-console)

## [](#関連情報)関連情報

- [ユーザーロール、権限、およびプロファイル](https://docs.mulesoft.com/jp/api-experience-hub/user-roles-permissions-and-profiles)
- [ライセンス](https://docs.mulesoft.com/jp/api-experience-hub/licensing)
- [Salesforce への接続](https://docs.mulesoft.com/jp/api-experience-hub/connecting-to-salesforce)