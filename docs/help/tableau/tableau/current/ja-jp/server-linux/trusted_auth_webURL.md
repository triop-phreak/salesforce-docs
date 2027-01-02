---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0952c97f63104d6302a51b8ee839c94d3e1cac95d9c149a2e39cbd33a3030e1
title: チケット付きビューの表示
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93a55ff2bff2d5267a5bd87c75172de0e730fba83617cb65a4c2887d8ed45161
description: Display an embedded view using a trusted ticket.
---
[メイン コンテンツに進む](#main-content)

# チケット付きビューの表示

[POST 要求を作成](https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_webrequ.htm)したら、ビューの場所と Tableau Server からのチケットを Web サーバーに与えるコードを作成する必要があります。この情報はビューの表示に使用されます。この指定方法は、ビューが埋め込まれているかどうかと、Tableau Serverで複数のサイトを実行しているかどうかによって異なります。

**注:** 信頼できるチケットはビューに対して引き換える必要があります。セッションが作成された後、信頼できるチケットで認証されたユーザーは、既定でビューにのみアクセスできます。このようなユーザーは、ワークブック、プロジェクト ページ、またはサーバーでホストされるその他のコンテンツにアクセスすることはできません。この既定値は、tsm `wgserver.unrestricted_ticket` オプションを使用して変更できます。

## Tableau Server ビューの例

次に、ユーザーが Tableau Server を介したアクセスのみを行うビューを指定する方法の例を示します (ビューは埋め込まれていません):

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

Tableau Server で[複数のサイト](https://help.tableau.com/current/server-linux/ja-jp/sites.htm)を実行し、ビューが "既定" サイト以外のサイトにある場合にのみ、 `t/<site_id>` をパスに追加する必要があります。例:

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

Tableau Server URL に表示されるのと同じ大文字/小文字の設定を使用します。

## 埋め込まれたビューの例

次に、埋め込まれたビューの指定方法の例をいくつか示します。埋め込みコードを使用して行うことができる方法は 2 つあるので、両方の方法を以下に示します。どちらを使用するかに関係なく、信頼できる認証に固有の情報がいくつかあり、これらを指定する必要があります。詳細については、[「埋め込みコードの書き出し」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#embed_code.htm)を参照してください。

**注:** 以下の例では埋め込みコードのパラメーターを使用します。詳細については、Tableau ヘルプの[「埋め込みコード用パラメーター」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm#embed_list.htm)を参照してください。

### Script タグの例

**チケット パラメーター**

この例では、次のように `ticket` オブジェクト パラメーターを使用します。

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

次に、複数サイトの Tableau Server の場合に上記の例がどのようになるかを示します。ここで、ビューは `Sales` サイトにパブリッシュされています。

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**パス パラメーター**

`ticket` を使用する代わりに `path` パラメーターを使用すると、ビューの完全パスを明示的に示すことができます。`path` を使用する場合は、TableauJavaScript 埋め込みコードの必須パラメーターである `name` パラメーターも使用する必要はありません。

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

次に、複数サイトのサーバーではない場合の同じ例を示します。`/t/<site_id>` が使用されていることに注意してください。

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### IFrame タグの例

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>