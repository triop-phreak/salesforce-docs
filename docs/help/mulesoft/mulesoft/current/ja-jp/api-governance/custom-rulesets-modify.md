---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0cb797437fd41d160a34a7a267dfeb3cb76cfd59ef7bf81766b250383e31fcfd
title: パブリッシュされたルールセットの変更によるカスタムルールセットの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-governance/custom-rulesets-modify.md
canonical_url: https://docs.mulesoft.com/jp/api-governance/custom-rulesets-modify
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6932f26a9b1eba2c0002208c9cbec0f523319cfaea572522238ba9815f96f7ac
description: MuleSoft Documentation Site
products:
  - API Governance
latest: true
---
# パブリッシュされたルールセットの変更によるカスタムルールセットの作成

パブリッシュされたルールセットがほとんどのニーズを満たしている場合は、それをカスタムルールセットのベースとなる例として使用することを検討します。

パブリッシュされたルールセットを変更することでカスタムルールセットを作成する手順は、次のとおりです。

1. Anypoint Platform UI を使用して、パブリッシュされたルールセット (「前の」ルールセット) を Exchange からダウンロードします。
2. 必要に応じて、Anypoint CLI を使用して「前の」ルールセット内の​[ルールをリストします](#list-rules)​。
3. ルールセットをコピーし、​[Anypoint CLI を使用](#use-clone-cli)​するか手動でルール (「後の」ルールセット) を変更します。
4. 必要に応じて、Anypoint CLI を使用して「後の」ルールセット内の​[ルールを](#list-rules)​リストします。
5. Anypoint CLI を使用して、カスタムルールセットを検証し、ドキュメントを生成し、パブリッシュします。[カスタムルールセットの検証とパブリッシュ](https://docs.mulesoft.com/jp/api-governance/custom-rulesets-validate-and-publish)を参照してください。

## [](#use-clone-cli)Anypoint CLI を使用したルールの重要度の変更またはルールの有効化/無効化

Anypoint CLI を使用してサンプルルールセットをコピーおよびカスタマイズする方法について、この動画をご覧ください。この動画とドキュメントを使用して、サンプルルールセットのダウンロード、Anypoint CLI を使用したルールの変更、カスタマイズしたルールセットのパブリッシュを開始します。

![](https://play.vidyard.com/mFNbKRLD4Gsm8LK434oXYG.jpg)

## [](#clone-and-modify)Anypoint CLI を使用したルールセットのコピーと変更

Anypoint CLI を使用してカスタムルールセットを作成するには、​`governance:ruleset:clone`​ コマンドを使用します。

#### [](#governance-ruleset-clone)governance:ruleset:clone

`> governance:ruleset:clone [フラグ] <ruleset> <new_title> <new_description>`

このコマンドは、ガバナンスルールセットをコピーして新しいカスタムルールセットを作成し、フラグに基づいて指定された更新をルールに適用します。新しいルールセットが標準出力に書き込まれます。

`new-title`​ パラメーターでは、新しいルールセットのタイトルを指定します。

`new description`​ パラメーターでは、新しいルールセットのタイトルを指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">このコマンドを実行する前に、​<code>governance:ruleset:info</code>​ コマンドを実行して、このコマンドで使用するルール ID 情報を取得します。</td></tr></tbody></table>

このコマンドでは、デフォルトのフラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 65%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--remote</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コピーするルールセットが Exchange でパブリッシュされていること、および ​<code>ruleset</code>​ パラメーターがルールセットのアセット識別子であることを示します。アセット識別子は、Exchange 内の各アセットを一意に識別するグループ ID、アセット ID、およびバージョン (GAV) です。例: <code>&lt;group_id&gt;/&lt;asset_id&gt;/&lt;version&gt;</code>​</p>
</div>
<div class="paragraph">
<p><a href="#exchange-asset-identifiers">Exchange アセット識別子 (GAV) を取得する</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--error=&lt;list_rules_to_move_to_error&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>error</code>​ フラグの後には、ルールセット YAML のエラーの重要度レベルセクションに移動するルールのルール ID が続きます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--warning=&lt;list_rules_to_move_to_warning&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>warning</code>​ フラグの後には、ルールセット YAML の警告の重要度レベルセクションに移動するルールのルール ID が続きます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--info=&lt;list_rules_to_move_to_info&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>info</code>​ フラグの後には、ルールセット YAML の情報の重要度レベルセクションに移動するルールのルール ID が続きます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--remove=&lt;list_rules_to_disable&gt;</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>remove</code>​ フラグの後には、ルールセット YAML でコメントアウトして実質的に無効にするルールのルール ID が続きます。</p>
</div></div></td>
</tr>
</tbody>
</table>

**コマンド例:**

```copy
anypoint-cli-v4 governance:ruleset:clone ~/Downloads/ruleset.yaml 'New Ruleset from Clone' 'Cloned from ruleset.yaml' --warning=operation-default-response,operation-operationId > mynewruleset.yaml

anypoint-cli-v4 governance:ruleset:clone 68ef9520-24e9-4cf2-b2f5-620025690913/anypoint-best-practices/1.0.2 'Custom Anypoint Best Practices' 'Cloned from MuleSoft Anypoint Best Practices' --remote --remove=openapi-tags,operation-tags > my-anypoint-best-practices.yaml
```

## [](#list-rules)Anypoint CLI を使用したルールセットルールのリスト

必要に応じて、次のタイミングで Anypoint CLI を使用してルールをリストします。

- ルールセットの変更前。何を変更するかを決定するのに役立ちます (「前の」リスト)。
- ルールセットの変更後 (「後」のリスト)。「前」のリストと比較して変更すべきものが変更されたことを確認します。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">リダイレクト演算子 (上書きするには ​<code>&gt;</code>​、追加するには ​<code>&gt;&gt;</code>​) を使用して、​<code>info</code>​ コマンドの出力をファイルに書き込み、比較を容易にします。</td></tr></tbody></table>

ルールセットのルールをリストするには、​`governance:ruleset:info`​ コマンドを使用します。

#### [](#governance-ruleset-info)governance:ruleset:info

`> governance:ruleset:info <governance-ruleset> [フラグ]`

このコマンドは、​`governance-ruleset`​ パラメーターで渡されたルールセット定義のルールセットルールをリストします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このコマンドには複数オプションのフラグがあります。コマンドで複数オプションのフラグを使用する場合は、フラグの前にパラメーターを置くか、パラメーターの前に「-- 」(2 つのダッシュの後にスペース) を使用します。</td></tr></tbody></table>

このコマンドでは、デフォルトのフラグ以外に次のフラグも受け入れます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 35%;">
<col style="width: 65%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">フラグ</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>--remote</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>情報を取得するルールセットが Exchange でパブリッシュされていること、および ​<code>ruleset</code>​ パラメーターがルールセットのアセット識別子であることを示します。アセット識別子は、Exchange 内のアセットを一意に識別するグループ ID、アセット ID、およびバージョン (GAV) です。例: <code>&lt;group_id&gt;/&lt;asset_id&gt;/&lt;version&gt;</code>​。ここで、​<code>&lt;version&gt;</code>​ は ​<code>latest</code>​ の特定のバージョンです。バージョンとして ​<code>latest</code>​ を使用する場合、プロファイルの作成後にバージョンがパブリッシュされると、プロファイルはルールセットの最新バージョンを自動的に使用します。</p>
</div>
<div class="paragraph">
<p><a href="#exchange-asset-identifiers">Exchange アセット識別子 (GAV) を取得する</a>​を参照してください。</p>
</div></div></td>
</tr>
</tbody>
</table>

**コマンド例:**

```copy
anypoint-cli-v4 governance:ruleset:info myrulesetfolder/myruleset.yaml

anypoint-cli-v4 governance:ruleset:info 68ef9520-24e9-4cf2-b2f5-620025690913/anypoint-best-practices/1.0.2 --remote

anypoint-cli-v4  governance:ruleset:info 68ef9520-24e9-4cf2-b2f5-620025690913/anypoint-best-practices/latest --remote
```

**出力例:**

Ruleset myrulesetfolder/myruleset.yaml
Ruleset conforms with Dialect
╔═══════════╤═══════════════════════════════════╗
║ Violation │ security-fields-operation-empty   ║
╟───────────┼───────────────────────────────────╢
║ Violation │ access-tokens-oauth2-cleartext    ║
╟───────────┼───────────────────────────────────╢
║ Violation │ insecure-oauth2-grants            ║
╟───────────┼───────────────────────────────────╢
║ Violation │ api-keys-in-cookie                ║
╟───────────┼───────────────────────────────────╢
║ Violation │ api-keys-in-query                 ║
╟───────────┼───────────────────────────────────╢
║ Violation │ api-keys-in-header                ║
╟───────────┼───────────────────────────────────╢
║ Violation │ api-negotiates-authentication     ║
╟───────────┼───────────────────────────────────╢
║ Violation │ insecure-basic-auth               ║
╟───────────┼───────────────────────────────────╢
║ Violation │ bearer-token-cleartext            ║
╟───────────┼───────────────────────────────────╢
║ Violation │ http-token-cleartext              ║
╟───────────┼───────────────────────────────────╢
║ Violation │ oauth2-redirections-non-encrypted ║
╟───────────┼───────────────────────────────────╢
║ Violation │ unknown-security-scheme           ║
╟───────────┼───────────────────────────────────╢
║ Violation │ valid-server-urltemplate          ║
╟───────────┼───────────────────────────────────╢
║ Violation │ valid-oauth2-redirection-urls     ║
╟───────────┼───────────────────────────────────╢
║ Warning   │ unknown-security-scheme           ║
╟───────────┼───────────────────────────────────╢
║ Warning   │ oauth1-deprecated                 ║
╚═══════════╧═══════════════════════════════════╝

## [](#exchange-asset-identifiers)Exchange アセット識別子 (GAV) を取得する

Exchange アセットの GAV を取得するには、次の操作を実行します。

- Exchange CLI を使用している場合、​`exchange:asset:list`​ コマンドを実行します。
- Exchange Web UI を使用している場合、Exchange でアセットを選択し、URL からグループ ID とアセット ID をコピーします。次に、表示しているバージョンのバージョンノードを追加します。たとえば、Exchange の「OpenAPI Best Practices (OpenAPI ベストプラクティス)」ルールセットの GAV は ​`68ef9520-24e9-4cf2-b2f5-620025690913/open-api-best-practices/1.0.1`​ です。

## [](#example-modify-sequence)ルールセットを変更するサンプルコマンドシーケンス

次のサンプルシーケンスを使用して、ルールセットの変更を開始します。フォルダー名、ルールセットファイル名、ルールセットドキュメント ZIP ファイル名などの詳細を独自の詳細に置き換えます。

```console
anypoint-cli-v4 governance ruleset info 68ef9520-24e9-4cf2-b2f5-620025690913/anypoint-best-practices/1.0.2 --remote > before-rules-list (1)

anypoint-cli-v4 governance ruleset clone ~/MyRulesetFolder/myruleset.yaml 'New Ruleset from Clone' 'Cloned from myruleset.yaml' --warning=operation-default-response,operation-operationId > mynewruleset.yaml (2)

anypoint-cli-v4 governance ruleset info ~/MyRulesetFolder/mynewruleset.yaml > after-rules-list (3)
```

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>カスタムバージョンを作成するために変更する、パブリッシュされたルールセットのパブリッシュされたバージョンでのルールをリストします。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>ダウンロードしたルールセット ​<code>myruleset.yaml</code>​ をコピーし、新しいカスタムルールセット ​<code>mynewruleset</code>​ を作成します。​<code>mynewruleset</code>​ の警告セクションに ​<code>operation-default-response</code>​ ルールと ​<code>operation-operationId</code>​ ルールを配置します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>変更されたバージョンのルールセット ​<code>mynewruleset.yaml</code>​ のルールをリストし、ルールが希望どおりであることを確認します。</td></tr></tbody></table>

## [](#次のステップ)次のステップ

ルールセットを変更したら、[カスタムルールセットの検証とパブリッシュ](https://docs.mulesoft.com/jp/api-governance/custom-rulesets-validate-and-publish)を参照してください。

## [](#関連情報)関連情報

- [アセットのダウンロード](https://docs.mulesoft.com/jp/exchange/to-download-an-asset)
- [Exchange アセットの CLI](https://docs.mulesoft.com/jp/anypoint-cli/latest/exchange-assets)