---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c0983ea8431df2df38618ff9f3ecbdf43cfa0a1ec7da210b258fb56eef9b2c58
title: ブラウザーでの SAML 応答の表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/troubleshoot-saml-assertions-task.md
canonical_url: https://docs.mulesoft.com/jp/access-management/troubleshoot-saml-assertions-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f7f80c33568826ca89771e071312cc4c17020c1f07885b690f9733049774f38
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# ブラウザーでの SAML 応答の表示

ブラウザーで SAML 応答を表示するには、シングルサインオンを実行し、ブラウザーの開発者ツールを使用してベアラートークンおよび SAML 応答を見つけます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">SAML 2.0 対応の SSO のセットアップに関するトラブルシューティングを依頼するために MuleSoft サポートチームに電話をかけるのは、この作業を実行してからにしてください。</td></tr></tbody></table>

1. ブラウザーで新しいタブを開き、Chrome 開発者ツール、Firebug for Firefox、または SAML Tracer を開いて SAML 応答を捕捉します。
2. \[Access Management (アクセス管理)\] ナビゲーションメニューで、​**\[Business Groups (ビジネスグループ)\]**​ をクリックします。
3. ルート組織の名前をクリックします。
4. **\[Settings (設定)\]**​ タブをクリックします。
5. ドメイン名をコピーします。
6. `anypoint.mulesoft.com/accounts/login/_domain_name_`​ に移動します。これにより、IDP のシングルサインオンページにリダイレクトされます。
7. IDP アカウントのログイン情報を入力し、認証を受けます。
8. Chrome 開発者ツールの ​**\[Form data (フォームデータ)\]**​ ウィンドウで、​**\[Params (パラメーター)\]**​ タブを選択します。
    
    他のツールまたはトレーサーでは表示ラベルが異なる場合があります。
9. SAML 応答要素を記録します。

SAML 応答を記録したら、これを使用してプラットフォーム API にアクセスするための​[ベアラートークンを取得](https://docs.mulesoft.com/jp/access-management/saml-bearer-token)​します。SAML 応答を記録しておくと、MuleSoft サポートへの問い合わせ時に MuleSoft サポートに提供することもできます。

1. 次の URL にある MuleSoft サポートポータルにログインします。
    
    https://www.mulesoft.com/support-login
2. Anypoint Platform の SAML 設定のスクリーンショットを提供します。
3. XML SAML アサーションを含めます。

## [](#例-chrome-開発者ツールの-saml-応答要素)例: Chrome 開発者ツールの SAML 応答要素

次の画像は、SSO を使用して Anypoint Platform にログインした結果として Chrome 開発者ツールに表示されている SAML 応答要素を示しています。

![iam chromedevtools](/mulesoft/current/ja-jp/access-management/_images/iam-chromedevtools.png)

Figure 1. Google Chrome で Anypoint Platform にログインした後の SAML 応答要素。

**\[Network (ネットワーク)\]**​ タブ (1) の ​`receive-id`​ 行 (2) は、ID プロバイダーを介してシングルサインオンを使用して Anypoint Platform へのログインを試行したことを示します。 ログインは成功しているため、​`receive-id`​ を展開して、SAML 応答要素 (3) を含むフォームデータにアクセスできます。ただし、ログインの試行に失敗しても SAML 応答要素は生成されます。