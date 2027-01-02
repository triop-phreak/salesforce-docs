---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06c668662cddf0fc46ec1209ec63c130531cf416a4652d4d01f73a3bfe8b7fc5
title: Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (MacOS)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/studio-xulrunner-unx-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-unx-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6fa35551a1aebccce72a45119fb2cc5d4e680d3ecbc7ccf6f730290bc2006d36
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (MacOS)

1. `XULRunner`​ ( [v24.0](http://ftp.mozilla.org/pub/xulrunner/releases/24.0/runtimes/)​ を推奨) をダウンロードします。
2. パッケージを展開してインストールします。
3. `/Applications`​ フォルダーに移動して、AnypointStudio.app パッケージを右クリックして、\[​`Show Package Contents`​ (パッケージコンテンツを表示)\] を選択します。
4. `[Contents (コンテンツ)] > [Eclipse]`​ に移動して、AnypointStudio.ini ファイルを開きます。
5. XULRunner バイナリへのフルパスを指定した ​`-Dorg.eclipse.swt.browser.XULRunnerPath=`​ 変数を追加します。
    
    \-Dorg.eclipse.swt.browser.XULRunnerPath={YourXULRunnerFolder}
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">XULRunner バイナリは、XULRunner パッケージの抽出先のディレクトリ内のサブフォルダー (​<code>XUL.framework/Versions/Current/</code>​) に配置されています。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Windows)](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-wx-task)
- [Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Linux)](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-lnx-task)