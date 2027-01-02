---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26b2b20bdda86fe9779f046258795e63f38964bb7f1e927213e202417d5a533d
title: ビューの埋め込みコードへのフィルターの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/embed_filter_add.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/embed_filter_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 459f6ea3fcdb4842e64d1a3541874e2a743e599aba8783b844e7bc99fce996c1
description: Tableau Server 2022
products:
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# ビューの埋め込みコードへのフィルターの追加

> [!TIP]
> 
> Tableau Server 2022.3 以降と Tableau Cloud の埋め込みコードは、埋め込み API v3 を使用するように変更されました。フィルタリングに関する最新情報は、[埋め込み API ヘルプ](https://help.tableau.com/current/api/embedding_api/ja-jp/index.html)の「[ビューのフィルター](https://help.tableau.com/current/api/embedding_api/ja-jp/docs/embedding_api_filter.html)」を参照してください。このトピックの情報は、埋め込みの以前のバージョン (Tableau JavaScript API v1 および v2 を使用) を対象としています。

埋め込みの以前のバージョンを使用したフィルター

希望するデータのみをハイライトするよう、埋め込みビューにフィルター値を含めることができます。たとえば、Web アプリケーションの別の部分から、特定地域のみが表示される売上実績の埋め込みビューへのハイパーリンクを含めるとします。

注:ストーリーは埋め込みフィルターをサポートしていません。

## 1 つのフィールドのフィルター

1 つのフィールドで 1 つのフィルターを通過すると、特定のデータ上の埋め込みビューに迅速にフォーカスできます。

![フィールドに適用されたフィルターを表示する埋め込みビュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/embed_filter3.png)

**Script タグの例:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='800' height='600' style='display:none;'>
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Superstore/Product' /> 
   <param name='filter' value='Region=East' /> 
</object> 

複数のフィルター値を通過させるには、それぞれをコンマで区切ります。例は次のとおりです。

```
<param name='filter' value='Region=East,West' />
```

**Iframe タグの例:**

<iframe src="http://myserver/views/Superstore/Product?:embed=y&Region=East,West" 
width="800" height="600"></iframe> 

## 複数のフィールドのフィルター

元のビューで表示されないフィールドなど、必要なフィールドをいくつでもフィルターできます。

**Script タグの例:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='800' height='600' style='display:none;'>    
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Superstore/Product' /> 
   <param name='filter' value='Region=Central,South&Customer Segment=Consumer,Home Office' /> 
</object> 

**Iframe タグの例:**

<iframe src="http://myserver/views/Superstore/Product?:embed=y&Region=Central,South&Segment=Consumer,Home Office" 
width="800" height="600"></iframe> 

以下の最初のイメージは、ビューで \[共有\]、\[リンクのコピー\] をクリックして取得する URL の例を示しています。

2 つ目のイメージは、`showShareOptions` および `display_count` パラメーターを削除、\[地域\] と \[セグメント\] にフィルター パラメーターを追加、幅および高さパラメーターを追加して URL を変更、iframe に追加し、中部および南部地域から Consumer および Home Office 製品のみを表示する埋め込みリンクを作成する方法を示しています。

![リンクと iframe コード](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/embed_filter_iframe.png)

注:フィルター値にコンマなどの特殊文字が含まれている場合、特殊文字を `\` (バック スラッシュ、`%5c`) の URL エンコード シーケンスとその特殊文字の URL エンコード シーケンスに置き換えます。特殊文字をエスケープするには、バックスラッシュが必要です。たとえば、`\,`(バックスラッシュ、コンマ) の URL エンコード シーケンスは `%5c%2c` です。

## 日付と時刻のフィルター

日付/時刻フィールドでフィルターを使用する場合は、次に示す既定の Tableau 形式を使用して値を含めます。

`yyyy-mm-dd hh:mm:ss`

時刻部分では 24 時間制を使用します。多くのデータベースでは、日付時刻フィールドとしてすべての日付値が保存されているため、日付と共に時刻値を通過させることが必要な場合があります。

**Script タグの例:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'></script> 
<object class='tableauViz' width='800' height='600' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Sales/Sales-Performance' /> 
   <param name='filter' value='Date=2012-12-01' /> 
</object> 

この例では、日付フィールドと日付時刻フィールドの両方をフィルターします。

<param name='filter' value='2012-12-01%2022:18:00' /> 

**Iframe タグの例:**

<iframe src="http://myserver/Sales/Sales­Performance?:embed=yes&Date=2008-12-01%2022:18:00" width="800" height="600"></iframe>

複数の日付をフィルターするには、各日付をコンマで区切ります。

## メジャーのフィルター

1 つまたは複数の値を含めることによって、メジャーをフィルターできます。より大きい、より小さい、または範囲の指定はサポートされていません。次の例では、$100 と $200 の売上のみを表示するようにフィルターします。

**Script タグの例:**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='800' height='600'  style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='Sales/Sales-Performance' /> 
   <param name='filter' value='Profit=100, 200' /> 
</object> 

**Iframe タグの例:**

<iframe src="http://myserver/views/Sales/Sales-Performance?:embed=yes&Profit=100,200" 
width="800" height="600"></iframe>