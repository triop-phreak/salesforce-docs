---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bddcef2b9ff69d272aac816fa8cb5367532102f716324433362216084aa45a10
title: Windows フォントの一致の確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/ensure-windows-fonts-match.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/ensure-windows-fonts-match
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c84746f14dbdbfc15c369e847bd798e5b29bce00c0e4361bb0a7b703fb260558
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Windows フォントの一致の確認

_ワークフロー_​が作成されるシステムのウィンドウの色とフォントが、​_ワークフロー_​が実行されるシステムと同じであることを確認します。ウィンドウの色とフォントにより、ウィンドウの表示方法 (キャプション、ボタン、および各種コントロール要素のサイズや色を含む) が決まります。

## [](#windows-の配色とフォントサイズの確認)Windows の配色とフォントサイズの確認

Windows の色とフォントの設定にアクセスする手順は、次のとおりです。

1. Windows の ​**\[個人用設定\]**​ 設定を開きます。
    
    - デスクトップを右クリックし、​**\[個人用設定\]**​ を選択するか、
    - **スタート**​メニューを開き、​**\[設定\]**​ > ​**\[個人用設定\]**​ に移動します。
2. **\[色\]**​ タブをクリックし、設定を確認します。
    
    ![「色」 オプションが表示されている Windows の設定](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/windows-settings-color.png)
3. **\[フォント\]**​ タブをクリックし、設定を確認します。
    
    ![「フォント」 オプションが表示されている Windows の設定](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/windows-settings-fonts.png)
4. _ワークフロー_​が実行される各マシンと、​_ワークフロー_​を記録するために使用されるシステムで、フォント、サイズ、色が同じであることを確認します。