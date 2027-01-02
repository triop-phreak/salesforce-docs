---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 978a8cd7856faceec08dd37a01d739a87372a52bb2267a43ed6cb267f0d134cd
title: サポートされるモデル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/supported-models.md
canonical_url: https://docs.mulesoft.com/jp/idp/supported-models
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78c35ed12a26b20b118636b7291e3e503f0e709d0720709fabe532699453c71a
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# サポートされるモデル

Einstein では、次のマルチモーダル予測モデルがサポートされています。

- OpenAI の ​`GPT-4o (gpt-4o-2024-08-06)`​ LLM
- OpenAI の ​`GPT-4o Mini (gpt-4o-mini-2024-07-18)`​ LLM
- Google の ​`GEMINI-2.0 Flash 001`​ LLM

ドキュメントアクションを作成するときに、モデルと抽出の設定 (PII マスキングや画像認識など) を選択できます。モデルごとにパフォーマンスや条件が異なるため、特定の要件に合ったモデルを選択してください。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">モデル名</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">安定性</th>
<th class="tableblock halign-left valign-middle">画像認識</th>
<th class="tableblock halign-left valign-middle">プロンプト出力の制限</th>
<th class="tableblock halign-left valign-middle">注意事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Einstein OpenAI GPT-4o 0806</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>大部分のタスクに適しており、ラテン語以外の言語のドキュメントで優れたパフォーマンスを発揮します。フォントサイズを比較して、特定のフォントスタイルを識別できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>高</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>標準的なパフォーマンス</p>
</li>
<li>
<p>標準的なクレジット消費</p>
</li>
<li>
<p>フォームのチェックボックスの読み取り精度は低い</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>～ 4,000 語</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>ハルシネーションを回避するために、情報をでっちあげないようにモデルに指示してください。</p>
</li>
<li>
<p>OpenAI モデルで <a href="https://help.openai.com/en/articles/8357869-how-to-change-your-language-setting-in-chatgpt#h_513834920e">サポートされている言語</a>​のリスト。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Einstein OpenAI GPT-4o Mini 0718</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>高速で、焦点を絞ったタスクで役立ちます。安易な推論をする傾向にあります。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>高</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>標準的なパフォーマンス</p>
</li>
<li>
<p>クレジット消費が多い</p>
</li>
<li>
<p>フォームのチェックボックスの読み取り精度は低い</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>～ 4,000 語</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>ハルシネーションを回避するために、情報をでっちあげないようにモデルに指示してください。</p>
</li>
<li>
<p>OpenAI モデルで <a href="https://help.openai.com/en/articles/8357869-how-to-change-your-language-setting-in-chatgpt#h_513834920e">サポートされている言語</a>​のリスト。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>Einstein GEMINI-2.0 Flash 001</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>クレジット消費が少なく、この種のドキュメントの精度が向上しているため、画像の分析に最適です。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>標準</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>クレジット消費が少ない</p>
</li>
<li>
<p>一度に 1 ページずつ処理する場合のフォームのチェックボックスの読み取り精度は中程度</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>～ 6,000 語</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>現在、Gemini モデルでは、正確な信頼性スコアは表示されず、デフォルトで 80% に設定されています。</p>
</li>
<li>
<p>カスタマイズされたスキーマのある Einstein 汎用ドキュメントアクションでは、​<code>「LLM Generation wasn’t a valid JSON (LLM 生成が有効な JSON ではありませんでした)」</code>​ようなエラーが発生する可能性があります。そのような場合、カスタマイズされたスキーマのない新しい汎用ドキュメントアクションを作成して、結果を取得します。</p>
</li>
<li>
<p>Gemini モデルで <a href="https://ai.google.dev/gemini-api/docs/models#supported-languages">サポートされている言語</a>​のリスト。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#モデルのエラー)モデルのエラー

LLM による応答の生成が停止して、この動作の原因を把握するためのエラーコードが提供される場合があります。ドキュメントアクションの実行中にエラーが発生した場合、IDP は応答オブジェクトの ​`statusMessage`​ 属性でエラーを提供します。

最も一般的なエラーコードと推奨される修正方法を次に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">エラーコード</th>
<th class="tableblock halign-left valign-middle">エラーの説明</th>
<th class="tableblock halign-left valign-middle">推奨される修正方法</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>length</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>要求が最大入力トークン制限を超えました。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>プロンプトを調整する方法を理解するには、「GPT-4.1 prompting best practices (GPT-4.1 のプロンプト作成のベストプラクティス)」の <a href="https://platform.openai.com/docs/guides/text?api-mode=chat#gpt-4-1-prompting-best-practices">「Using long context (長いコンテキストの使用)」</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>MAX_TOKENS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>応答が最大出力トークン制限を超えました。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>ドキュメントを分割するか、この抽出の OpenAI モデルを選択します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><code>SPII</code></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>ドキュメントに機密個人情報 (SPII) が含まれている可能性があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>競合する項目を削除するか、GPT モデルを使用して情報を抽象化します。</p>
</div></div></td>
</tr>
</tbody>
</table>

エラーコードの完全なリストについては、各モデルプロバイダーのドキュメントを参照してください。

- OpenAI モデル: [The completion object (完了オブジェクト)](https://platform.openai.com/docs/api-reference/completions/object#completions/object-choices)
    
    詳細を表示するには、​**choices**​ の下にある ​**\[Show properties (プロパティを表示)\]**​ を選択します。
- Google モデル: [Finish Reason (終了理由)](https://cloud.google.com/vertex-ai/generative-ai/docs/reference/python/latest/services?utm_source=chatgpt.com#class-vertexaigenerativemodelsfinishreasonvalue)​

## [](#関連情報)関連情報

- [OpenAI のプロンプトエンジニアリングガイド](https://platform.openai.com/docs/guides/text#prompt-engineering)
- [カスタムユーザー定義スキーマを使用したドキュメントの分析](https://docs.mulesoft.com/jp/idp/analyzing-documents-with-einstein)