---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e96fabdd826216344be6fa4bcad00d0e8e8a26a57e538df8f79b006eaeaf34a7
title: Read Clipboard
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-variable-handling-read-clipboard.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-variable-handling-read-clipboard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbf9226812e9a89a3c7002d6f01f4cc6ebf8fe31a7b5ad462f57c92392836f35
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Read Clipboard

この​_アクションステップ_​では、単に現在のクリップボードコンテンツを変数 (​[「変数の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.5/advanced-concepts-using-variables)​セクションを参照) にコピーし、​_ワークフロー_​内でさらに使用できます。

## [](#プロパティ)プロパティ

**Clear Clipboard after reading (読み取り後にクリップボードをクリア)**​ アクティブ化すると、読み取って変数に保存した後でクリップボードがクリアされます。

**Copy to clipboard before reading (読み取り前にクリップボードにコピー)**​ (デフォルト: Disabled (無効)) このプロパティが有効になっていると、バッファのコンテンツを読み取る前に現在選択されているテキストがクリップボードにコピーされます。テキストをコピーするには ​_CTRL+C_​ コマンドを使用します。

この操作を実行するときはテキストを選択しておく必要があります。

選択されたテキストをコピーする前にバッファのコンテンツが削除されます。 テキストが選択されていない場合、バッファは空になります。つまり、本来ならば以前のアクションから保存されていた可能性があるデータが含まれなくなります。

_CTRL+C_​ コマンドでは、システム負荷に応じてコピーの実行にかかった時間が変数として取得されるため、この​_アクションステップ_​には ​_\[Timeout (タイムアウト)\]_​ が含まれます。バッファは 250 ミリ秒ごとにデータが含まれているかどうかチェックされます。

データが含まれている場合は、バッファのコンテンツが返されます。

バッファが空の場合、システムによってさらに 250 ミリ秒後にコンテンツがチェックされます。このプロセスは ​_\[Timeout (タイムアウト)\]_​ に達するまで繰り返されます。

そのため、​_\[Timeout (タイムアウト)\]_​ に 0 の値は入力しないでください。0 を入力すると、バッファが空になります。

## [](#インバウンド変数)インバウンド変数

**Clear Clipboard after reading (読み取り後にクリップボードをクリア)**​ 読み取り後にクリップボードをクリアする必要があるかどうかに関する情報が含まれます。

## [](#アウトバウンド変数)アウトバウンド変数

**ClipboardContent**​ クリップボードのコンテンツ。

この​_アクションステップ_​では、クリップボードにテキスト以外 (画像、ファイルなど) が含まれていると、エラーがスローされます。