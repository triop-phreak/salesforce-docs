---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 183ac00332b305cd307201b394e6f6f4a43ac40010130cd9ab9e48d5143e3f1e
title: 指定した XML 属性の削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.3/dataweave-cookbook-remove-certain-xml-attributes.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-remove-certain-xml-attributes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f9fd028e3d3eaa446cc69b4abe2d2086697366719e0a5c6f75c7902350e0d0a4
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.3"
latest: false
---
# 指定した XML 属性の削除

XML タグ内から機密データが含まれていることがわかっている特定の属性を削除できます。この DataWeave の例では、渡される要素とその子から特定の XML 属性を削除する関数を DataWeave ヘッダーで定義します。 開始する前に、DataWeave バージョン 2 (​`%dw 2.0`​) は Mule 4 アプリケーションを対象とすることに注意してください。Mule 3 アプリケーションの場合、Mule 3.9 ドキュメントセットの DataWeave バージョン 1 (​[`%dw 1.0`](#3.9@mule-runtime::dataweave-examples.adoc)​) の例を参照してください。他の Mule バージョンの場合は、目次の Mule Runtime バージョンセレクターを使用できます。

この例では、以下を使用します。

- 各要素を調べる ​`mapObject`​。
- XML 要素の属性を参照する ​`@`​。
- 存在している XML 属性のみをリストし、子要素がオブジェクトである場合にのみ関数を再帰的にコールする ​`if`​ および ​`else`​。
- 子が ​`Object`​ 型かどうかをチェックする ​`is`​。
- XML 属性のリストから要素を削除する ​`-`​。
- 値がない場合に出力 XML に自己終了タグが表示されるようにする出力ディレクティブの ​`inlineCloseOn="empty"`​。

入力内の親 ​`users`​ オブジェクトまたは子 ​`user`​ オブジェクトにキーが ​`password`​ の属性が含まれる場合、​`removeAttributes`​ によってオブジェクトからその属性が削除されます。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/xml inlineCloseOn="empty"
var removeAttribute = (element,attrName) ->
  element mapObject (value, key) -> {
    // Pass the name of the key of the input object,
    // for example, whether the key is "users" or "user",
    // and use @() to remap the XML attributes.
    (key) @(
        (
          // If the element contains attributes (key.@?),
          // remove any attribute that has the provided key,
          // "password".
          if (key.@?)
            (key.@ - attrName)
          // Otherwise, do nothing.
          else {}
        )
    ) :
    // If the value of the input object contains one or
    // more objects, apply removeAttribute to remove any
    // attribute with the key "password" from those objects.
    if (value is Object)
      removeAttribute(value, attrName)
    // Otherwise, return the value of the input object.
    else value
  }
---
removeAttribute(payload, "password")
```

入力 XML ペイロード:

```xml
<users>
  <user username="Julian" password="1234"/>
  <user username="Mariano" password="4321"/>
</users>
```

出力 XML:

```xml
<?xml version='1.0' encoding='US-ASCII'?>
<users>
  <user username="Julian"/>
  <user username="Mariano"/>
</users>
```

## [](#関連する例)関連する例

- [自己終了 XML タグの出力](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-output-self-closing-xml-tags)
- [XML タグへの属性の挿入](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-insert-attribute)
- [XML 名前空間を含める](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-include-xml-namespaces)
- [出力からの項目の除外](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-exclude-field)
- [存在する項目の出力](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-output-a-field-when-present)
- [関数を使用したリストの条件付き削減](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook-conditional-list-reduction-via-function)

## [](#関連情報)関連情報

- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.3/dataweave-cookbook)