---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f63429e7b6b9cc8812fb823c7932b7dea9791bcc74d1be422b8c69bbeb32b90b
title: Scripting コンポーネントの移行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.5/migration-module-scripting.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.5/migration-module-scripting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cafd0f4334b5286f1f9b55aa22902ef62759f7508819406b46f77409c187b029
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.5"
latest: false
---
# Scripting コンポーネントの移行

Mule 3 の ​`<scripting>`​ コンポーネントは、新しい ​`<scripting>`​ モジュールに置き換わります。この新しいモジュールは、構文が少し変更されていますが、機能面ではかなり似ています。

Mule 3 の例: スクリプティング

```xml
 <flow name="greedy">
    <choice>
        <when expression="#[flowVars['currency'] == 'USD']">
            <scripting:component>
                <scripting:script file="greedy.groovy">
                    <property key="currency" value="USD"/>
                </scripting:script>
            </scripting:component>
            </when>
        <when expression="#[flowVars['currency'] == 'GBP']">
            <scripting:component>
                <scripting:script file="greedy.py">
                    <property key="currency" value="GBP"/>
                </scripting:script>
            </scripting:component>
            </when>
    </choice>
</flow>
```

+

Mule 4 の例: スクリプティング

```xml
 <flow name="greedy">
    <scripting:execute engine="groovy">
        <scripting:code>${file::greedy.groovy}</scripting:code>
        <scripting:parameters>
            #[{currency: vars.currency}]
        </scripting:parameters>
    </scripting:execute>
</flow>
```

このように、主な違いは DataWeave を使用して入力パラメーターを生成できるようになったことです。

## [](#スクリプトから変数へのアクセス)スクリプトから変数へのアクセス

上の例では、変数を使用してパラメーターをスクリプトに渡す方法を示しています。Mule アプリケーションの変更によりスクリプトを変更する必要がないように、スクリプトをフローの残りの部分から分離しておくことが最良の方法です。

ただし、​`vars`​ キーワードを使用して、引き続きスクリプトから変数にアクセスすることができます。次に例を示します。

Mule 4 の例: 変数への直接アクセス

```xml
<flow name="greedy">
    <scripting:execute engine="groovy">
        <scripting:code>return "currency is " + vars.currency</scripting:code>
    </scripting:execute>
</flow>
```

Scripting Module を使用するには、Studio のパレットを使用してアプリケーションに追加するか、​`pom.xml`​ ファイルで次の連動関係を追加します。

```xml
<dependency>
  <groupId>org.mule.modules</groupId>
  <artifactId>mule-scripting-module</artifactId>
  <version>1.1.0</version> <!-- or newer -->
  <classifier>mule-plugin</classifier>
</dependency>
```

## [](#関連情報)関連情報

- [Scripting Module ドキュメント](https://docs.mulesoft.com/jp/scripting-module/latest/)