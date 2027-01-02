---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a0576ff631af842ef9cab4d147f9548ce3bfc38ddba034d21035cfab288eee9c
title: Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Linux)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/studio-xulrunner-lnx-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-lnx-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5a4168d93aea18c365b13fd55352ab2323e14546853d8b70ebc1fe6d89d955fd
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Linux)

1. `XULRunner`​ ( [v24.0](http://ftp.mozilla.org/pub/xulrunner/releases/24.0/runtimes/)​ を推奨) をダウンロードします。
2. パッケージを展開してインストールします。
3. `/usr/lib/anypointstudio/`​ に移動し、​`AnypointStudio.ini`​ ファイルを開きます。
4. XULRunner バイナリへのフルパスを指定した ​`-Dorg.eclipse.swt.browser.XULRunnerPath=`​ 変数を追加します。
    
    \-Dorg.eclipse.swt.browser.XULRunnerPath={YourXULRunnerFolder}
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">XULRunner バイナリは、XULRunner パッケージの抽出先のフォルダーに配置されています。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (Windows)](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-wx-task)
- [Studio のデフォルトレイアウトエンジンとしての XULRunner の設定 (MacOS)](https://docs.mulesoft.com/jp/studio/7.x/studio-xulrunner-unx-task)