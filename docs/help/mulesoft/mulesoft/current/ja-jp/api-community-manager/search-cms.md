---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f823365ddda3497d9ebb5aca58cf858499acbfba9d127dc9db446f263d28863a
title: 必要に応じた CMS コンテンツの検索の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/search-cms.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/search-cms
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3c5c18354e2fbfbbfc7f236c5e8fca9b090235bad05455c1dcde4ad20df9fc2b
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# 必要に応じた CMS コンテンツの検索の設定

Anypoint API コミュニティマネージャーは、ニュース記事やブログ投稿などの一部のコンテンツをコンテンツ管理システム (​_CMS_​) に保存します。このコンテンツを検索結果に含めるには、Salesforce CMS コンテンツマネージャーを有効にします。

## [](#cms-アプリケーション権限)CMS アプリケーション権限

システム管理者プロファイルを開き、次の CMS アプリケーション権限があることを確認します。

- **コンテンツ権限の管理**​: Salesforce CRM Content でライブラリ権限の作成、編集、および削除を行います。
- **コンテンツプロパティの管理**​: Salesforce CRM Content でカスタム項目の作成、編集、削除を行います。
- **ファイルのレコードタイプおよびレイアウトの管理**​: Salesforce CRM Content でコンテンツタイプの作成、編集、削除を行います。
- **Salesforce CRM Content の管理**​: ライブラリとライブラリメンバーシップの作成、編集、削除を行います。

## [](#salesforce-cms-の有効化)Salesforce CMS の有効化

API コミュニティマネージャーの Salesforce CMS を有効にする手順は、次のとおりです。

1. 管理インターフェースで、​**\[CMS 管理者\]**​ を開きます。
2. 使用できるコンテンツがまだないことを示すメッセージがインターフェースに表示される場合は、コンテンツを作成します。
    
    1. コントロールパネルを開きます。
    2. 左上のアプリケーションアイコンをクリックし、​**\[アプリケーションおよび項目を検索…​\]**​ ボックスを使用して Salesforce CMS アプリケーションを検索して開きます。
    3. **\[CMS ワークスペース\]**​ を選択します。
    4. **\[ワークスペースを追加\]**​ をクリックします。
    5. ワークスペースの名前と説明を入力します。
    6. **\[次へ\]**​ をクリックします。
    7. コミュニティの検索結果に含める CMS コンテンツがある各コミュニティのチャネルを選択します。
    8. コントリビューターがいる場合は追加します。
    9. 翻訳されたコンテンツの言語を選択します。
    10. **\[次へ\]**​ をクリックします。
    11. 情報を確認します。
    12. **\[Done (完了)\]**​ をクリックします。
    13. 新しいコレクションを作成し、コンテンツをアップロードします。
3. コミュニティチャネルで検索を有効にします。
    
    1. コントロールパネルを開きます。
    2. 左上のアプリケーションアイコンをクリックし、​**\[アプリケーションおよび項目を検索…​\]**​ ボックスを使用して Salesforce CMS アプリケーションを検索して開きます。
    3. **\[CMS ホーム\]**​ タブを開き、ドロップダウンメニューを使用して ​**\[CMS チャネル\]**​ を開きます。
    4. リスト内でサイトを見つけ、​**\[検索\]**​ 列で、ドロップダウンメニューを開いて ​**\[編集\]**​ をクリックします。
    5. **\[チャネル設定\]**​ メニューで、​**\[検索\]**​ タブを開いて ​**\[検索の有効化\]**​ をクリックします。
    6. **\[コンテンツタイプで検索\]**​ メニューで、検索で有効または無効にするコンテンツタイプを選択します。
    7. **\[保存\]**​ をクリックします。
4. リモートサイトの設定にコミュニティ URL を追加します。
    
    1. **\[設定\]**​ を開きます。
    2. **\[クイック検索\]**​ ボックスで​**「リモートサイトの設定」**​を検索して開きます。
    3. **\[新規リモートサイト\]**​ をクリックします。
    4. サイトの ​**\[リモートサイト名\]**​ を選択します。
    5. コミュニティの URL をコピーして ​**\[リモートサイトの URL\]**​ 項目に貼り付けます。
    6. **\[保存\]**​ をクリックします。
5. ユーザーの ​**\[Salesforce CMS Content ユーザー\]**​ オプションが有効になっていることを確認します。
6. コミュニティビルダーを開き、Lightning コンポーネント ​**\[ACM Search Box (ACM 検索ボックス)\]**​ を開いて ​**\[Search in Managed Content (管理コンテンツで検索)\]**​ オプションを有効にします。
7. コミュニティを開き、サイト検索を使用して、​**\[管理コンテンツ\]**​ タブが表示されていることを確認します。

## [](#関連情報)関連情報

- [Salesforce CMS](https://help.salesforce.com/articleView?id=community_managed_content_overview.htm&type=5)
- [コンテンツと CMS 記事のパブリッシュ](https://docs.mulesoft.com/jp/api-community-manager/publish-content)