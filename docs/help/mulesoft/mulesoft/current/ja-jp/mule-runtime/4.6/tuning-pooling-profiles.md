---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb6f394a858f60c00878d3863d2d8fb7e241392322a3ed285822c1b2925bd99c
title: プーリングプロファイル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.6/tuning-pooling-profiles.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.6/tuning-pooling-profiles
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b10dff58bf5b1915ba0cbec7b51567f9edb81e84cc3c04d3d2e6231f6f462c5
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
# プーリングプロファイル

単一コンポーネントとは異なり、プールコンポーネントは、同時に受信する要求を処理するための複数のコンポーネントインスタンスのプールを設定します。各プールコンポーネントは、プーリングプロファイルを持ちます。

FTP 用 Anypoint Connector (FTP Connector) や SFTP 用 Anypoint Connector (SFTP Connector) などのコネクタは、デフォルトで接続をプールし、​`pooling-profile`​ を使用して接続プールをカスタマイズします。  
パフォーマンステストで必要だと判明した場合には、コネクタに ​`pooling-profile`​ パラメーターを追加してください。

ただし、データベース用 Anypoint Connector (Database Connector) は、デフォルトでは接続をプールしないため、SQL ステートメントを実行するたびに新しい接続を開き、実行の完了時に (トランザクション全体で同じ接続を使用するトランザクションが処理中ではない限り) 接続を閉じます。プーリングプロファイルを使用することで、1 回限りの接続設定を有効化して、以降の要求では既存の接続を使用することで、要求処理のパフォーマンスを高めることができます。

```xml
<db:mysql-config name="dbConfig" host="localhost" port="3306" user="root"
   password="" database="esb" doc:name="MySQL Configuration">
   <db:pooling-profile maxPoolSize="17" minPoolSize="13" />
</db:mysql-config>
```

`maxPoolSize`​ 設定は、データベースに対して開いて受信要求を処理できる接続の最大数を指定します。