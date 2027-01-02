---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac907f3c822f601412b3220931f34775320f7c03460f475d3a9e2460a6a54937
title: カスタムユーザー定義スキーマを使用したドキュメントの分析
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/idp/analyzing-documents-with-einstein.md
canonical_url: https://docs.mulesoft.com/jp/idp/analyzing-documents-with-einstein
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 192a31612dfc9cffd211909c171acaafbd6a6e32378376b3394a7bbe36fea25e
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
# カスタムユーザー定義スキーマを使用したドキュメントの分析

任意の種別のドキュメントを分析し、汎用ドキュメントアクションを作成して ​**\[Customize Schema (スキーマをカスタマイズ)\]**​ を有効にすることで出力構造を完全にカスタマイズします。Einstein でドキュメントの分析とデータの抽出を行うことができるように、出力項目およびテーブルを定義してプロンプト手順を設定します。

**\[Customize Schema (スキーマをカスタマイズ)\]**​ を有効にすると、IDP が 1 つのプロンプトでドキュメント全体を照会するため、要求と Einstein クレジット消費も削減されます。​**\[Customize Schema (スキーマをカスタマイズ)\]**​ が有効になっていない汎用ドキュメントアクションでは、Einstein に対してプロンプトごとに 1 つの要求が実行されます。

既存のドキュメントアクションでは ​**\[Customize Schema (スキーマをカスタマイズ)\]**​ を有効にできないため、新しい汎用ドキュメントアクションを作成する必要があります。

Einstein では、次の予測モデルがサポートされています。

- OpenAI の ​`GPT-4o (gpt-4o-2024-08-06)`​ LLM
- OpenAI の ​`GPT-4o Mini (gpt-4o-mini-2024-07-18)`​ LLM
- Google の ​`GEMINI-2.0 Flash 001`​ LLM

Einstein は、Salesforce Einstein プラットフォームの一部である Salesforce Einstein Trust Layer を介してこれらのモデルにアクセスします。

ドキュメントアクションエディターの ​**\[Settings (設定)\]**​ をクリックして、ドキュメント分析時に使用するモデルを選択します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">2 月 5 日より前に作成されたドキュメントアクションでは、OpenAI の ​<code>GPT-4o (gpt-4o-2024-05-13)</code>​ のみがサポートされます。モデル選択と新しいモデルを有効にするには、新しいドキュメントアクションを作成してください。使用可能な機能と設定についての詳細は、​<a href="#settings">「ドキュメントアクション設定を定義する」</a>​を参照してください。</td></tr></tbody></table>

_ドキュメントアクション_​は、複数の AI エンジンを使用するマルチステッププロセスで、ドキュメントをスキャンし、項目を除外して、構造化された応答を JSON オブジェクトとして返します。各ドキュメントアクションは、入力として想定されるドキュメントの種別、抽出する項目、応答から除外する項目を定義します。

ドキュメントアクションを作成したら、レビュー担当者を追加してドキュメントアクションを Anypoint Exchange にパブリッシュします。ドキュメントアクションをパブリッシュすると、RPA がドキュメントアクションを実行できるようになります。また、任意の外部システムからコールしてドキュメントを分析できる API も作成されます。

事前作成済みのスキーマを使用する手順については、[事前作成済みのスキーマを使用したドキュメントの分析](https://docs.mulesoft.com/jp/idp/creating-document-actions)を参照してください。

## [](#始める前に)始める前に

1. 次のいずれかの Anypoint 権限があることを確認します。
    
    Manage Actions (アクションの管理)
    
    ユーザーに IDP への完全なアクセス権を付与し、デフォルトですべてのドキュメントアクションのレビュー担当者権限を割り当てます。
    
    Build Actions (アクションの作成)
    
    ユーザーがドキュメントアクションを作成、編集、パブリッシュ、実行し、レビュー担当者をアクションに割り当てることができるようにします。
2. [MuleSoft Anypoint Platform が MuleSoft アセットを Salesforce にパブリッシュできるようにする](https://help.salesforce.com/s/articleView?id=platform.external_services_manage_your_mulesoft_anypoint_platform_connection.htm&type=5)​。
3. [Anypoint Platform で Einstein を有効にする](#access-management::enabling-einstein.adoc)​。

## [](#汎用ドキュメントアクションを作成して-customize-schema-スキーマをカスタマイズ-を有効にする)汎用ドキュメントアクションを作成して \[Customize Schema (スキーマをカスタマイズ)\] を有効にする

ドキュメントを分析し、出力構造を完全にカスタマイズするには、\[Generic (汎用)\] 種別のドキュメントアクションを作成し、​**\[Customize Schema (スキーマをカスタマイズ)\]**​ を有効にします。

1. サイドバーで、​**\[Document Actions (ドキュメントアクション)\]**​ をクリックします。
2. **\[Create New (新規作成)\]**​ をクリックします。
3. **\[Generic (汎用)\]**​ 種別を選択します。
4. **\[Customize Schema (スキーマをカスタマイズ)\]**​ を有効にします。
    
    **\[Customize Schema (スキーマをカスタマイズ)\]**​ を有効にすると、項目およびテーブルを定義して、分析されたドキュメントの構造化出力を作成できます。この機能により、ドキュメントアクションビルダーの項目およびテーブルの拡張プレビューも有効になります。
    
    **\[Customize Schema (スキーマをカスタマイズ)\]**​ が無効になっていても、Einstein プロンプトを設定してドキュメントを分析できます。手順については、[Einstein を使用したデータ抽出の強化](https://docs.mulesoft.com/jp/idp/enhancing-data-extraction-with-einstein)を参照してください。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content"><strong>[Customize Schema (スキーマをカスタマイズ)]</strong>​ を有効にしないでドキュメントアクションを作成すると、Einstein クレジット消費が最適化されず、プロンプトが発生するたびに、LLM に対する 1 つの API コールとみなされます。</td></tr></tbody></table>
5. 名前を入力して、​**\[Create (作成)\]**​ をクリックします。

次に、抽出する項目およびテーブルを追加します。

## [](#抽出する項目を追加する)抽出する項目を追加する

抽出する項目を設定して出力ドキュメントの構造を定義する手順は、次のとおりです。

1. ドキュメントアクションビルダーで、​**\[Select Files (ファイルを選択)\]**​ をクリックし、抽出のサンプルまたはモデルとして使用するファイルを選択します。
2. **\[Outputs (出力)\]**​ パネルで ​**\[Fields (項目)\]**​ タブを選択します。
3. **\[Start from Scratch (最初から作成)\]**​ をクリックして、最初の項目を追加します。
4. 項目とプロンプトの名前を入力します。
    
    プロンプトを設定しない場合、Einstein によってドキュメントがスキャンされ、項目に最適なデータが自動的に抽出されます。ただし、出力をテストし、抽出された項目が想定される結果と一致していることを確認してください。プロンプトを設定する場合、その項目の入力方法に関する具体的な手順を Einstein に提供します。
5. **\[Add New (新規追加)\]**​ をクリックして、引き続き項目を追加します。
6. **\[Run (実行)\]**​ をクリックし、抽出の結果を確認します。
7. **\[Save (保存)\]**​ をクリックします。

## [](#抽出するテーブルを追加する)抽出するテーブルを追加する

テーブルからのデータ抽出を設定する手順は、次のとおりです。

1. ドキュメントアクションビルダーで、​**\[Select Files (ファイルを選択)\]**​ をクリックし、抽出のサンプルまたはモデルとして使用するファイルを選択します。
    
    サンプルファイルがすでに読み込まれている場合は、このステップをスキップします。
2. **\[Outputs (出力)\]**​ パネルで ​**\[Tables (テーブル)\]**​ タブを選択します。
3. **\[Start from Scratch (最初から作成)\]**​ をクリックして、最初のテーブルを追加します。
4. 必要に応じてテーブルとプロンプトの名前を入力し、抽出するデータを設定します。
5. **\[Add New Column (新しい列を追加)\]**​ をクリックして、名前を入力し、列のプロンプトを入力します。
    
    - テーブルが完成するまで、引き続き列を追加します。
6. 設定するテーブルがまだある場合、​**\[Add New (新規追加)\]**​ をクリックして、テーブル列を追加する手順を繰り返します。
7. **\[Run (実行)\]**​ をクリックし、抽出の結果を確認します。
8. **\[Save (保存)\]**​ をクリックします。

ドキュメントの出力スキーマの設定が完了したら、レビュー担当者を追加してドキュメントアクションをパブリッシュします。

## [](#settings)ドキュメントアクション設定を定義する

ドキュメントアクションを作成したら、​**\[Settings (設定)\]**​ をクリックして設定します。使用可能な設定は、ドキュメントアクションを作成したタイミングによって異なります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-middle">設定</th>
<th class="tableblock halign-left valign-middle">説明</th>
<th class="tableblock halign-left valign-middle">使用可能になるタイミング</th>
<th class="tableblock halign-left valign-middle">考慮事項</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><strong>Model (モデル)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>このドキュメントアクションを実行するときに使用する予測大規模言語モデル (LLM) を選択します。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>2025 年 2 月 5 日</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>ドキュメント処理のニーズに最も適したモデルを選択してください。各モデルについての詳細は、<a href="https://docs.mulesoft.com/jp/idp/supported-models" class="xref page">サポートされるモデル</a>を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><strong>PII Masking (PII マスキング)</strong></p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>ドキュメントを予測モデルに送信する前にそれらの個人情報をマスクします。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>2025 年 2 月 5 日</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>Salesforce 組織の設定は、この設定よりも優先されます。</p>
</li>
<li>
<p>文字制限が要求あたり 120,000 文字に削減されます。</p>
<div class="paragraph">
<p>詳細は、​<a href="https://docs.mulesoft.com/jp/idp/quotas-and-limits#prompt-limits" class="xref page">「プロンプトの制限」</a>​を参照してください。</p>
</div>
</li>
<li>
<p>[Image Recognition (画像認識)] と同時に使用することはできません。</p>
</li>
<li>
<p>詳細は、 <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&amp;type=5">「Einstein Trust Layer」</a>​を参照してください。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p><strong>Image Recognition (画像認識)</strong>​</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>ドキュメント内の画像をモデルで読み取って解釈できるようにします。</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="paragraph">
<p>2025 年 5 月 8 日</p>
</div></div></td>
<td class="tableblock halign-left valign-middle"><div class="content"><div class="ulist">
<ul>
<li>
<p>選択されたモデルによっては、Einstein クレジット消費が増加する可能性があります。</p>
<div class="paragraph">
<p>クレジットの使用と消費については、Salesforce アカウントエグゼクティブにお問い合わせください。</p>
</div>
</li>
<li>
<p>[PII Masking (PII マスキング)] と同時に使用することはできません。</p>
</li>
<li>
<p>チェックボックス処理の精度は、フォームの複雑さによってモデルごとに異なります。</p>
<div class="paragraph">
<p>チェックボックスを処理するときの各モデルのパフォーマンスについての詳細は、<a href="https://docs.mulesoft.com/jp/idp/supported-models" class="xref page">サポートされるモデル</a>を参照してください。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">すべての新機能にアクセスするには、新しいドキュメントアクションを作成してください。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [レビュー担当者の追加](https://docs.mulesoft.com/jp/idp/adding-reviewers)
- [ドキュメントアクションのパブリッシュ](https://docs.mulesoft.com/jp/idp/publishing-document-actions)
- [事前作成済みのスキーマを使用したドキュメントの分析](https://docs.mulesoft.com/jp/idp/creating-document-actions)
- [RPA Overview](https://docs.mulesoft.com/rpa-home/)