---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5751651d89ee362462274c8e1c7d7598775549aa48d3012ee1dcd8800585c3ec
title: Read PDF File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-file-operations-read-pdf-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-file-operations-read-pdf-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d632ee498a1d8bbe95795cc58d9bf4a63ca514b9a06c79b749f816bb98131265
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Read PDF File

_Read PDF File_​ アクションステップでは、PDF ファイルからテキストを読み取ることができます。

## [](#プロパティ)プロパティ

**File Settings (ファイル設定)**

**Directory Path (ディレクトリパス)**​ (String) PDF ファイルが配置されているフォルダーへのパス。

**File Name (ファイル名)**​ (String) PDF ファイルの名前。

**Password protected (パスワード保護)**​ (Boolean (ブール)) PDF ドキュメントをパスワードで開くかどうかを示します。

**Read Mode (読み取りモード)**

**Read Mode (読み取りモード)**​ PDF ドキュメントの読み取りモード。

次のすべてのオプションは読み取りモードの ​_\[Read page range (ページ範囲を読み取り)\]_​ に属します。

- **Read text from page (このページからテキストを読み取り)**​ (Integer (整数)) このページ以降からテキストを読み取ります。
- **Read text to page (このページまでテキストを読み取り)**​ (Integer (整数)) このページまでテキストを読み取ります。
- **Read to end of file (ファイルの末尾まで読み取る)**​ (Boolean (ブール)) このオプションが選択されている場合、ドキュメントの最後までテキストを読み取ります。

## [](#インバウンド変数)インバウンド変数

**Directory Path (ディレクトリパス)**​ (String) PDF ファイルが配置されているフォルダーへのパス。

**File Name (ファイル名)**​ (String) PDF ファイルの名前。

**Password (パスワード)**​ (Boolean (ブール)) PDF ドキュメントをパスワードを使用して開くかどうかを示します。

**Read text from page (このページからテキストを読み取り)**​ (Integer (整数)) このページ以降からテキストを読み取ります。

**Read text to page (このページまでテキストを読み取り)**​ (Integer (整数)) このページまでテキストを読み取ります。

## [](#アウトバウンド変数)アウトバウンド変数

**ReadText**​ (String) 読み取られたテキストのコンテンツを指定します。

## [](#ウィザード)ウィザード

ウィザードは ​**\[File Settings (ファイル設定)\]**​ と ​**\[Read Mode (読み取りモード)\]**​ の 2 つの領域に分割されます。

**\[File Settings (ファイル設定)\]**​ では、ファイルが配置されているフォルダーへのパスと、ファイルの名前を指定します。

**\[Read Mode (読み取りモード)\]**​ 領域には、PDF ファイルを読み取るために使用できるさまざまなモードがあります。

- **\[Read entire file (ファイル全体を読み取り)\]**​ では、ドキュメントのすべてのテキストを読み取ります。
- **\[Read page range (ページ範囲を読み取り)\]**​ では、読み取る特定の範囲を指定できます。​**\[Read to end file (ファイルの最後まで読み取り)\]**​ オプションが選択されている場合、PDF を最後まで読み取ります。

- **\[Read text in selected area (選択した領域のテキストを読み取り)\]**​ では、ドキュメント内の選択した領域からテキストを読み取ることができます。
    
    この場合、\[File Settings (ファイル設定)\] で PDF ファイルを選択する必要があります。次に、​**\[Define Area (領域を定義)\]**​ をクリックすると、PDF が別のウィンドウで開きます。

ここで、マウスを使用して、必要な領域を選択できます。

領域を選択したら ​_\[Save (保存)\]_​ を使用してウィンドウを閉じます。

さまざまな読み取りモードのいずれかを使用して読み取る領域を選択したら、アクションステップでウィザードの右下にある ​**\[Test (テスト)\] ボタン**​を使用して結果を表示できます。