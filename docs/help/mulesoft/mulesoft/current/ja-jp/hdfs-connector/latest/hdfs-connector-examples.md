---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e068a83344290f0e777b7469ad5c7e842ee3fb9e840ef83fb972e9036d40620a
title: Hadoop (HDFS) Connector - 例
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/hdfs-connector/latest/hdfs-connector-examples.md
canonical_url: https://docs.mulesoft.com/jp/hdfs-connector/latest/hdfs-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 419ce8e7e62fe435603eab2fb09d51a89f7a6b9ec891b26fb05cbdb95694b8d4
description: MuleSoft Documentation Site
products:
  - Hadoop (HDFS) Connector
release: "6.0"
latest: true
---
# Hadoop (HDFS) Connector - 例

## [](#hdfs-のテキストファイルを作成する)HDFS のテキストファイルを作成する

次の例は、コネクタを使用して HDFS のテキストファイルを作成する方法を示しています。

1. Anypoint Studio で、​**\[File (ファイル)\] > \[New (新規)\] > \[Mule Project (Mule プロジェクト)\]**​ をクリックし、プロジェクトに名前を付けて、​**\[Finish (完了)\]**​ をクリックします。
2. **\[Mule Palette (Mule パレット)\]**​ 検索項目に「​`http`​」と入力します。
3. **\[HTTP\] > \[Listener\]**​ 操作をキャンバスにドラッグします。
4. **\[General (一般)\]**​ 設定で、​**\[Connector Configuration (コネクタ設定)\]**​ の右にある緑のプラス記号 (+) をクリックします。
5. **\[OK\]**​ をクリックして、デフォルトの設定を受け入れます。
6. **\[Path (パス)\]**​ に「​`/createFile`​」と入力します。
7. **\[Mule Palette (Mule パレット)\]**​ 検索項目に「​`hdfs`​」と入力します。
8. \[HDFS ​**Write**​\] 操作をキャンバスにドラッグします。
9. **\[Path (パス)\]**​ を ​`/test.txt`​ に設定し、他のオプションについてはデフォルト値のままにします。  
    これは、HDFS によって作成されるファイルのパスです。
10. プロジェクトキャンバスを右クリックし、​**\[Run project (プロジェクトを実行)\]**​ を選択してアプリケーションを開始します。
11. 次の例のように、HTTP クライアント (Postman や curl など) から POST 要求を実行して ​`Content-type:plain/text`​ の値を ​`localhost:8081/createFile`​ に設定し、ペイロードとして書き込むコンテンツを追加します。  
    `curl -X POST -H "Content-Type:plain/text" -d "payload to write to file" localhost:8090/createFile`
12. HDFS エクスプローラーを使用して、​`/test.txt`​ ファイルが存在し、コンテンツが含まれていることを確認します。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)