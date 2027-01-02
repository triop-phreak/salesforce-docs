---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 542bb664981254e6ed4030b1a183fc19c44b572705ac4ec021ac806217504c6f
title: ワークブックをパブリッシュするためのシンプルな手順
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/publish_workbooks_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b34d3e6ac7a6dfe6890a21dc9e6af73d389d444f988067c56028a76148e90d03
description: Simple steps to publish a workbook to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ワークブックをパブリッシュするためのシンプルな手順

ワークブックを同僚と共有する場合、数回クリックするだけで Tableau Server または Tableau Cloud にパブリッシュすることができます。他のユーザーは、表示や対話的な操作ができるようになり、さらにサーバーのパーミッションで許可されていれば編集もできるようになります。

ワークブックをパブリッシュする前に、以下のことを把握しておく必要があります。

- サーバー名とサインインする方法。組織が Tableau Cloud を使用している場合は、簡易接続リンクをクリックできます。
- Tableau 管理者が所有する、パブリッシュに関するガイドライン。パブリッシュするプロジェクト名など。

## ワークブックのパブリッシュ

1. Tableau Desktop でワークブックを開き、ツールバーの \[共有\] ボタンをクリックします。
    
    ![共有アイコン - クリックしてサーバー上でワークブックを共有します。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/share_button.png)
    
    Tableau Server または Tableau Cloud にまだサインインしていない場合はサインインします。まだサイトがない場合は、Tableau Cloud で作成できます。
2. \[ワークブックのパブリッシュ\] ダイアログ ボックスで、パブリッシュするプロジェクトを選択します。
3. ワークブックを新規作成するか、既存のワークブックをパブリッシュするかに応じてワークブックに名前を付けます。
4. \[データ ソース\] で、\[編集\] を選択します。\[認証\] で、\[更新アクセスの許可\] または \[埋め込みパスワード\] を選択します。
    
    一部のデータ接続では、1 つの認証オプションだけが表示されます。\[なし\] と表示される場合は、その設定のままにします。
    
    ![](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/publish-workbook-manage-datasources.png)
5. \[パブリッシュ\] をクリックします。
    
    初めてワークブックをパブリッシュする場合には、サーバーでテストし、他のユーザーにワークブックが利用可能なことを伝える前に不具合を修正します。

詳細については、以下のトピックを参照してください。

- [ワークブックをパブリッシュするための包括的な手順](https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_howto.htm)
- [データ ソースのパブリッシュ](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm)
- [パブリッシュされたデータにアクセスするための認証資格情報を設定する](https://help.tableau.com/current/pro/desktop/ja-jp/publishing_sharing_authentication.htm)

## 他のユーザーにサーバーでワークブックが利用可能なことを伝える方法

1. パブリッシュ先のサイトとプロジェクトに同僚がアクセスできることを確認します。
2. [ワークブックへの直接リンク](https://help.tableau.com/current/pro/desktop/ja-jp/shareworkbooks.htm)を送信します。
3. サインインするとワークブックが開くので、表示、操作、または編集を行うことができます。