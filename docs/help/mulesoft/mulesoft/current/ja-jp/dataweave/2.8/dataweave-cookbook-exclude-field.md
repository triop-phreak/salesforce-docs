---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1fe44969e5172f0489405377924f12fc5a69578af5110664f43b0f601c3ca85
title: 出力からの項目の除外
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/dataweave/2.8/dataweave-cookbook-exclude-field.md
canonical_url: https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-exclude-field
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7d79967a263afc6135b50c02fc82e94c57026b9bc5d5c87aeec845453859b9a6
description: MuleSoft Documentation Site
products:
  - DataWeave
release: "2.8"
latest: false
---
# 出力からの項目の除外

この DataWeave の例では、特定の XML 要素を出力から除外します。次のようなタスクを実行して、機密データを削除できます。 開始する前に、Mule 4 アプリケーションでは DataWeave のバージョン 2.x が使用されることに注意してください。Mule 3 アプリケーションでの DataWeave については、​[DataWeave バージョン 1.2 の例](#1.2@dataweave::dataweave-examples.adoc)​を参照してください。 他の DataWeave バージョンの場合は、DataWeave の目次のバージョンセレクターを使用できます。

この例では、次の関数を使用します。

- 特定の ​`key:value`​ ペア (ここでは ​`ssn`​ および ​`password`​ XML 要素) を削除する ​`-`​。
- XML 要素を調べる ​`mapObject`​。

DataWeave スクリプト:

```dataweave
%dw 2.0
output application/xml
---
users: {
      (payload.users mapObject {
        user: {
        personal_information: $.personal_information - "ssn",
        login_information: $.login_information - "password"
        }
      })
}
```

入力 XML ペイロード:

```xml
<users>
    <user>
        <personal_information>
            <first_name>Emiliano</first_name>
            <middle_name>Romoaldo</middle_name>
            <last_name>Lesende</last_name>
            <ssn>001-08-84382</ssn>
        </personal_information>
        <login_information>
            <username>3miliano</username>
            <password>mypassword1234</password>
        </login_information>
    </user>
    <user>
        <personal_information>
            <first_name>Mariano</first_name>
            <middle_name>Toribio</middle_name>
            <last_name>de Achaval</last_name>
            <ssn>002-05-34738</ssn>
        </personal_information>
        <login_information>
            <username>machaval</username>
            <password>mypassword4321</password>
        </login_information>
    </user>
</users>
```

出力 XML:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<users>
  <user>
    <personal_information>
      <first_name>Emiliano</first_name>
      <middle_name>Romoaldo</middle_name>
      <last_name>Lesende</last_name>
    </personal_information>
    <login_information>
      <username>3miliano</username>
    </login_information>
  </user>
  <user>
    <personal_information>
      <first_name>Mariano</first_name>
      <middle_name>Toribio</middle_name>
      <last_name>de Achaval</last_name>
    </personal_information>
    <login_information>
      <username>machaval</username>
    </login_information>
  </user>
</users>
```

## [](#関連する例)関連する例

- [存在する項目の出力](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-output-a-field-when-present)
- [項目の値の変更](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-change-value-of-a-field)
- [関数を使用したリストの条件付き削減](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook-conditional-list-reduction-via-function)

## [](#関連情報)関連情報

- [DataWeave セレクター](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-selectors)
- [DataWeave の解説書](https://docs.mulesoft.com/jp/dataweave/2.8/dataweave-cookbook)