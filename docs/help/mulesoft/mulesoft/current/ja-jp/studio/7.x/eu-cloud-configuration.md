---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 49e972ddab1e3b9e0924beb686ab2bae8147ea4ec69e5dffc59ca6b17e85beba
title: Anypoint Studio からの EU コントロールプレーンへのアクセス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/eu-cloud-configuration.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/eu-cloud-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3bf08f176ce1f8e974d3ba75cd1f262e3bb4be42e480588b74038c1cf374d65a
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Anypoint Studio からの EU コントロールプレーンへのアクセス

CloudHub へのデプロイ、Exchange からのアセットのインポート、Design Center からの API 定義のインポートなどのタスクを実行するために、EU コントロールプレーンを参照するように Anypoint Studio 実装を設定します。

1. お使いの OS に合った方法でプリファレンスビューを開きます。  
    
    - MacOS では、​**\[Anypoint Studio\]**​ > ​**\[Preferences…​ (プリファレンス…​)\]**​ に移動するか、​`cmd + ,`​ を押します。
    - Windows および Linux では、​**\[Window (ウィンドウ)\]**​ > ​**\[Prefereces…​ (プリファレンス…​)\]**​ に移動します。
2. 左のナビゲーションバーで ​**\[Anypoint Studio\]**​ を展開し、​**\[Anypoint Platform\]**​ を選択します。
    
    ![「ナビゲーションバー内で強調表示されている Anypoint Studio。」](/mulesoft/current/ja-jp/reuse/_images/studio-anypoint-platform-settings.png)
3. リージョンドロップダウンメニューから ​**\[EU\]**​ を選択し、​**\[Apply and Close (適用して閉じる)\]**​ を選択します。
    
    ![「強調表示された \[EU\] オプションと \[Apply and Close (適用して閉じる)\] ボタン。」](../../reuse/_images/select-eu-region.png)

結果として、Anypoint Studio に埋め込まれているすべての Anypoint Platform ツールに EU コントロールプレーンの Anypoint Platform が表示されます。

## [](#関連情報)関連情報

- [API 仕様のインポート](https://docs.mulesoft.com/jp/studio/7.x/import-api-specification)
- [プロジェクトへのモジュールの追加](https://docs.mulesoft.com/jp/studio/7.x/add-modules-in-studio-to)
- [CloudHub に Mule アプリケーションをデプロイする](https://docs.mulesoft.com/jp/studio/7.x/deploy-mule-application-task)