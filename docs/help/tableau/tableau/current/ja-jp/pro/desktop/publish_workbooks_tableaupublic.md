---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d4f7f0e4e2e329d428fca8c5dcf3021873a70374c707f9c87b010936ae3a857
title: ワークブックを Tableau Public に保存する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/publish_workbooks_tableaupublic.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_tableaupublic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5e2bad5fed3d94101a2a189b123928f9af12d1001da03c6b6fb1efea32ae2ea
description: Save workbooks to Tableau Public to share data discoveries publicly.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# Tableau Public でワークブックを保存する

データの検出結果を組織以外と共有する場合は、無料のクラウド サービスである Tableau Public にワークブックを保存できます。Tableau Public では、だれでもビューを操作、またはワークブックやデータ ソースをダウンロードできます。詳細については、[「Tableau Public Web サイト」](http://public.tableau.com/ "Web サイト")を参照してください。

> [!IMPORTANT]
> 
> **重要**: Tableau Public のプロフィールにパブリッシュされたワークブックとデータは非公開ではないため、誰でも自由にアクセスできます。オフラインで作業したり、プライベート データを使用したりするには、無料の Tableau Desktop Public Edition を使用してワークブックをローカルに保存できます。

### ワークブックを Tableau Public に保存する

1. Tableau Desktop Professional、または Public Edition でワークブックを開き、\[サーバー\] > \[Tableau Public\] > \[Tableau Public に保存\] の順に選択します。Tableau Desktop 無料版では Tableau Public に保存できません。
    
    **注:** このオプションは、少なくとも 1 つのフィールドが含まれる Viz (ビジュアライゼーション) を作成した場合にのみ使用できます。
2. Tableau Public アカウントを使用してサインインします。
    
    ![Tableau Public のサインイン画面。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/save_public2.png)
    
    アカウントを持っていない場合は、リンクをクリックして新しく作成します。
3. ワークブック名を入力し、\[保存\] をクリックします。
    
    ワークブックを Tableau Public に保存すると、パブリッシュ プロセスによりデータ接続の抽出が作成されます。
    
    **ヒント:**  タイトルは、ビューのメタデータの一部となります。他のメンバーが検索しやすくなるような一意のタイトルを使用します。(画像のタイトルは、ワークブックの名前の_悪い_例を示しています。)
    
    ![ワークブックを Tableau Public に保存するときは、他のユーザーが見つけられるように、わかりやすいタイトルを付けます。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/save_public3.png)
    
    ワークブックをパブリッシュすると、[Tableau Public Web サイト](https://public.tableau.com/s/)の自分のアカウントにリダイレクトされます。

Tableau Public のプロファイル ページで、以下のいずれかの操作を行ってプロファイルをカスタマイズすることができます。

- viz にポインターを合わせて接続し、注目の viz として選択、viz の非表示、ダウンロード、または削除などのアクションを実行します。
- viz にポインターを合わせてから \[表示\] を選択して viz のホーム ページを開きます。ここで \[詳細の編集\] を選択し、ワークブック名や説明などのメタデータのカスタマイズ、パーマリンクの追加、他の設定の変更などを実行できます。
- ソーシャル メディアで共有するためのリンクや、Web ページに埋め込むコードを取得するには、ビューを表示してから、ビューの下部にある \[共有\] をクリックします。(他の Tableau Public ユーザーのビューへのリンクや埋め込みコードも同じ方法で取得できます)。

### Tableau Desktop Public Edition でワークブックをローカルに保存する

無料の [Tableau Desktop Public Edition](https://www.tableau.com/ja-jp/products/public/download) では、ワークブックを Tableau Public に保存するか、ローカルに保存するかを選択できます。ローカルに保存すると、Tableau Public で作業を共有する準備が整うまでオフラインで作業できます。また、Tableau Public で共有できないプライベート データを使用して作業するオプションが提供されます。