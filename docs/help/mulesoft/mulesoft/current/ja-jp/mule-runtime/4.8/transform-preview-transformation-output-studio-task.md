---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fac04f162ec93586165d8e3518fa83bbee79277251a85aa502ff24791f4f5979
title: 変換出力のプレビュー (Anypoint Studio)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.8/transform-preview-transformation-output-studio-task.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.8/transform-preview-transformation-output-studio-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c79025ae94ae731f1df61e6d5909f3d71db388b9b01dd1c432febb8132a01987
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.8"
latest: false
---
# 変換出力のプレビュー (Anypoint Studio)

Transform Message コンポーネントにサンプル入力データを供給することで、変換動作を確認できます。この機能を使用するにはプロジェクトをデプロイする必要はありません。サンプル入力や変換に変更を加えるたびに、出力がリアルタイムで更新されます。

1. 入力ペインのルートをクリックして、​**\[Edit Sample Data (サンプルデータの編集)\]**​ を選択します。
    
    ![Anypoint Studio の \[Transform Message (メッセージの変換)\] タブの \[Edit Sample Data (サンプルデータの編集)\]](_images/dataweave-edit-sample-data.png)
    
    新しいタブが開き、入力構造の空の骨組みが表示されます。値の場所には ​`????`​ がプレースホルダーとして表示されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">入力が POJO (Plain Old Java Object) 型である場合は、サンプルを DataWeave 形式で作成しなければなりません。これ自身は変換ではなく、データ構造の表現に過ぎません。</td></tr></tbody></table>
2. プレースホルダーにサンプル値を入力して、プレビューペインでどのように表示されるかを確認します。
    
    ![\[payload (ペイロード)\] タブの JSON スキャフォールディング](_images/dw-populate-sample-data.png)
    
    <table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">サンプルを元のプレースホルダーが表示された骨組みに戻すには、​<strong>元に戻すボタン</strong>​ ​<span class="image"><img src="https://docs.mulesoft.com/jp/mule-runtime/4.8/_images/dw-rescaffold-button.png" alt="元に戻すアイコン" width="5%" height="5%"></span>​ をクリックします。入力したサンプルデータはすべて失われます。</td></tr></tbody></table>
3. プレビューペインを有効にするには、エディターの右上にある ​**\[Preview (プレビュー)\]**​ ボタンをクリックします。
    
    DataWeave コードまたはサンプルデータを変更して、出力データ構造がどのように変化するかを確認してください。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">トランスフォーマーに複数の出力 (例: ペイロードと変数の両方) がある場合は、現在選択されている変換に対応する出力が ​<strong>[Preview (プレビュー)]</strong>​ ペインに表示されます。</td></tr></tbody></table>
4. 受信する可能性のあるすべての特殊文字や構造について変換をテストし、出力が予想どおりであることを確認します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このペインで定義されるサンプルは、​<strong>Transform Message</strong>​ コンポーネントでのみ機能し、他のコンポーネントに伝播されるメタデータを変更したり、サンプル値が他のコンポーネントに伝播されたりすることはありません。また、アプリケーションのデフォルト値としてや、他のいかなる目的にも使用されることはありません。</td></tr></tbody></table>

## [](#関連情報)関連情報

[ワークフロー: マッピングの作成](https://docs.mulesoft.com/jp/mule-runtime/4.8/transform-workflow-create-mapping-ui-studio)

[Transform Message コンポーネント](https://docs.mulesoft.com/jp/mule-runtime/4.8/transform-component-about)

[DataWeave 言語](https://docs.mulesoft.com/jp/mule-runtime/4.8/dataweave)