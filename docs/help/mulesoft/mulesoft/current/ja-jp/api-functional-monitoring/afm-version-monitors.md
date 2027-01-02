---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aaa7cfd4fcf1816e136a6f966c6d513a7c5793ec27a75ae8e29508a4a657990a
title: 監視のバージョン設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-version-monitors.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-version-monitors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3b44c7fe1edf297eceebf9197bef7b6da0324c425aad550933467d5d6770080
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# 監視のバージョン設定

監視に直接バージョンを設定することはできませんが、スケジュールルールを使用してバージョンを指定できます。テストがバージョン設定される以前のバージョンの API 機能監視を使用していた場合はテストバージョン情報が保持されますが、表示は異なります。複数のテストバージョンを移行した場合、1 つの監視のスケジュールになります。

以前のバージョンでのバージョン情報を使用する手順は、次のとおりです。

1. 以前のレイアウトに移動します。
2. 保持するテストのバージョンをダウンロードします。
3. テストパッケージを展開します。
4. 展開したディレクトリをアップロードします。
5. 新しいテスト名を選択します。
6. 最初のステップで、テストバージョンに対応するスケジュールルールを指定します。
7. 最初のステップでダウンロードしたバージョンを削除します。