---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a1cc3308b7903768511535a077b49108fb78df09efbba4797b598dc89e56242
title: Salesforce.com で CORS を構成して、Einstein Discovery を Tableau Server に統合する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e58e60cfe8670de1b9f5e070b1452597d193cf94e69f931f50909e936e03ba9
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# Salesforce.com で CORS を構成して、Einstein Discovery を Tableau Server に統合する

バージョン 2021.1.0 では、Einstein Discovery 予測を Tableau ダッシュボードに統合する機能が追加されました。これを行うには、Einstein Discovery ダッシュボードの拡張機能を使用します。前提条件として、Tableau CRM をホストしていて、かつ、使用するモデルと予測が含まれる Salesforce org で、クロス オリジン リソース共有 (CORS) を構成する必要があります。

この手順では、Salesforce.com 組織の管理者がこの構成を行う方法について説明します。CORS の詳細については、Salesforce ドキュメントの「[Salesforce CORS 許可リストの設定](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm)」を参照してください。

## Einstein Discovery 用の CORS を構成します。

**注:** この手順では、Salesforce Lightning でのプロセスについて説明します。従来のインターフェイスを使用している場合、ナビゲーションは異なる場合がありますが、設定は同じです。

1. Salesforce.com 開発者アカウントにサインインし、右上のユーザー名をクリックしてから \[設定\] を選択します。
    
    ![セットアップというツールヒントが付いた歯車アイコン。](/tableau/current/ja-jp/server-linux/ja-jp/Img/config_oauth_einstein_cxapp_setup.png)
2. 左側のナビゲーション列で「CORS」を検索し、\[CORS\] を選択します。
    
    ![検索語として CORS が入力された検索フィールドと、CORS 検索結果が表示されています。](/tableau/current/ja-jp/server-linux/ja-jp/Img/config_cors_einstein_search.png)
3. CORS の \[Allowed Origins List (オリジン許可リスト)\] セクションで、\[New (新規)\] をクリックします。
    
    ![許可されたオリジンのリストが表示され、カーソルが新規ボタンの上にある CORS セットアップ ウィンドウ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/config_cors_einstein_new.png)
4. \[CORS Allowed Origin List Edit (CORS オリジン許可リストの編集)\] ボックスに、Tableau Server の URL を「https://」から入力します。
    
    ![元の URL パターンが入力され、カーソルが保存ボタンの上にある CORS セットアップ ウィンドウ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/config_cors_einstein_allow_list.png)
    
    URL パターンの詳細については、Salesforce 開発者向けドキュメント [https://developer.salesforce.com/docs/atlas.ja-jp.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.ja-jp.chatterapi.meta/chatterapi/extend_code_cors.htm) を参照してください。
5. \[保存\] をクリックします。