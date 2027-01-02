---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0a478bff5dd9c1cf06250f23fb8bede1794f8769680cd6fe00ea0b6e410133b1
title: "フロー内のデータに基づく値の保存と再利用 (Flow Designer):page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-store-data-top.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-store-data-top
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ff5b8d842784039195c3b10d7e2240cc4ded14f22e85bd9ebbb66082016c47e
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# フロー内のデータに基づく値の保存と再利用 (Flow Designer):page-support-status: eolScheduled

変数を使用して値を保存し、Mule アプリケーションのフロー内で使用できます。変数を作成したら、フロー内の後続のあらゆるカードでその変数を使用できます。

値を変数に保存する方法は 2 つあります。

[カードの出力のすべてまたは一部を変数に保存](https://docs.mulesoft.com/jp/design-center/to-create-and-populate-a-variable)​

Set Variable カードを使用して変数を作成し、カードの出力からのデータを保存または操作できます。その後、変数を使用して後のカードでデータを再利用できます。

[カードの出力全体を変数に保存](https://docs.mulesoft.com/jp/design-center/fd-store-reuse-output)​

出力をフロー内の次のカードに渡すのではなく、カードの出力を保存できます。通常、カードは、入力として受け取ったデータとは異なるデータを出力します。ただし、対象変数を作成した場合、カードはその出力を (そのまま、削減して、または操作して) 対象変数に保存し、対象変数と、入力として受け取ったメッセージと同じメッセージを次のカードに渡します。