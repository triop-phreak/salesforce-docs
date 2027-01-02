---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f95bb526b9f4879910b1cb02df64a0b4fe65ff3cc95c7e930fcd3d3cf7c81f0
title: 専用ロードバランサーのマッピングルール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/lb-mapping-rules.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/lb-mapping-rules
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 392458e3821c212053509723883b16ca7158ec6299554cb6e60e5289ea2419a8
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# 専用ロードバランサーのマッピングルール

CloudHub 専用ロードバランサー (DLB) は、クライアントからの要求を VPC 内でデプロイされている Mule アプリケーションに転送します。 _マッピングルール_​により、DLB が受信する要求を (HTTP ホストヘッダーによって一致ルールを特定して) 異なる Mule アプリケーション名とドメインに転送できます。

マッピングルールは、DLB の作成時に定義するか、または Runtime Manager、コマンドラインインターフェース (CLI)、CloudHub API を使用して既存の DLB に追加できます。

シンプルな一致ルールを作成する場合、1 つの入力アドレスが定義済みの出力 (アプリケーションのエンドポイント) に一致します。 リテラル一致の代わりにパターンを使用して、変数のような入力テキストをエンドポイントに対して照合することができます。

ルールの優先度は順序によって決まります。 リスト中で最初に一致したルールが適用されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">マッピングルールを定義していない場合、DLB はデフォルトのマッピングルールを作成して使用します。 デフォルトのマッピングルールは後で変更できます。</td></tr></tbody></table>

## [](#マッピングルールの作成)マッピングルールの作成

マッピングルールは、証明書の共通名 (CN) で識別されるロードバランサーの SSL エンドポイントの属性です。

マッピングルールを作成すると証明書が関連付けられます。

- Runtime Manager
    
    マッピングルールは証明書の定義内で定義します。
- CLI または CloudHub API
    
    証明書の CN を指定する必要があります。
    
    証明書名を省略すると、マッピングはデフォルトのエンドポイントに追加されます。

### [](#runtime-manager-でのマッピングルールの作成)Runtime Manager でのマッピングルールの作成

Runtime Manager を使用して DLB の SSL エンドポイントでマッピングルールを作成する手順は次のとおりです。

1. Anypoint Platform の ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Load Balancers (ロードバランサー)\]**​ を選択します。
3. ロードバランサー名をクリックして、証明書名をクリックします。
4. **\[URL Mapping Rules (URL マッピングルール)\]**​ セクションで ​**\[Add New Rule (新規ルールを追加)\]**​ をクリックします。
    
    ![\*\[Add New Rule (新規ルールを追加)\]\* アイコンとマッピングルールの作成に必要な項目](_images/cloudhub-dlb-mapping-rules.png)
    
    Figure 1. このスクリーンショットは、(​**1**​) ​**\[Add New Rule (新規ルールを追加)\]**​ アイコンと (​**2**​) マッピングルールの作成に必要な項目を示しています。
5. 次の項目に入力します。
    
    - **Input Path (入力パス)**​ (​`inputUri`​)
        
        クライアントが要求する URI (例: `/{app}/`​)
        
        入力 URI は、ロードバランサーのホストヘッダーに付加されます。
    - **Target App (対象アプリケーション)**​ (​`appName`​)
        
        要求を処理する CloudHub アプリケーションの名前 (例: `{app}-example`​)
    - **Output Path (出力パス)**​ (​`appURI`​)
        
        アプリケーションに渡す URI 文字列 (例: `/`​)
        
        出力パスではパターンを指定することはできません。
    - **Protocol (プロトコル)**​ (​`upstreamProtocol`​)
        
        アプリケーションがリスンするプロトコル:
        
        - `http`​ (ポート 8091)
        - `https`​ (ポート 8092)
        - `ws`​ WebSockets (ポート 8091)
        - `wss`​ SSL/TLS 経由の WebSockets (8092)
        
        デフォルトでは、ロードバランサーは HTTPS で外部要求をリスンし、HTTP でワーカーと内部的に通信します。VPC で HTTPS をリスンするように Mule アプリケーションを設定してある場合は、マッピングルールリストを作成するときに ​**\[Protocol (プロトコル)\]**​ を ​`https`​ に設定します。

この DLB では、項目の値とクライアントの要求を使用して対象アプリケーションに送信されるパスを生成します。

たとえば、クライアントの要求が ​`<domain.com>/hello/world/`​ でマッピングルール項目が次のように設定されているとします。

- **Input Path (入力パス)**​: `/hello/`
- **Target App (対象アプリケーション)**​: `myApp1`
- **Output Path (出力パス)**​: `/test/`

この DLB では出力パスの値 (​`/test/`​) を使用し、クライアントの要求から入力パスに一致するセクション (​`/hello/`​) を削除して、残り (​`/world/`​) をクライアントの要求に追加します。 次に、生成されたパス (​`/test/world/`​) を対象アプリケーション (​`myApp1`​) に送信します。

入力パスを定義するときは、パターンまたはリテラル文字列を仕様できます。 出力パスの場合は、リテラル文字列のみを使用できます。

### [](#cli-を使用したマッピングルールの作成)CLI を使用したマッピングルールの作成

CLI を使用して DLB でマッピングルールを作成する手順は次のとおりです。

```text
cloudhub load-balancer mappings add [options] <name> <index> <inputUri> <appName> <appUri> [certificateName]
```

[「cloudhub load-balancer mappings add」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-mappings-add)​を参照してください。

### [](#cloudhub-api-を使用したマッピングルールの作成)CloudHub API を使用したマッピングルールの作成

CloudHub CLI を使用して DLB でマッピングルールを作成する手順は次のとおりです。

```text
anypoint.mulesoft.com/cloudhub/api/organizations/{orgid}/loadbalancers/{loadbalancerId}
```

[「CloudHub API」](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/version/V1/pages/home/)​を参照してください。

## [](#マッピングルールでのパターンの使用)マッピングルールでのパターンの使用

_パターン_​は、入力テキストを照合するためのテンプレートを定義する文字列です。 中括弧 (​`{ }`​) の値は変数として処理されます。

- 変数の​**名前**​では、小文字の英文字 (​`a-z`​) のみを使用できます。
- 変数の​**値**​には、​`a-z0-1.&?-_`​ の文字を含めることができますが、スラッシュ (​`/`​) を含めることはできません。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">DLB では、​<strong>[Output Path (出力パス)]</strong>​ (​<code>appURI</code>​) ではパターンをサポートしていません。</td></tr></tbody></table>

### [](#url-マッピング)URL マッピング

**Input Path (入力パス)**​ としてアプリケーション名を渡し、CloudHub のアプリケーション名に直接マップできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ルール番号</th>
<th class="tableblock halign-left valign-top"><strong>Input Path (入力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Target App (対象アプリケーション)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Output Path (出力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Protocol (プロトコル)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/{app}/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>{app}</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
</tbody>
</table>

このルールは ​`lb-demo.lb.anypointdns.net/{app}`​ への要求をマップして ​`{app}.cloudhub.io`​ にリダイレクトします。 `{app}`​ のパターンは、インバウンド要求で渡すアプリケーション名と一致します。

### [](#ホストマッピング)ホストマッピング

SSL エンドポイントで ​`*.example.com`​ のような [ワイルドカード証明書](https://en.wikipedia.org/wiki/Wildcard_certificate)​を設定してある場合、​`subdomain`​ 変数を使用して任意のサブドメインをマップできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ルール番号</th>
<th class="tableblock halign-left valign-top"><strong>Input Path (入力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Target App (対象アプリケーション)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Output Path (出力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Protocol (プロトコル)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>{subdomain}</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>https</p>
</div></div></td>
</tr>
</tbody>
</table>

このルールは、​`example.com`​ のサブドメインに渡される要求を対応する ​`appName`​ に自動的にマップします。

- `api.example.com`​ を渡すと、​`api.cloudhub.io`​ にリダイレクトされる。
- `application.example.com`​ を渡すと、​`application.cloudhub.io`​ にマップされる。

`subdomain`​ 変数では、SSL エンドポイントの [サブジェクト代替名](https://en.wikipedia.org/wiki/Subject_Alternative_Name)​ (SAN) を使用することもできます。

DLB を介して任意のサブドメインのアプリケーション名を渡すことができるワイルドカード証明書を使用する代わりに、許可されるサブドメイン名を指定できます。 これを行うには、証明書の共通名に対して SAN を設定する必要があります。 `subdomain`​ 変数を使用してドメイン名のサブドメイン部分をアプリケーションにマップできます。

この例には以下が含まれます。

- 2 つのデプロイ済みアプリケーション:
    
    - `dev-app`
    - `qa-app`
- 以下の SAN が設定された SSL エンドポイント:
    
    - `dev.example.com`
    - `qa.example.com`
- マッピングルール:
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ルール番号</th>
<th class="tableblock halign-left valign-top"><strong>Input Path (入力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Target App (対象アプリケーション)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Output Path (出力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Protocol (プロトコル)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>{subdomain}-app</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>https</p>
</div></div></td>
</tr>
</tbody>
</table>

このルールは、ドメイン名のサブドメイン部分をアプリケーション名にマップします。

- `dev.example.com`​ は ​`dev-app.cloudhub.io`​ にリダイレクトされます。
- `qa.example.com`​ は ​`qa-app.cloudhub.io`​ にリダイレクトされます。

## [](#リテラル-11-マッピングの使用)リテラル 1:1 マッピングの使用

パターンを使用する代わりに、リテラルアプリケーション名をマップできます。 この場合、ルールはアプリケーションと正確に一致する必要があります。

このルールは、デフォルトのロードバランサー ​`lb-demo.lb.anypointdns.net`​ を CloudHub のアプリケーション ​`myApp.cloudhub.io`​ に直接マップします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ルール番号</th>
<th class="tableblock halign-left valign-top"><strong>Input Path (入力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Target App (対象アプリケーション)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Output Path (出力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Protocol (プロトコル)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>myApp</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
</tbody>
</table>

このルールは、入力 URI が ​`/misc/myhellotest/v1/ping`​ の場合は ​`dev-misc-myhellotest-v1-myapp`​ アプリケーションと一致しますが、​`/misc/myhellootest/v1/ping`​ の場合は一致しません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ルール番号</th>
<th class="tableblock halign-left valign-top"><strong>Input Path (入力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Target App (対象アプリケーション)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Output Path (出力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Protocol (プロトコル)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/{layera}/{domaina}/v{versiona}/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>dev-{layera}-{domaina}-{versiona}-myapp</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
</tbody>
</table>

**\[Input Path (入力パス)\]**​ を、定義したパターンではなく静的な文字列に変更することで、リテラル 1:1 マッピングを複数のアプリケーションに対して使用することもできます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ルール番号</th>
<th class="tableblock halign-left valign-top"><strong>Input Path (入力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Target App (対象アプリケーション)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Output Path (出力パス)</strong></th>
<th class="tableblock halign-left valign-top"><strong>Protocol (プロトコル)</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/v1/applicationX</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>application-x</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/v1/applicationY</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>application-y</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>3</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/v2/applicationx</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>application-x-v2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#マッピングルールの優先度)マッピングルールの優先度

各ルールで優先度を定義します。 リスト内では、先にあるルールの方が後のルールより優先されます。

DLB は、さらに一致精度の高いルールがリストの後の方にある場合でも、常に最初に一致したルールを使用します。 ルールを作成する場合は、複数のルールが互いに上書きしてしまわないように、各ルールの順序に注意してください。

次の例では、​`/api/v1/secondapp`​ という URL を ​`default-app`​ アプリケーションにマップしています。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Priority (優先度)</th>
<th class="tableblock halign-left valign-top">Input Path (入力パス)</th>
<th class="tableblock halign-left valign-top">Target App (対象アプリケーション)</th>
<th class="tableblock halign-left valign-top">Output Path (出力パス)</th>
<th class="tableblock halign-left valign-top">プロトコル</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>default-app</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1/secondapp/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>second-app</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
</tbody>
</table>

ルールが ​`second-app`​ のみと一致するようにするには、ルールの優先度を次のように定義する必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.5%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 12.5%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Priority (優先度)</th>
<th class="tableblock halign-left valign-top">Input Path (入力パス)</th>
<th class="tableblock halign-left valign-top">Target App (対象アプリケーション)</th>
<th class="tableblock halign-left valign-top">Output Path (出力パス)</th>
<th class="tableblock halign-left valign-top">プロトコル</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1/secondapp/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>second-app</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>2</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>default-app</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>/api/v1/</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>http</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#runtime-manager-でのマッピングルールの優先度の変更)Runtime Manager でのマッピングルールの優先度の変更

Runtime Manager でマッピングルールの優先度を変更するための手順は次のとおりです。

1. Anypoint Platform の ​**\[Runtime Manager\]**​ を選択します。
2. 左側のメニューで ​**\[Load Balancers (ロードバランサー)\]**​ を選択します。
3. ロードバランサー名をクリックして、証明書名をクリックします。
4. **\[URL Mapping Rules (URL マッピングルール)\]**​ セクションで、ルールにマウスポインターを置いてハンドルを表示します。
    
    ![マッピングルールの順序を変更するために使用するハンドル](/mulesoft/current/ja-jp/cloudhub/_images/cloudhub-dlb-mapping-rules-reorder.png)
    
    Figure 2. 矢印は、マッピングルールの順序を変更するために使用するハンドルを示しています。
5. ハンドルをクリックしてドラッグすることで、リスト内でルールを上下に移動します。
6. **\[Done Editing (編集完了)\]**​ をクリックします。

### [](#cli-を使用したマッピングルールの優先度の変更)CLI を使用したマッピングルールの優先度の変更

CLI でマッピングルールを作成するときにマッピングルールの優先度を指定するには、​`index`​ 値を使用します。 インデックス ​`0`​ のルールが最高の優先度となります。割り当てられたインデックスが大きいほど、優先度は低くなります。

[「cloudhub load-balancer mappings add」](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-mappings-add)​を参照してください。

### [](#cloudhub-cli-を使用したマッピングルールの優先度の変更)CloudHub CLI を使用したマッピングルールの優先度の変更

API を使用してマッピングルールを作成する場合は、優先度を指定することはできません。 新たに作成されたルールは、リストの末尾に付加されます。 後でロードバランサーエンドポイントに ​`PATCH`​ 要求を送信することで、ルールの順序を変更できます。

```text
anypoint.mulesoft.com/cloudhub/api/organizations/{orgid}/loadbalancers/{loadbalancerId}
```

ロードバランサー ID を調べるには、エンドポイントに対して GET 要求を実行します。

```text
/organizations/{orgid}/loadbalancers
```

## [](#関連情報)関連情報

- [CloudHub 専用ロードバランサー](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli)
- [CloudHub API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/version/V1/pages/home/)
- [証明書の追加](https://docs.mulesoft.com/jp/cloudhub/lb-cert-upload)
- [許可リスト](https://docs.mulesoft.com/jp/cloudhub/lb-allowlists)