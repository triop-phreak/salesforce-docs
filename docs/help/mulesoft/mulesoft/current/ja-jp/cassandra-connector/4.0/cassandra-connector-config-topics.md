---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6bc7045d1e0bda54a12262a2184e605d4548976b806357870db3bd59ba4c33c9
title: Apache Cassandra Connector 4.0 の追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cassandra-connector/4.0/cassandra-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/cassandra-connector/4.0/cassandra-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c893a882b551a4f9b918a461020ac48645a5d3500eceec7c0aa054c1cdffc05
description: MuleSoft Documentation Site
products:
  - Apache Cassandra Connector
release: "4.0"
latest: false
---
# Apache Cassandra Connector 4.0 の追加設定情報

基本認証と DataSense 機能を備えた環境で動作するように、Apache Cassandra 用 Anypoint Connector (Apache Cassandra Connector) を設定します。

## [](#enable-authentication)Apache Cassandra 認証の有効化

デフォルトでは、Apache Cassandra データベースへのアクセスにログイン情報は必要ありません。 認証を有効にするように Apache Cassandra を設定する必要があります。Apache Cassandra Connector の設定は、基本認証の Apache Cassandra の設定と一致する必要があります。

認証を有効にしたら、Apache Cassandra インストールのホームディレクトリから次の例のように ​`cqlsh`​ コマンドを実行します。次の例では、デフォルトのログイン情報 (ユーザー名 ​`cassandra`​、パスワード ​`cassandra`​) を使用しています。

```text
bin/cqlsh localhost -u cassandra -p cassandra
Connected to Test Cluster at localhost:9042.
[cqlsh 5.0.1 | Cassandra 3.10 | CQL spec 3.4.4 | Native protocol v4]
Use HELP for help.
```

1. Apache Cassandra をインストールしたら、編集目的で ​`conf\cassandra.yaml`​ ファイルを開きます。
2. 必要に応じて、​`AllowAllAuthenticator`​ の値を ​`PasswordAuthenticator`​ に変更します。
3. Apache Cassandra を再起動します。
4. 別の端末タブで、Apache Cassandra が実行されていることを確認します。
    
    `bin/nodetool status`

## [](#pojo-設定)POJO 設定

このコネクタは、「Apache Cassandra Connector リファレンス」の複数の操作を公開します。 次の操作は、DataSense 機能で必要とされる一部の POJO を入力パラメーターとして受け入れます。

- `addNewColumn`
- `changeColumnType`
- `createKeyspace`
- `createTable`
- `deleteColumnsValue`
- `deleteRows`
- `dropColumn`
- `dropKeyspace`
- `dropTable`
- `executeCQLQuery`
- `getTableNamesFromKeyspace`
- `renameColumn`
- `select`
- `update`

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)