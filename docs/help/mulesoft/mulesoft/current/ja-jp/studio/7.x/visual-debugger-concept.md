---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b2fb243cb3fe3f4449750d25900d41b35c56dbdeb5d7c5336ffc1e26c1938a3a
title: Studio デバッガー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/visual-debugger-concept.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/visual-debugger-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1ec04cba676636e8531f7a50ab6a009d41f6fd9494ce2c819a37cb66ed9bb5f1
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Studio デバッガー

Anypoint Studio のデバッガーを使用すると、Studio からアプリケーションをデバッグモードで実行して、特定のメッセージプロセッサーでアプリケーションの実行を停止するためのブレークポイントを設定できます。その後、​**\[Mule Debugger (Mule デバッガー)\]**​ ビューを使用して、フローのその時点に存在しているメッセージのコンテンツを調べて、そのコンテンツに対して DataWeave 式を評価できます。

デバッガーは Enterprise Edition のランタイムで機能し、Community Edition のランタイムには接続されません。

アプリケーションをデバッグモードで初めて実行すると、Aynpoint Studio は ​**Mule デバッグ**​パースペクティブを読み込むように要求します。​**Mule デバッグ**​パースペクティブは、アプリケーションのデバッグをサポートするいくつかの設定済みビューで構成されます。

- **Mule Debugger (Mule デバッガー)**
- **Evaluate DataWeave Expression (DataWeave 式を評価)**
- **Mule Breakpoints (Mule ブレークポイント)**

## [](#studio-でプロジェクトをデバッグする)Studio でプロジェクトをデバッグする

Studio でアプリケーションをデバッグするには、次の手順を実行します。

1. **\[Package Explorer\]**​ ビューでプロジェクトを右クリックします。
2. **\[Debug As (別のユーザーとしてデバッグ)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ を選択します。  
    **Mule デバッグ**​パースペクティブに切り替えるための権限が Studio から求められます。
3. **\[Yes (はい)\]**​ をクリックします。

また、キャンバス内を右クリックして ​**\[Debug Project (プロジェクトをデバッグ)\]**​ オプションを選択するか、上部のツールバーで ​**\[Debug (デバッグ)\]**​ ボタン ​![debug-button](/mulesoft/current/ja-jp/studio/7.x/_images/to-run-debug-mode-e7b7b.png)​ をクリックして、アプリケーションをデバッグモードで実行することもできます。

## [](#studio-デバッガーの設定)Studio デバッガーの設定

Studio でデバッグを行うと、デバッガーは受信される TCP 接続を ​`localhost`​ と ​`6666`​ でリスンします。この設定を変更するには、​**\[Run (実行)\]**​ > ​**\[Debug configurations (デバッグ設定)\]**​ をクリックして、​**\[Debug (デバッグ)\]**​ タブを選択します。

## [](#関連情報)関連情報

- [\[Mule Debugger (Mule デバッガー)](https://docs.mulesoft.com/jp/studio/7.x/mule-debugger-view-reference) ビューリファレンス\]