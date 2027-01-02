---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4107272d15d464b8b0f66ab3ae855c5da2d80caa58b2b7069ad2f30fbd5c22a5
title: Tableau ファイル タイプとフォルダー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba43568dd4c36571a7becc2253020b1978f221655cc176a7919f98774a5ce972
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau ファイル タイプとフォルダー

作業内容は、Tableau 専用のファイル タイプであるワークブック、ブックマーク、パッケージド データ ファイル、データ抽出、データ接続ファイルなどを使用して保存できます。これらの各ファイル タイプについて以下に説明します。関連する詳細については、「[作業内容の保存](https://help.tableau.com/current/pro/desktop/ja-jp/save_savework.htm)」を参照してください。

- ワークブック (.twb) - Tableau ワークブックのファイル拡張子は、.twbです。ワークブックには、1 つ以上のワークシートに加えて、ダッシュボードとストーリーを含まない場合と複数含む場合があります。
- ブックマーク (.tbm) - Tableau ブックマークのファイル拡張子は、.tbmです。ブックマークは、1 つのワークシートを含み、作業内容を迅速に共有するための簡単な方法です。詳細については、[ブックマークの保存](https://help.tableau.com/current/pro/desktop/ja-jp/save_savework.htm#Bookmark)を参照してください。
- パッケージド ワークブック (.twbx) - Tableau パッケージ化されたワークブックのファイル拡張子は、.twbxです。パッケージ化されたワークブックは、ワークブックに加え、サポート用のローカル ファイル データ ソースと背景イメージが含まれた 1 つの zip 形式の圧縮ファイルです。この形式は、作業内容をパッケージ化して元のデータにアクセスできない人と共有するための最適な手段です。詳細については、[パッケージド ワークブック](https://help.tableau.com/current/pro/desktop/ja-jp/save_savework_packagedworkbooks.htm)を参照してください。
- 抽出 (.hyper) – Tableau の抽出ファイルには .hyper という拡張子があります。抽出ファイルはデータのサブセットまたはデータ セット全体のローカル コピーで、他のユーザーとのデータ共有 (オフラインで作業する必要がある場合) やパフォーマンスの向上のために使用できます。詳細については、[データの抽出](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm)を参照してください。
- データ ソース (.tds) - Tableau データ ソースのファイル拡張子は、.tdsです。データ ソース ファイルは、頻繁に使用する元のデータに迅速に接続するためのショートカットです。データ ソース ファイルに実際のデータは含まれていませんが、実際のデータへ接続するために必要な情報や、実際のデータの上で行った変更 (既定のプロパティに行った変更、計算フィールドの作成、グループの追加など) を含みます。詳細については、[データ ソースの保存](https://help.tableau.com/current/pro/desktop/ja-jp/export_connection.htm)を参照してください。
- パッケージド データ ソース (.tdsx) - Tableau パッケージド データ ソースのファイル拡張子は、.tdsxです。パッケージ化されたデータ ソースは、上記のデータ ソース ファイル (.tds) の他に、抽出ファイル (.hyper)、テキスト ファイル、Excel ファイル、Access ファイル、ローカル キューブ ファイルなどのローカル ファイル データが含まれる Zip ファイルです。この形式を使用して作成する 1 つのファイルは、後でコンピューター上にローカルで保存されている元のデータへアクセスできないユーザーと共有することができます。詳細については、[データ ソースの保存](https://help.tableau.com/current/pro/desktop/ja-jp/export_connection.htm)を参照してください。

これらのファイルは、Tableau のインストール時にマイ ドキュメント フォルダーに自動的に作成されるマイ Tableau リポジトリ ディレクトリ内の関連フォルダーに保存できます。作業ファイルは、デスクトップやネットワーク ディレクトリなどの他の場所に保存することもできます。

## リポジトリの場所の変更

ドキュメント フォルダーの既定の場所を使用しない場合は、Tableau リポジトリに新しい場所を指定することができます。たとえば、ローカル マシンの代わりにネットワーク サーバー上にデータを配置する必要がある場合は、Tableau にリモート リポジトリを設定できます。

1. \[ファイル\] > \[リポジトリの場所\]を選択します。
2. \[リポジトリの選択\] ダイアログ ボックスで新しいリポジトリとして設定する新しいフォルダーを選択します。
3. 新しいリポジトリを使用するように Tableau を再起動します。

リポジトリの場所を変更しても、元のリポジトリ内に格納されているファイルは移動しません。その代わりに、Tableau でファイルを格納できる新しいリポジトリが作成されます。