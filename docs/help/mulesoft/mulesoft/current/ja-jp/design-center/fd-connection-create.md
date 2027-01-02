---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 811f5768e525900145e775e2f78f408d34a893e632bd2759c7684c0f892b5810
title: "コネクタの設定への接続の追加:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-connection-create.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-connection-create
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12941f3313167fb5df578ebb4805f8c49c0bf5d770b18481838a432e81720c07
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# コネクタの設定への接続の追加:page-support-status: eolScheduled

_接続_​は、実行中の Mule アプリケーションがコネクタを介して特定のシステムに接続するときに使用する必要のある保存済みの情報セットです。コネクタをフローに追加するときに接続を作成する場合もあります。

![Mule アプリケーションプロジェクトへのコネクタの追加に関するフローチャート](/mulesoft/current/ja-jp/design-center/_images/fd-flowchart-configuration.png)

Figure 1. このフローチャートは、コネクタを Mule アプリケーションプロジェクトに追加するステップを示しています。これらのステップに接続の作成が含まれる場合もあります。

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>コネクタをフローに追加するときに、​<em>設定</em>​ (接続が含まれる情報セット) を作成します。使用できる設定が存在する場合、その設定を選択できます。ただし、コネクタ設定がまだ存在していない場合や、既存の設定がユースケースに適していない場合、設定を作成する必要があります。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>設定を作成する部分では、Mule アプリケーションの実行時にシステムに接続するためにコネクタで使用する必要のある接続を指定します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>このコネクタ種別にすでに接続が存在している場合、設定を作成するためのダイアログが開いたときに接続のリストが表示されます。ダイアログでは、接続を作成することもできます。たとえば、Database Connector のインスタンスを追加する場合、Flow Designer で ​<strong>[Database Configuration (データベース設定)]</strong>​ ダイアログが開きます。このコネクタ種別にすでに接続が存在している場合、このダイアログにデータベースへの接続のリストが表示されます。ダイアログでは、データベースへの接続を作成することもできます。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>[Add connection (接続を追加)]</strong>​ ボタンをクリックして接続を作成します。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td>コネクタの設定ダイアログに戻り、必要に応じて ​<strong>[Advanced (詳細)]</strong>​ セクションの項目の値を指定します。</td></tr></tbody></table>

接続に関するオプションが表示される設定ダイアログの部分は次のようになります。

![リストとオプションの場所](/mulesoft/current/ja-jp/design-center/_images/fd-connection-add.png)

Figure 2. **\[Database Configuration (データベース設定)\]**​ ダイアログの部分には、データベースへの接続のリストと、データベースへの接続を作成するためのオプションが表示されます。

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>既存の各接続には、接続が作成されたおおよそのタイミングと作成者のユーザー ID が表示されます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>[Add connection (接続を追加)]</strong>​ オプションでは、接続を作成できます。</td></tr></tbody></table>

設定を編集する場合や、コネクタの追加設定を作成する場合でも、接続を作成できます。

![接続を追加する場所](/mulesoft/current/ja-jp/design-center/_images/fd-edit-switch-configs.png)

Figure 3. コネクタの設定ダイアログを開いたり、接続を追加したりできる場所。

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>コネクタの設定が少なくとも 1 つある場合、コネクタカードの上部はこのようになります。設定を編集したり、別の設定に切り替えたりできます。設定を編集する場合、設定ダイアログが開き、接続を作成できます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>別の設定に切り替えるオプションを選択すると、カードの上部がこのように変わります。​<strong>[Add (追加)]</strong>​ をクリックしてコネクタの設定ダイアログを開き、接続を作成できます。</td></tr></tbody></table>

## [](#コネクタの設定に接続を追加する)コネクタの設定に接続を追加する

1. フローに追加したコネクタの設定ダイアログで ​**\[Add connection (接続を追加)\]**​ をクリックします。
2. 接続にわかりやすい一意の名前を付けます。
3. 接続を自分やビジネスグループの他のユーザーが他のプロジェクトで使用できるようにするには、​**\[Share this connection with my business group (この接続をビジネスグループと共有)\]**​ チェックボックスをオンにします。
    
    ![「Share this connection with my business group (この接続をビジネスグループと共有)」 チェックボックスの場所](/mulesoft/current/ja-jp/design-center/_images/fd-connection-checkbox.png)
    
    Figure 4. **\[Share this connection with my business group (この接続をビジネスグループと共有)\]**​ チェックボックスは、​**\[Connector Name (コネクタ名)\]**​ 項目の後にあります。
4. 作成する接続の種別を選択します。
    
    項目については、Mule アプリケーションプロジェクトに追加するコネクタのドキュメントを参照してください。
5. **\[Save (保存)\]**​ をクリックします。
    
    コネクタの設定ダイアログに戻ります。追加した接続が、使用する設定の接続として選択されます。
6. **\[Save (保存)\]**​ をクリックしてキャンバスに戻ります。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>設定ダイアログで誤って ​<strong>[Cancel (キャンセル)]</strong>​ をクリックした場合でも、作成した接続は削除されません。設定ダイアログを再度開き、新しい接続を選択できます。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#関連情報)関連情報

- [コネクタからシステムへの接続](https://docs.mulesoft.com/jp/design-center/fd-connections)
- [コネクタとモジュール (Mule 4 用)](https://docs.mulesoft.com/connectors/)