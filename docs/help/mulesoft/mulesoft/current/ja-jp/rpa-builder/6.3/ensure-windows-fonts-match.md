---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 253210d4851202eb32cfd1d7f0b1a824a35592f16b4164a1bc910a5b38921502
title: Windows フォントの一致の確認
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/ensure-windows-fonts-match.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/ensure-windows-fonts-match
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3f26c15a8be231be49a904b161853d5b747d041d350b4ce93f8b7ab025c080fb
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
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
    
    ![「色」 オプションが表示されている Windows の設定](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/windows-settings-color.png)
3. **\[フォント\]**​ タブをクリックし、設定を確認します。
    
    ![「フォント」 オプションが表示されている Windows の設定](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/windows-settings-fonts.png)
4. _ワークフロー_​が実行される各マシンと、​_ワークフロー_​を記録するために使用されるシステムで、フォント、サイズ、色が同じであることを確認します。