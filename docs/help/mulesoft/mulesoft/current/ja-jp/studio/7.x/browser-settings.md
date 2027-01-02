---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 118240455a831f7b929265523717815a8a8e6726bcb81637973305d5e2ae2ec9
title: Studio のブラウザー設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/browser-settings.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/browser-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 31aa61274a26b8dc85388b5c530abfa1b1f9742ab7e01f3c544dadf765070fa4
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio のブラウザー設定

Anypoint Studio には、Anypoint Platform UI の要素を表示するためのデフォルトのブラウザーがバンドルされています。たとえば、Studio から CloudHub にデプロイすると、組み込みブラウザーを使用して Studio で Runtime Manager UI が表示されます。

この組み込みブラウザーはデフォルトとなります。ただし、多要素認証 (MFA) を使用して Anypoint Platform にログインする場合は、システムのネイティブブラウザーを使用して Anypoint Platform UI を表示するように Studio を設定する必要があります。

1. **\[Preferences (プリファレンス)\]**​ > ​**\[Anypoint Studio\]**​ > ​**\[Browser (ブラウザー)\]**​ に移動します。
2. Studio のデフォルトブラウザー種別を選択します。
    
    ![browser configuration](/mulesoft/current/ja-jp/studio/7.x/_images/browser-configuration.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><strong>Built-in (組み込み)</strong>​: 組み込みブラウザーを使用します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>Native (ネイティブ)</strong>​: オペレーティングシステムのネイティブブラウザーを使用します。</td></tr></tbody></table>

1. **\[Preview (プレビュー)\]**​ をクリックして、設定の変更を確認します。

また、Windows を使用する場合は、追加の設定を実行する必要があります。

1. Anypoint Studio を実行している場合は終了します。
2. WebView2 の最新の最終版を [Microsoft 開発者ポータル](https://developer.microsoft.com/en-us/microsoft-edge/webview2/)​からダウンロードします。
3. コマンドプロンプト (CMD) で ​`Extrac32 /E <path_to_CAB>`​ コマンドを実行して ​`.cab`​ ファイルを抽出します。
4. Anypoint Studio のインストールディレクトリ内で ​`AnypointStudio.ini`​ ファイルを探します。
5. `AnypointStudio.ini`​ ファイルに次の行を追加します。
    
    ```none
    -Dorg.eclipse.swt.browser.DefaultType=edge
    -Dorg.eclipse.swt.browser.EdgeDir=<path-to-extracted-WebView2-dir>
    # for example:
    # -Dorg.eclipse.swt.browser.EdgeDir=C:\Users\my-user\Downloads\Microsoft.WebView2.FixedVersionRuntime.9x.x.xx.xx
    ```

## [](#関連情報)関連情報

- [Platform ログイン情報の設定](https://docs.mulesoft.com/jp/studio/7.x/set-credentials-in-studio-to)
- [プロキシの設定](https://docs.mulesoft.com/jp/studio/7.x/proxy-settings-task)