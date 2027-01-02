---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 113cf5e4133b048483b1605785b5465bda3c72df80424f6669e69884ebf1599d
title: 複数の埋め込みビューの読み込み順序の制御
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ffe09fd05b0d487698b7446e16ca1968d171bfb5da2837daae2e70792cc527e
description: Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 複数の埋め込みビューの読み込み順序の制御

> [!TIP]
> 
> Tableau Server 2022.3 以降と Tableau Cloud の埋め込みコードは、埋め込み API v3 を使用するように変更されました。埋め込みに関する最新情報については、「[埋め込み API ヘルプ](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html)」を参照してください。このトピックの情報は、埋め込みの以前のバージョン (Tableau JavaScript API v1 および v2 を使用) を対象としています。

埋め込みの前のバージョンを使用したロード順序の制御

ビューを操作するユーザーに対して、複数のビューを読み込む順序を制御できます。Tableau JavaScript ファイルに依存する埋め込みコードを使用する場合にのみ、この機能にアクセスできます。

次の例では、2 つのビューが埋め込まれます。2 番目のビューが最初に読み込まれ、一番上のビューがその次に読み込まれます。複数のビューを埋め込み、そのすべてに同じ読み込み順序の値を指定するか、読み込み順序パラメーターを指定しない場合、ビューはページに表示される順序で読み込まれます。

**Script タグの例**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/TopPerformers' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' /> 
   <param name='filter' value='Salesperson=Top 5' /> 
   <param name='load-order' value='0' /> 
</object> 
<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/SalesScoreCard' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' />  
   <param name='load-order' value='-1' /> 
</object>