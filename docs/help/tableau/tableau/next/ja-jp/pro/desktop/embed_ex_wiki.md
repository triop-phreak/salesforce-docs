---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f675be5e0a0a60df7ad33bdcc1c787435b2fe503a1c562ee86abd00139969dc
title: ウィキへのビューの埋め込み
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 368dbdc087b1267c35ad6c90bbda08994ef9d7d2b49d8d7294ed8da4d4ec6186
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ウィキへのビューの埋め込み

`<iframe>` タグ内にビューを配置することによって、ウィキやその他の Web ページにビューを簡単に埋め込むことができます。

1. ビューを埋め込むウィキ ページに移動します。
2. ページを編集し、`<iframe>` を追加します。ここで、ソースは、ビューで \[共有\]、\[リンクのコピー\] をクリックして取得する URL です。例は次のとおりです。
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. 変更内容を保存します。
    
    Tableau Server を使用しており、それと Wiki の両方が Active Directory を使用してユーザーを自動的に認証するように設定されている場合、ビューは即座に表示されます。それ以外の場合、ユーザーはサインインを求められ、サインイン後にビューを表示できます。
    
    ![ユーザー名とパスワードのフィールドがある Tableau サインイン ページ。](/tableau/next/ja-jp/pro/desktop/ja-jp/Img/embedded14.png)