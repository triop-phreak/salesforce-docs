---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27e047d5e2115bc29c2e16c0d4e54a6366038e93df5d8d6df56f8771c4a3800c
title: API Designer のテキストエディターのプロジェクトのルートファイル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-change-root-file.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-change-root-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 076e564579ab3d25539c729eb688c4f5252c7bb57ee3ad2b140c7f407e9548f6
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# API Designer のテキストエディターのプロジェクトのルートファイル

テキストエディターで作成する API 仕様プロジェクトや API フラグメントプロジェクトでは、1 つのファイルが常に「ルートファイル」として指定されます。 ​**\[Files (ファイル)\]**​ ペインでは、ルートファイルが ​**\[Root file (ルートファイル)\]**​ という表示ラベルが付けられた長方形で示されます。プロジェクトを Anypoint Exchange にパブリッシュすると、ルートファイルにより、プロジェクトのファイルを検証するパーサーのコンテキストが設定されます。

たとえば、RAML API 仕様プロジェクトに 2 つの仕様が含まれていて、それぞれの仕様では ​`!include`​ キーワードを使用して、異なる API フラグメントセットが設定されているとします。これは、プロジェクトにもあります。プロジェクトを Exchange にパブリッシュすると、プロジェクトのすべてのファイルがパブリッシュされます。ただし、Exchange はプロジェクトに含まれる仕様とファイルを検証する必要があります。ルートファイルがないと、Exchange は最初に解析するファイルや解析対象のファイルセットを確認できません。

別の例として、複数のフラグメントが含まれる API フラグメントプロジェクトをパブリッシュするとします。1 つは独立しており、フラグメントの残りのファイルはライブラリフラグメントとその連動関係です。プロジェクトでルートファイルが指定されていない場合、Exchange はファイルを適切に解析できません。この場合、独立したフラグメントをルートファイルとして設定し、そのファイルが単独で解析可能であることを Exchange に示すことができます。または、ライブラリファイルをルートファイルとして設定し、そのファイルから解析を開始して、独立したフラグメントに進む必要があることを Exchange に示すことができます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>API Designer の 2020 年 2 月 8 日リリースの前の作成されたプロジェクトをテキストエディターで初めて開く場合、ルートファイルを設定するように求められます。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#テキストエディターの-api-仕様プロジェクトのルートファイル)テキストエディターの API 仕様プロジェクトのルートファイル

すべての API 仕様プロジェクトは、デフォルトルートファイルを使用して作成されます。プロジェクトに複数の仕様がある場合、ルートファイルを切り替えることができます。

### [](#デフォルトルートファイル)デフォルトルートファイル

API 仕様プロジェクトを作成すると、デフォルトで作成されるファイルがルートファイルとして設定されます。

![「Orders API」という名前の API 仕様プロジェクトのデフォルトルートファイル](/mulesoft/current/ja-jp/design-center/_images/apid-default-root-file-api-spec-project.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>RAML API 仕様プロジェクトの名前は ​<code>Orders API</code>​ です。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>このデフォルトファイルは ​<code>orders-api.raml</code>​ という名前で、ルートファイルとして設定されています (すべての API 仕様プロジェクトにはルートファイルが必要であるため)。</td></tr></tbody></table>

### [](#複数の仕様が含まれる-api-仕様プロジェクトのルートファイルの設定)複数の仕様が含まれる API 仕様プロジェクトのルートファイルの設定

仕様をプロジェクトにインポートすると、API Designer から、その仕様をプロジェクトのルートファイルとして設定するかどうかを尋ねられます。

API 仕様プロジェクトの任意の仕様をそのプロジェクトのルートファイルとして設定できます。たとえば、次の画像は 2 つの仕様が含まれているプロジェクトを示しています。

![2 つの仕様が含まれている API 仕様プロジェクト。現在のルートファイルは、RAML バージョンの仕様です。](/mulesoft/current/ja-jp/design-center/_images/apid-root-file-api-spec-project-multi-specs.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>OAS バージョンのインベントリプロセス API 仕様。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>RAML バージョンのインベントリプロセス API 仕様。このバージョンの仕様が現在ルートファイルとして設定されます。</td></tr></tbody></table>

現在ルートファイルでない仕様の右側にある 3 つのドットをクリックすると、その仕様をルートファイルとして設定するオプションが含まれるメニューが表示されます。

![3 つのドットをクリックすると開くメニューの上部にある \[Set as root file (ルートファイルとして設定)](/mulesoft/current/ja-jp/design-center/_images/apid-root-file-api-spec-project-multi-specs-2.png) オプション。\]

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>クリックするとファイルのアクションメニューが開く 3 つのドット。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>アクションメニューの上部にある ​<strong>[Set as root file (ルートファイルとして設定)]</strong>​ オプション。</td></tr></tbody></table>

## [](#api-フラグメントプロジェクトのルートファイル)API フラグメントプロジェクトのルートファイル

すべての API フラグメントプロジェクトは、デフォルトルートファイルを使用して作成されます。プロジェクトに複数のフラグメントがある場合、ルートファイルを切り替えることができます。

### [](#api-フラグメントプロジェクトのデフォルトルートファイル)API フラグメントプロジェクトのデフォルトルートファイル

API フラグメントプロジェクトを作成すると、デフォルトで作成されるファイルがルートファイルとして設定されます。

![「Retail Common」という名前の API フラグメントプロジェクトのデフォルトルートファイル。](/mulesoft/current/ja-jp/design-center/_images/apid-default-root-file-api-frag-project.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>RAML API フラグメントプロジェクトの名前は Retail Common です。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>このデフォルトファイルは ​<code>retail-common.raml</code>​ という名前で、ルートファイルとして設定されています (すべての API フラグメントプロジェクトにはルートファイルが必要であるため)。</td></tr></tbody></table>

### [](#複数のフラグメントが含まれる-api-フラグメントプロジェクトのルートファイルの設定)複数のフラグメントが含まれる API フラグメントプロジェクトのルートファイルの設定

フラグメントを API フラグメントプロジェクトにインポートすると、API Designer から、そのフラグメントをプロジェクトのルートファイルとして設定するかどうかを尋ねられます。

API フラグメントプロジェクトの任意のフラグメントをそのプロジェクトのルートファイルとして設定できます。たとえば、次の画像は 2 つのフラグメントが含まれていて、最初のフラグメントがルートファイルとして設定されているプロジェクトを示しています。

![2 つのフラグメントが含まれている API フラグメントプロジェクト。](/mulesoft/current/ja-jp/design-center/_images/apid-root-file-api-frag-project-multi-frags.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>ルートファイルとして設定されているフラグメント。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>もう一方のフラグメント。</td></tr></tbody></table>

現在ルートファイルでないフラグメントの右側にある 3 つのドットをクリックすると、そのフラグメントをルートファイルとして設定するオプションが含まれるメニューが表示されます。

![3 つのドットをクリックすると開くメニューの上部にある \[Set as root file (ルートファイルとして設定)](/mulesoft/current/ja-jp/design-center/_images/apid-root-file-api-frag-project-multi-frags-2.png) オプション。\]

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>クリックするとファイルのアクションメニューが開く 3 つのドット。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>アクションメニューの上部にある ​<strong>[Set as root file (ルートファイルとして設定)]</strong>​ オプション。</td></tr></tbody></table>