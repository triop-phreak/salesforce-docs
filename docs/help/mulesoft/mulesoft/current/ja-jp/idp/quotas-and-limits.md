---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eab24a8f2643c937e6f1f79e33ea4367dea628704eb7301cc220aa61f20171d5
title: クォータと制限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/quotas-and-limits.md
canonical_url: https://docs.mulesoft.com/jp/idp/quotas-and-limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f793bf27ebf3090210076edac7ce0b9995915f1a4a0a4f9374a3c863f077d4a7
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# クォータと制限

次の表に、IDP サービスのクォータと制限を示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Limit (制限)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">受け入れられるファイル形式</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PDF、PNG、JPG、TIFF (150 DPI 以上を推奨)<br>
ドキュメントアクションビルダーでは、TIFF ファイルのプレビューはサポートされていません。ただし、それらのファイルからデータを抽出して結果を表示することはできます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ファイルサイズの制限</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">UI 経由のアップロード</th>
<th class="tableblock halign-left valign-top">API 経由のアップロード</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>アップロードあたり 10 ファイル</p>
</li>
<li>
<p>ファイルあたり 50 ページ</p>
</li>
<li>
<p>ファイルあたり 8 MB</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>API 要求あたり 1 ファイル</p>
</li>
<li>
<p>ファイルあたり 50 ページ</p>
</li>
<li>
<p>ファイルあたり 10 MB</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロンプトの制限</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>ドキュメントアクションごとに 30</p>
<div class="paragraph">
<p><strong>[Customize Schema (スキーマをカスタマイズ)]</strong>​ が無効になっている場合。</p>
</div>
</li>
<li>
<p>英語のプロンプト<br>
その他の言語のプロンプトは完全にはサポートされていません。</p>
</li>
<li>
<p>一意のプロンプト</p>
<div class="paragraph">
<p>重複するプロンプト名または指示は許可されていません。</p>
</div>
<div class="paragraph">
<p>汎用ドキュメントアクションでは、​<strong>[Customize Schema (スキーマをカスタマイズ)]</strong>​ が有効になっている場合、重複する手順がサポートされます。</p>
</div>
</li>
<li>
<p>Einstein プロンプトでは要求あたり 128,000 ​<a href="#tokens">トークン</a>​</p>
<div class="openblock">
<div class="content">
<div class="ulist">
<ul>
<li>
<p>PII マスキングが有効になっている場合、Einstein プロンプトでは要求あたり 30,000 トークン</p>
</li>
</ul>
</div>
</div>
</div>
<div class="paragraph">
<p>要求のトークンの合計数には以下が含まれます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>分析するソースドキュメントに含まれるテキスト</p>
</li>
<li>
<p>画像認識機能で分析する画像</p>
</li>
<li>
<p>すべての項目、テーブル、列名 (それらの対応する手順および ​<strong>[Customize Schema (スキーマをカスタマイズ)]</strong>​ で作成されたスキーマを含む) の合計</p>
</li>
<li>
<p>IDP が要求を処理するために使用するトークン (約 1,000)</p>
</li>
</ul>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロンプト応答の制限</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>IDP NLP プロンプトでは 128 文字</p>
</li>
<li>
<p><code>GPT-4o (gpt-4o-2024-05-13)</code>​ を使用する Einstein プロンプトでは、出力として約 3,000 語</p>
</li>
<li>
<p><code>GPT-4o (gpt-4o-2024-08-06)</code>​ または ​<code>GPT-4o Mini (gpt-4o-mini-2024-07-18)</code>​ を使用する Einstein プロンプトでは、出力として約 4,000 語</p>
</li>
<li>
<p><code>Einstein GEMINI-2.0 Flash 001</code>​ を使用する Einstein プロンプトでは、出力として約 6,000 語</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">要求制限</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>要求数が Salesforce 組織の Einstein レート制限を超えると、IDP の実行に失敗します。</p>
<div class="ulist">
<ul>
<li>
<p>Einstein を使用していて、​<strong>[Customize Schema (スキーマをカスタマイズ)]</strong>​ が有効になっている場合: 300 要求/分</p>
</li>
<li>
<p>Einstein を使用していて、​<strong>[Customize Schema (スキーマをカスタマイズ)]</strong>​ が無効になっている場合: (300 / ドキュメントアクションの Einstein プロンプトの数) 要求/分</p>
</li>
</ul>
</div>
</li>
<li>
<p>100 同時ジョブ/分</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドキュメント言語</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>言語サポートは、ドキュメントアクションの選択された大規模言語モデル (LLM) によって異なります。
プロバイダーごとのサポートされている言語のリストについては、以下を参照してください。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://help.openai.com/en/articles/8357869-how-to-change-your-language-setting-in-chatgpt#h_513834920e">OpenAI のサポートされている言語</a></p>
</li>
<li>
<p><a href="https://ai.google.dev/gemini-api/docs/models#supported-languages">Gemini のサポートされている言語</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポーリング制限</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>10 秒間隔で結果を取得<br>
アプリケーションは、10 秒ごとよりも頻繁に結果をポーリングしないようにする必要があります。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックボックス</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">チェックボックス処理の精度は、フォームの複雑さによってモデルごとに異なります。多くの代表的なドキュメントで徹底的にテストして、ユースケースで許容できるパフォーマンスを確認します。チェックボックスを処理するときの各モデルのパフォーマンスについての詳細は、<a href="https://docs.mulesoft.com/jp/idp/supported-models" class="xref page">サポートされるモデル</a>を参照してください。</p></td>
</tr>
</tbody>
</table>

## [](#tokens)トークン使用量と見積

トークンは、大規模言語モデル (LLM) で処理するテキストの単位です。トークンは、入力データを管理可能な単位 (分析および生成できる単位) に分割するために必要不可欠です。トークンの長さを理解するのに役立つ見積換算を次に示します。

- 1 トークン ～ = 4 文字
- 1 トークン ～ = ¾ 語
- 1 ～ 2 文 ～ = 30 トークン
- 1,500 語 ～ = 2048 トークン

画像を分析する場合、モデルごとに異なるトークナイゼーション戦略が使用されます。これはトークンの計算方法に影響します。追加の指針については、各プロバイダーのドキュメントを参照してください。

- [Gemini: 画像のトークン使用量の見積](https://cloud.google.com/vertex-ai/generative-ai/docs/multimodal/image-understanding#image-requirements)
- [OpenAI: 画像のトークン使用量の見積](https://platform.openai.com/docs/guides/images-vision?api-mode=chat)

## [](#ドキュメント保持ポリシー)ドキュメント保持ポリシー

IDP は、ドキュメントファイルを取得してデータを抽出し、必要に応じてドキュメント抽出を処理します。IDP は、次の機能を使用してデータ保持を強化します。

- ドキュメントアクションエディター
    
    IDP は、テストプロセス中にエディターで変更したファイルを一時的に保存し、エディターを閉じた直後にこれらのファイルを削除します。また、IDP はセッションの終了時や新規ファイルのアップロード時に抽出されたデータとファイルを削除します。
- ドキュメントアクション実行エンドポイント
    
    実行エンドポイント API を使用すると、IDP はファイルを S3 バケットに保存し、実行中に抽出されたデータを安全に保存します。

すべての実行に成功すると、IDP はこのデータを 24 時間保持します。人間によるレビューを必要とする実行の場合、ユーザータスクの完了後 7 日間このデータを保持します。IDP は、未完了タスクを 30 日間保持します。現在、これらの保持期間を設定することはできません。

## [](#データレジデンシーポリシー)データレジデンシーポリシー

IDP は、AWS サービス (S3 や RDS など) を使用して、ファイルと抽出されたデータを保存します。現在、IDP では US (バージニア) と EU (フランクフルト、ドイツ) の 2 つリージョンがサポートされています。IDP は、GDPR 要件を満たすために Anypoint コントロールプレーンリージョンに最も近いデータを保存します。たとえば、Anypoint コントロールプレーンが EU リージョンで実行されている場合、IDP はフランクフルトデータセンターのデータを保存します。

## [](#関連情報)関連情報

- [ms-automation-credits-usage-types.adoc](https://docs.mulesoft.com/jp/idp/ms-automation-credits-usage-types)
- [サポートされるモデル](https://docs.mulesoft.com/jp/idp/supported-models)