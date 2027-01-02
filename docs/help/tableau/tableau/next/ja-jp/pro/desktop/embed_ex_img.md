---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e7decdc544f30f853a70cc11341dc233b8fa66b911328df94ff3c9adf068425
title: Tableau Server ビューの埋め込みイメージ
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b757d977657e43039aaba7ea081045d546fdb2de58c88582caaafe39f7d9f05
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau Server ビューの埋め込みイメージ

`<script>` または `<iframe>` タグにビューを埋め込むだけでなく、イメージとしてビューを埋め込むこともできます。イメージを埋め込むと、ビューはインタラクティブでなくなりますが、ページが完全にリロードされるたびに更新され、最新のデータが表示されます。

**注:** このアプローチは、埋め込みイメージにアクセスするユーザーが、Tableau Server を使用したアクティブな Web ブラウザー セッションも持っており、Active Directory を使用して自動的にサインインしている場合にのみ機能します。

1. イメージを埋め込むページに移動します。
2. ページを編集し、`<img>` タグを追加します。ここで、ソースは、ビューで \[共有\]、\[リンクのコピー\] をクリックして取得する URL です。例は次のとおりです。
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">