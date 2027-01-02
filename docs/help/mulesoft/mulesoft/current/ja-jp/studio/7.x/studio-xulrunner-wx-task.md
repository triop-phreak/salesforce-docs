---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd6b779422ab085d77f64d34e3ecff745b1eb013b2bc8d85647ff700c8e1cc47
title: Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Windows)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/studio-xulrunner-wx-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-wx-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 03c2b25bb9f58456cb21f13aa0ee877fc4b4fb2e4196e6a1943cc3f0ca3d34b8
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Windows)

1. `XULRunner`​ ( [v24.0](http://ftp.mozilla.org/pub/xulrunner/releases/24.0/runtimes/)​ を推奨) をダウンロードします。
2. パッケージを展開してインストールします。
3. Anypoint Studio のインストールディレクトリに移動して、​`AnypointStudio.ini`​ ファイルを開きます。
4. XULRunner バイナリへのフルパスを指定した ​`-Dorg.eclipse.swt.browser.XULRunnerPath=`​ 変数を追加します。
    
    \-Dorg.eclipse.swt.browser.XULRunnerPath={YourXULRunnerFolder}
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">XULRunner バイナリは、XULRunner パッケージの抽出先のフォルダーに配置されています。</td></tr></tbody></table>

また、Web コンテンツを表示するときに予期せぬクラッシュが発生する場合は、​**ActiveX フィルター**​を無効にする必要があります。

1. Internet Explorer で ​**\[ツール\]**​ ボタンを選択します。
2. `[インターネットオプション]`​ を選択します。
3. `[セキュリティ]`​ タブに移動して、​**\[インターネット ゾーン\]**​ を選択し、​`[レベルのカスタマイズ…​]`​ ボタンをクリックします。
4. `[ActiveX コントロールとプラグイン]`​ オプションに移動して、​**\[無効にする\]**​ を選択します。

## [](#関連情報)関連情報

- [Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Linux)](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-lnx-task)
- [Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (MacOS)](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-unx-task)