---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 343e9840b9d52f72543a38528bb2b1b7a5723bae3f206b53137fdd58449f4aa6
title: ビューの PNG、PDF、CSV へのリンク
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40e412e9a86a27351f3ea537546253f3199e9ff0e57e7131b8547197b26bdd2a
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ビューの PNG、PDF、CSV へのリンク

**注:** これらの形式にリンクするのではなく、これらの形式でダウンロードするには、「[ビューとワークブックのダウンロード](https://help.tableau.com/v0.0/pro/desktop/ja-jp/export.htm)」を参照してください。または、Tableau Desktop を使用している場合は、「[ビューのエクスポート](https://help.tableau.com/v0.0/pro/desktop/ja-jp/save_export_image.htm)」および「[データのエクスポート](https://help.tableau.com/v0.0/pro/desktop/ja-jp/save_export_data.htm)」を参照してください。

[埋め込まれたインタラクティブな Tableau ビュー](https://help.tableau.com/v0.0/pro/desktop/ja-jp/embed.htm)をサポートしていない Web サイトまたはアプリケーションを使用する場合、それらの PNG または PDF バージョンにリンクすることができます。

スクリプト作成に精通している場合、リンクを使用して PNG、PDF、または CSV に複数のビューを自動的に変換することもできます。作成されたファイルは、Tableau Cloud または Tableau Server アカウントがない人と共有したり、プレゼンテーションに組み込んだり、将来の参照用にアーカイブしたりすることができます。

これらのフォーマットにリンクすると、サーバー上にある最新データが常に読み込まれます。しかし、ダッシュボードの CSV は、タイトルがアルファベット順で最初になる 1 つのシートのみにリンクします。

1. Tableau コンテンツ所有者またはサイト管理者の助けにより、閲覧者が[コンテンツにアクセスするためのパーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm)を持つようにします。(スクリプトを使用して複数のファイルを処理する場合、ユーザーのみアクセス権が必要です)。
    - PNG および PDF ファイルへのリンクの場合、ユーザーは \[画像/PDF のダウンロード\] パーミッションが必要です。
    - CSV へのリンクの場合、ユーザーには \[概要データのダウンロード\] パーミッションが必要です。
2. ビューのブラウザー URL の末尾を該当するファイル拡張子に置き換えます。
    
    たとえば、`http://<servername>/#/views/<workbook>/sheet**?:iid=7**` を `http://<servername>/#/views/<workbook>/sheet**.png**` に置き換えます。
3. ビューをフィルターする必要がある場合、ファイル拡張子の後に疑問符を追加し、その後ろにビューのデータ構造を反映する [URL パラメーター](https://help.tableau.com/v0.0/pro/desktop/ja-jp/embed_structure.htm#Adding)を入力します。
    
    たとえば、`http://<servername>/#/views/<workbook>/sheet.png` を `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**` に置き換えます。