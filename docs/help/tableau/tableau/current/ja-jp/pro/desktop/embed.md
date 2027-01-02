---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9953a7758b9dc21a47677546c7ba08e24b34b9a2fb9cdbb86837d94b55faea33
title: Web ページへのビューの埋め込み
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94501effc4d21729791d3e32c6cbd7bf6b0a8801db1e6b31e295c45b4bf62925
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Web ページへのビューの埋め込み

> [!TIP]
> 
> Tableau Server 2022.3 以降と Tableau Cloud の埋め込みコードは、埋め込み API v3 を使用するように変更されました。このトピックでは、埋め込みの使用に関する基本情報について説明します。Tableau ビューの埋め込みに関する包括的なガイダンスについては、[Tableau 埋め込み API のヘルプ](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html)を参照してください。古いバージョンの埋め込み API から切り替える場合の詳細については、「[Migrating from Embedding JSAPI v1 or v2 to Embedding API v3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md)」を参照してください。

Web ページ、ブログ、ウィキ ページ、Web アプリケーション、イントラネット ポータルにインタラクティブな Tableau ビューを埋め込むことができます。埋め込まれたビューは、参照元のデータが変更されるか、Tableau Server または Tableau Cloud 上のワークブックが更新されると更新されます。

埋め込まれたビューは、Tableau Server および Tableau Cloud で使用されるものと同じライセンスおよびパーミッションの制限に従います。Web ページに埋め込まれた Tableau ビューを表示する場合、ビューにアクセスするユーザーは、ビューの埋め込み元の Tableau サイトのアカウントも持つ必要があります。詳細については、「[認証と埋め込みビュー](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_auth.html)」(英語) を参照してください。

アカウント制限の例外は、組織が Tableau Server のコアベースのライセンスをゲスト アカウントで使用している場合です。この場合、組織のユーザーは、サーバーにサインインしなくても、Web ページに埋め込まれた Tableau ビューを表示して操作することができます。Tableau サイトでゲスト ユーザーが有効になっているかどうかを確認するには、Tableau 管理者に問い合わせてください。

**注:** Tableau 管理者は、埋め込みが許可されるサイトを制限したり、埋め込みを完全に無効にしたりできます。埋め込みビューが読み込まれない場合は、管理者に問い合わせて、ビューが埋め込まれているサイトが埋め込み許可リストに含まれていることを確認してください。詳細については、「[埋め込みに関する Tableau サイトの設定](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_site.html)」を参照してください。

## 埋め込みコードをコピーする

ビューを埋め込む最も簡単な方法は、Tableau Server または Tableau Cloud が提供する埋め込みコードをコピーすることです。このコードには、ビューの共有ダイアログからアクセスすることができます。

1. ビューを開いた状態で、ツールバーの \[共有\] ボタンをクリックします。
    
    ![ビュー ツールバー](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/shareview_menu.png)
2. \[Copy Embed Code (埋め込みコードのコピー)\] をクリックし、そのコードを Web ページに貼り付けます。埋め込みビューをカスタマイズするには、[Tableau 埋め込み API](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html) のドキュメントに記載されているオプションを使用します。
    
    ![Cope r](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/share_embed_code.png)

## 埋め込み API を使用する

共有ダイアログからコピーした基本的な埋め込みコードを変更したり、埋め込まれたカスタム アプリケーションを作成したりするには、[Tableau 埋め込み API](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html) を使用します。API を使用して、埋め込みコンテンツに対するシングルサインオン (SSO) を有効にし、Tableau 接続済みアプリを使用したデータへのユーザー アクセスのカスタマイズと制御、ツールバー オプションの制御、フィルターの適用、イベントに対するアクションのトリガー、埋め込み Web 作成の有効化などを行うことができます。