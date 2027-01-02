---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d1b4b8eb8a6ccc549032ec0ebd1cdc11f791c8aacc678cddecb9d66f1f92f2e
title: 診断
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/diagnostics.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/diagnostics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 523de51bc041ee55bb707cd8d872414135da07e7d8b86dba30bf18eab1f5495f
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# 診断

Anypoint API コミュニティマネージャーコントロールパネルから、Salesforce アプリケーションランチャーを開き、​**「API Community Manager Diagnostics」**​を検索します。

## [](#状況タブ)状況タブ

状況タブには、Salesforce 組織とコミュニティの状況が表示されます。

**\[Organization (組織)\]**​ セクションには、Salesforce 組織に関する次の情報が表示されます。

1. **\[Package version (パッケージバージョン)\]**​ には、現在インストールされている API コミュニティマネージャーパッケージのバージョンが表示されます。
2. **\[Connectivity with Anypoint (Anypoint との接続)\]**​ には、API コミュニティが Anypoint にアクセスするために使用する URL が表示されます。
3. **Cache (キャッシュ)**​:
    
    1. **\[Org cache enabled (組織キャッシュ有効)\]**​ には、組織キャッシュが有効になっているかどうかと、プラットフォームキャッシュメタデータへのリンクが表示されます。
    2. **\[Org cache allocated (組織キャッシュの割り当て)\]**​ には、割り当てられている組織キャッシュのサイズと、プラットフォームキャッシュ設定へのリンクが表示されます。
    3. **\[Session cache enabled (セッションキャッシュ有効)\]**​ には、セッションキャッシュが有効になっているかどうかと、プラットフォームキャッシュメタデータへのリンクが表示されます。
    4. **\[Session cache allocated (セッションキャッシュの割り当て)\]**​ には、割り当てられているセッションキャッシュのサイズと、プラットフォームキャッシュ設定へのリンクが表示されます。

**\[ACM Communities (ACM コミュニティ)\]**​ セクションには、各 API コミュニティマネージャーコミュニティが表示されます。

すべての診断 (デフォルト) またはレビュー対象の診断のみを表示したり、リストのすべてのコミュニティを折りたたんだり、新規コミュニティを作成したりできます。

各 API コミュニティマネージャーコミュニティには、コミュニティやコミュニティビルダーを開くオプションがあり、3 つの診断が表示されます。

1. **\[Community status (コミュニティの状況)\]**​ には、コミュニティがアクティブかどうかが表示されます。
2. **\[Public (公開)\]**​ には、コミュニティが公開されているかどうかと、コミュニティを公開できるビルダーへのリンクが表示されます。
3. **\[Published assets status (パブリッシュされたアセットの状況)\]**​ には、API コミュニティマネージャーのアセットで存在しない Exchange アセットが誤って参照されていないかどうかを示します。

コミュニティのリストが空の場合は、​[コミュニティを作成します](https://docs.mulesoft.com/jp/api-community-manager/create-community)​。

## [](#ユーザーアクセスタブ)ユーザーアクセスタブ

ユーザーアクセスタブには、権限を含む、ゲストユーザーとメンバーユーザーの設定の状況が表示されます。

ゲストユーザーとメンバーユーザーのカテゴリには、設定項目がリストされます。まだ正しく設定されていない項目にはエラーと ​**\[FIX (修正)\]**​ ボタンが表示され、それらのカテゴリには ​**\[Fix All (すべて修正)\]**​ ボタンが表示されます。正しく設定された項目とカテゴリにはボタンがなく、白いチェックマークが含まれる緑の円が表示されます。

これらの設定オプションは、デフォルトの API コミュニティマネージャー設定でのみ機能します。公開グループとルールを使用する別の設定がある場合、​**\[Fix (修正)\]**​ ボタンをクリックしたり、​**\[Fix All (すべて修正)\]**​ ボタンをクリックしたり、メンバーユーザープロファイルにこの診断ツールを使用したりしないでください。

**\[Guest User (ゲストユーザー)\]**​ 項目:

- **Classes and Object permission (クラスおよびオブジェクト権限)**​
- **Sharing rules (共有ルール)**

**\[Member User (メンバーユーザー)\]**​ 項目:

- **Community profile (コミュニティプロファイル)**​
- **Profile permission (プロファイル権限)**​
- **Sharing set (共有セット)**​
- **Account created (作成されたアカウント)**​
- **Account assigned (割り当てられたアカウント)**​
- **Account owner role (アカウントオーナーロール)**​
- **Account visibility (アカウント表示)**

作成済みのコミュニティがまだパブリッシュされていない場合に、メンバーユーザーに対して診断の ​**\[Fix All (すべて修正)\]**​ を実行すると、​**エクスペリエンスビルダーページ**​ではなく、​**ログインページや登録ページ**​の​**デフォルトページ**​が表示されます。

**\[Community profile (コミュニティプロファイル)\]**​ から ​**\[Account created (作成されたアカウント)\]**​ までの項目を設定したら、​**\[Account assigned (割り当てられたアカウント)\]**​ の診断を修正します。

1. 診断ページで、​**\[Member User (メンバーユーザー)\]**​ 項目の ​**\[Account assigned (割り当てられたアカウント)\]**​ の横にある ​**\[Assign (割り当て)\]**​ をクリックします。
2. **\[Administration Community (管理コミュニティ)\]**​ > ​**\[Accounts (アカウント)\]**​ で検索アイコンをクリックし、コミュニティの名前を入力して ​**\[GO!\]**​ をクリックします。
3. 検索結果で、MyCommunityName アカウントの形式で表示されたアカウント名のリストからコミュニティ名を選択します。
4. **\[Login and Registration (ログインと登録)\]**​ ページの ​**\[Accounts (アカウント)\]**​ 項目にコミュニティアカウントが示されます。
5. コミュニティページの右上にある更新アイコンをクリックします。
    
    **エクスペリエンスビルダーページ**​が ​**\[Login Page Type (ログインページ種別)\]**​ 項目と ​**\[Registration Page Type (登録ページ種別)\]**​ 項目に設定されます。
6. **\[Member User (メンバーユーザー)\]**​ リストの残りの項目を修正します。