---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1b21474b8846ed14b2f7b6736bc3f9ada517173c93cddcb73341948752d30b2c
title: Extract Images from PDF File
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-file-operations-extract-images-from-pdf-file.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-file-operations-extract-images-from-pdf-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6ae4605b7ce62405833335ce7e4f28a5f73d279d1d91a13fa5daeeb770811918
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Extract Images from PDF File

このアクションステップでは、PDF ファイルから画像を抽出できます。

## [](#プロパティ)プロパティ

**File Settings (ファイル設定)**

**Directory Path (ディレクトリパス)**​ (String) PDF ファイルが配置されているフォルダーへのパス。

**File Name (ファイル名)**​ (String) PDF ファイルの名前。

**Password protected (パスワード保護)**​ (Boolean (ブール)) PDF ドキュメントをパスワードで開くかどうかを示します。

**Images Extraction Mode (画像抽出モード)**

**Extract images from page (このページから画像を抽出)**​ (Integer (整数)) PDF ファイルのこのページ以降から画像を抽出します。

**Extract images to end of file (ファイルの最後まで画像を抽出)**​ (Boolean (ブール)) このオプションが選択されている場合、PDF ファイルの最後まですべての画像を抽出します。

**Extract images to page (このページまで画像を抽出)**​ (Integer (整数)) PDF ファイルのこのページまで画像を抽出します。

**Images Extraction Mode (画像抽出モード)**​ このプロパティには、3 つの画像抽出モードのうちどのモードが選択されたかが表示されます。

**Images Extraction Settings (画像抽出設定)**

**Create directory if it does not exist (ディレクトリが存在しない場合にディレクトリを作成)**​ (Boolean (ブール)) このオプションが選択されていて、フォルダーが存在しない場合、対象フォルダーが自動的に作成され、その対象フォルダーに画像が保存されます。

**Name prefix (名前プレフィックス)**​ (String) 画像の名前のプレフィックス。

**Overwrite existing files with same name (同じ名前の既存のファイルを上書き)**​ (Boolean (ブール)) このオプションが選択されている場合、同じ名前のファイルは上書きされます。

**Save extracted images in (抽出した画像の保存形式)**​ (String) 画像を保存するファイル形式 (PNG または JPEG) を示します。

**Save extracted images to (抽出した画像の保存先)**​ (String) 抽出した画像を保存するパスを指定します。

**Start number of name suffix (名前サフィックスの開始番号)**​ (Integer (整数)) 各ファイルの名前のサフィックスとして番号が使用されます。ここには開始番号が表示されます。この開始番号は最初の画像に対する連番として使用されます。以降の各画像の番号は 1 ずつ増加します。

## [](#インバウンド変数)インバウンド変数

**Directory Path (ディレクトリパス)**​ (String) PDF ファイルが配置されているフォルダーへのパス。

**File Name (ファイル名)**​ (String) PDF ファイルの名前。

**Password (パスワード)**​ (Boolean (ブール)) PDF ドキュメントをパスワードを使用して開くかどうかを示します。

**Extract images from page (このページから画像を抽出)**​ (Integer (整数)) PDF ファイルのこのページ以降から画像を抽出します。

**Extract images to page (このページまで画像を抽出)**​ (Integer (整数)) PDF ファイルのこのページまで画像を抽出します。

**Save extracted images to (抽出した画像の保存先)**​ (String) 抽出した画像を保存するパスを指定します。

**Name prefix (名前プレフィックス)**​ (String) 画像の名前のプレフィックス。

**Start number of name suffix (名前サフィックスの開始番号)**​ (Integer (整数)) 各ファイルの名前のサフィックスとして番号が使用されます。ここには開始番号が表示されます。この開始番号は最初の画像に対する連番として使用されます。以降の各画像の番号は 1 ずつ増加します。

## [](#アウトバウンド変数)アウトバウンド変数

_Extract Images from PDF File_​ アクションステップにアウトバウンド変数はありません。

## [](#ウィザード)ウィザード

**Images Extraction Mode (画像抽出モード)**​ には画像を抽出するためのさまざまなオプションが表示されます。

- **Extract all images (すべての画像を抽出)**​ PDF ファイルからすべての画像を抽出します。
- **Extract from page range (ページ範囲から抽出)**​ 定義された開始ページから定義された終了ページ (このページを含む) までのすべての画像を抽出します。\[Extract to end of file (ファイルの最後まで抽出)\] オプションを選択した場合、ドキュメントの最後のページまでのすべての画像を抽出します。
    
    **Extract from selected area (選択された領域から抽出)**​ PDF ドキュメントの特定の領域から画像を抽出します。
    
    **\[Define area (領域を定義)\]**​ ボタンでは、選択した PDF ドキュメントがダイアログで開き、そこでマウスを使用して必要な領域を選択できます。1 つの領域内のページのみを定義できます。

\[Save (保存)\] ボタンをクリックすると、ウィンドウが閉じ、ウィザードに戻ります。ここで ​**\[Test (テスト)\] ボタン**​をクリックすると、​**\[Save extracted images to (抽出した画像の保存先)\]**​ で選択したフォルダーに画像が保存されます。