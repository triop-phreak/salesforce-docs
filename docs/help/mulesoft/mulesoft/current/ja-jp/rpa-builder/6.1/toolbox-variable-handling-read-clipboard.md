---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a55ecc43469e73933cdc665c28d9a64a49dc75e1411b2b58d3d574bfa2a7e788
title: Read Clipboard
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.1/toolbox-variable-handling-read-clipboard.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.1/toolbox-variable-handling-read-clipboard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6cd7b25cb1e16132afd13cdb734c4219e403468064cc050cf78ef38aaf7f3829
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.1"
latest: false
---
# Read Clipboard

この​_アクションステップ_​では、単に現在のクリップボードコンテンツを変数 (​[「変数の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.1/advanced-concepts-using-variables)​セクションを参照) にコピーし、​_ワークフロー_​内でさらに使用できます。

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