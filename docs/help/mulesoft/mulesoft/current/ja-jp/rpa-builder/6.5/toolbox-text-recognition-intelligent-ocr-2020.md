---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 07cffe34acdd1d238fd9fb4ecde8a5052251ee287b96d33da33307ebe157dbc2
title: Intelligent OCR (2020)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-text-recognition-intelligent-ocr-2020.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-text-recognition-intelligent-ocr-2020
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7ac66067e28a2c49148ec0f4ea8b383293c6b34f4cc94a8e794bba2afe07db71
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Intelligent OCR (2020)

_Intelligent OCR (2020)_​ アクションステップは、以前の OCR (Legacy OCR) に代わる適切な方法です。新しい OCR には、アラビア語、ギリシャ語、ヘブライ語、タイ語の言語が含まれます。

## [](#プロパティ)プロパティ

**Color Depth (色深度)**​ (bpc) 多くの画像や色を含むドキュメントでは、低い色深度の設定により、迅速に検索結果を得ることができます。0 ～ 8 の値を選択できます。値 0 は、元の画像と比較して色深度が変わらないことを意味します。

**Enhance Contrast (コントラストを強調)**​ テキストの読みやすさが向上するように画像のコントラストを調整します。

**Image Type (画像の種類)**

- **Auto (自動)**​ (デフォルト) ドキュメント種別が自動的に決定されます。
- **Document (ドキュメント)**​ ドキュメント (PDF) の OCR 操作を向上できます。
- **Snippet (スニペット)**​ 選択したテキストセクションの OCR 操作を向上できます。

**Recognition Strategy (認識戦略)**

- **Fast (高速)**​ OCR 操作の実行時間は短くなりますが、スキャン品質が低下する可能性があります。
- **Advanced (高度)**​ (デフォルト) OCR 操作の時間が長くなる可能性がありますが、結果は最適です。

## [](#アウトバウンド変数)アウトバウンド変数

アウトバウンド変数は Legacy OCR と同じです。

## [](#ウィザード)ウィザード

**Scaling Mode (スケーリングモード)**

**Auto Scale by Engine (エンジンによる自動スケール)**​ (デフォルト) OCR 操作が向上する場合は、より高い解像度に自動的にスケールされます。これにより、検索操作の時間が少し長くなる可能性があり、より多くのメインメモリも必要になります。

**Scale by 1 (等倍)**​ 記録された画像のスケーリングが 1 に設定されます。

**Manual scale (手動スケール)**​ ​_\[Manual scale (手動スケール)\]_​ モードでは、倍率を自分で決定できます。各ケースで 1 ～ 4 の拡大値を入力できます。高い値 (4) を大きな画像抜粋と組み合わせて使用することは​**お勧めしません**​。

**Dictionary (辞書)**

ここでは次の言語を使用できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アラビア語</th>
<th class="tableblock halign-left valign-top">イタリア語</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">中国語 (簡体字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">日本語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">中国語 (繁体字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">韓国語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェコ語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノルウェー語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">デンマーク語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポーランド語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">英語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポルトガル語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フィンランド語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ロシア語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">フランス語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スペイン語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドイツ語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スウェーデン語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ギリシャ語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">トルコ語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ヘブライ語</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">タイ語</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ハンガリー語</p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

_Legacy OCR_​ アクションステップを使用する状況とは対照的に、アジア言語を相互に組み合わせたり、他の言語と組み合わせたりできます。

最大 2 個の言語を同時に選択できます。

**Timing (タイミング)**

**Retries \[0..5\] (再試行回数 \[0..5\])**​ (デフォルト: 3) このメニューオプションを使用すると、検索認識を最大 5 回繰り返すことができます。テキスト認識が成功したら、それ以上試行されることはありません。このオプションは、検索モードでテキスト比較、正規表現比較、またはファジー比較が選択されている場合のみ表示されます。