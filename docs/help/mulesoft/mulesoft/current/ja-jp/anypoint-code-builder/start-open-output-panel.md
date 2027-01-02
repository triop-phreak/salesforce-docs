---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3b0bd180d7042794310d6f0faf065b42c11f3437110f0a26234b6fefb1aa2687
title: 出力パネルを開く
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/start-open-output-panel.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/start-open-output-panel
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 00d2d78a9fddbe0914aaccb7e6c7720f9ca88d30826facf6a24bb245e64cec47
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 出力パネルを開く

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder 拡張機能のログを表示するように出力パネルを設定すると、IDE でアクティビティの状況を表示できます。

## [](#始める前に)始める前に

- 必須権限のある Anypoint Platform アカウントが必要です。
- Anypoint 組織のシステム管理者は、Anypoint Code Builder ベータの契約条件に同意する必要があります。

案内については、[Anypoint Code Builder 入門](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)を参照してください。

## [](#デフォルトの出力パネルを設定する)デフォルトの出力パネルを設定する

Anypoint Code Builder 拡張機能からの情報を表示するように出力パネルを設定する必要があります。

1. 出力パネルを開きます。
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+u
        - Windows: Ctrl+Shift+u
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Output (出力)\]**​ を選択する。
    - クラウド IDE で、​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Output (出力)\]**​ を選択する。
        
        ![\[View (表示)\] および \[Output (出力)\] オプションがメニュー選択肢のリストに表示されています。](_images/select-specific-output-view.png)
2. 出力パネルで、ドロップダウンリストから ​**\[Mule DX Server (Mule DX サーバー)\]**​ を選択します。
    
    ![\[Mule DX Server (Mule DX サーバー)\] タブが開いているメニューバー](_images/select-mule-dx-server.png)

これで、拡張機能によって生成されたログに関連する情報が Anypoint Code Builder に表示されます。スキャフォールディングエラーのみを表示するには、リストから ​**\[Mule DX Server: Scaffolding (Mule DX サーバー: スキャフォールディング)\]**​ を選択します。