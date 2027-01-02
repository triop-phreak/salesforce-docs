---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4ee2bee5f0e97a742b6908ede22ba807ebca687ef3c6a0877774ff2a4f9159a6
title: Anypoint DataGraph での自動永続クエリとコンテンツ配信ネットワークの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/configure-apq-cdn.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/configure-apq-cdn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9f388bf3d95f292ffbf7e9742e8c7cae8eb7386af7551c3ad81b7d8abff4264e
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# Anypoint DataGraph での自動永続クエリとコンテンツ配信ネットワークの使用

パフォーマンスを向上させ、ネットワークトラフィックの潜在的なボトルネックを減らすために、DataGraph では自動永続クエリがサポートされています。また、永続クエリをコンテンツ配信ネットワーク (CDN) と組み合わせて使用すると、DataGraph サーバーへの往復処理よりもはるかに速くキャッシュされた結果を配信できます。

## [](#datagraph-での自動永続クエリのしくみ)DataGraph での自動永続クエリのしくみ

永続クエリを作成するには、次の情報を含む POST 要求を送信します。

- GraphQL クエリとクエリ変数。
- 理想的には SHA-256 などのハッシュアルゴリズムを使用して作成された、一意の ID を含む ​`persistedQuery`​ 拡張パラメーター。ハッシュを使用すると、競合の可能性が制限され、複数のクライアントが同じ ID を使用してクエリにアクセスできます。

永続クエリを作成したら、persistedQuery 拡張パラメーターとしてハッシュ ID を渡すことで、GET 要求を DataGraph に送信できます。

## [](#自動永続クエリを-datagraph-に登録する)自動永続クエリを DataGraph に登録する

永続クエリを送信するには、次の要件を満たしている必要があります。

- DataGraph コンシューム権限
- 有効なクライアント ID とシークレットを使用した DataGraph への認証済み接続
- 永続クエリの ID

永続クエリを登録するには、次の情報を含む POST 要求を送信します。

- DataGraph インスタンスのエンドポイント
- `persistedQuery`​ パラメーターを含む拡張機能
- `persistedQuery`​ パラメーター内の ID
- GraphQL クエリと変数

次の例は、curl を使用して永続クエリを登録する方法を示しています。

```copy
curl --location --request POST 'https://<datagraph-endpoint>/graphql' \
--header 'Content-Type: application/json' \
--data-raw '{
    "extensions": {
        "persistedQuery": {
            "version": 1,
            "sha256Hash": "bcd3868f0cb4f723cdb5bdbc433d6ab73156f0b9d0e9d5bd17e200cdab6fba4"
        }
    },
    "query": "{\n    customers(customersCount: 30) {\n        customerId\n        name\n    }\n}",
    "variables": {}
}
```

## [](#datagraph-から永続クエリを要求する)DataGraph から永続クエリを要求する

DataGraph から永続クエリを要求するには、次の要件を満たしている必要があります。

- DataGraph コンシューム権限
- 有効なクライアント ID とシークレットを使用した DataGraph への認証済み接続

永続クエリを要求するには、次の情報を含む GET 要求を作成します。

- DataGraph インスタンスのエンドポイント
- `persistedQuery`​ パラメーターを含む拡張機能
- `persistedQuery`​ パラメーター内の ID

次の例は、curl を使用して永続クエリを要求する方法を示しています。

```copy
curl --location --request GET 'https://<datagraph-endpoint>/graphql?extensions=%7B%0A%20%20%22persistedQuery%22%3A%20%7B%0A%20%20%20%20%22version%22%3A%201%2C%0A%20%20%20%20%22sha256Hash%22%3A%20%22acf31818e50ac3e818ca4bdbc433d6ab73176f0b9d5f9d5ad17e200cdab6fba4%22%0A%20%20%7D%0A%7D'
```

## [](#クエリが見つからないエラーのトラブルシューティング)クエリが見つからないエラーのトラブルシューティング

要求で ID を送信してクエリが見つからない場合、DataGraph はクエリは永続クエリでないというエラーを返します。

{
   "errors": \[
       {
           "message": "PersistedQueryNotFound",
           "locations": \[\],
           "extensions": {
               "persistedQueryId": "bcd3868f0cb4f723cdb5bdbc433d6ab73156f0b9d0e9d5bd17e200cdab6fba4",
               "classification": "PersistedQueryNotFound"
           }
       }
   \]
}

この時点で、クエリと ID を含む新しい POST 要求を送信してクエリを登録した後に、クエリを要求できます。

## [](#cdn-での自動永続クエリの使用)CDN での自動永続クエリの使用

コンテンツ配信ネットワーク (CDN) では、GET 操作への完全な応答をキャッシュして、API のパフォーマンスを高速化できます。

多くの CDN のキャッシュ機能は GET 要求のみをサポートしているため、DataGraph の永続クエリを CDN に同期して高速に取得できます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">CDN を設定して操作する機能が必要です。</td></tr></tbody></table>

### [](#cdn-が-datagraph-の自動永続クエリと連携する方法)CDN が DataGraph の自動永続クエリと連携する方法

DataGraph の永続クエリを CDN と同期するプロセスは次のとおりです。

1. 永続クエリを DataGraph に登録します。
2. 永続クエリの ID を渡すことで、CDN に GET 要求を行います。
3. CDN によって要求が DataGraph に転送されます。
4. DataGraph は、API に追加した cache-control ディレクティブを含むヘッダーを使用して応答を返します。
5. 応答が CDN に保存され、返送されます。
6. 後続の GET 要求を CDN に発行し、応答を取得できます。

### [](#サポートされる-cache-control-ディレクティブ)サポートされる cache-control ディレクティブ

cache-control ディレクティブは、CDN で応答をキャッシュする方法を定義します。DataGraph では、次の cache-control ディレクティブがサポートされています。

- `private`​: 応答を非公開キャッシュ (ブラウザーのローカルキャッシュなど) にのみ保存できることを示します。
- `public`​: 応答を共有キャッシュに保存できることを示します。
- `max-age`​: 応答が生成されてから ​_n_​ 秒後まで応答が最新なままであることを示します。
- `no-cache`​: 応答をキャッシュに保存できるものの、各再利用前に発信元サーバーで検証する必要があることを示します。
- `no-store`​: 非公開キャッシュでも公開キャッシュでも応答を保存しないことを示します。

次の例の cache-control ヘッダーは、応答を共有キャッシュに 10 分間保存できることを示しています。

`“Cache-Control:public, max-age=600”`​

### [](#datagraph-の動的-cache-control)DataGraph の動的 cache-control

DataGraph は、永続化クエリの項目を解決するために使用される API から、cache-control ヘッダーの最も制限の厳しい値を自動的に選択します。

たとえば、それぞれに異なる ​`max-age`​ 値が含まれる 2 つの API の項目を含むクエリについて考えてみます。API-1 の ​`max-age`​ は 300 秒、API-2 の ​`max-age`​ は 500 秒です。クエリ応答の ​`max-age`​ ヘッダー値は、2 つの API の ​`max-age`​ として 300 秒を自動的に選択します。

### [](#cdn-から永続クエリを要求する)CDN から永続クエリを要求する

CDN から永続クエリを要求するには、次の要件を満たしている必要があります。

- DataGraph コンシューム権限。
- 有効なクライアント ID とシークレットを使用した DataGraph への認証済みパススルー接続。DataGraph に要求を渡すときにこれらの資格情報を追加するように CDN を設定するか、DataGraph へのルートの許可リストに資格情報ヘッダーを追加できます。
- CDN からコンテンツを要求したり CDN に対して認証したりするための権限。
- クエリの要求元の CDN へのエンドポイント。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content"><code>extensions</code>​、​<code>variables</code>​、​<code>operationName</code>​、​<code>query</code>​ クエリパラメーターを渡すように CDN を設定する必要があります。</td></tr></tbody></table>

CDN の永続クエリを要求するには、次の情報を含む GET 要求を作成します。

- CDN へのエンドポイント
- `persistedQuery`​ パラメーターを含む拡張機能
- persistedQuery パラメーターのハッシュ ID

次の例は、curl を使用して CDN の永続クエリを要求する方法を示しています。

```copy
curl --location --request GET 'https://<cdn-endpoint>/graphql?extensions=%7B%0A%20%20%22persistedQuery%22%3A%20%7B%0A%20%20%20%20%22version%22%3A%201%2C%0A%20%20%20%20%22sha256Hash%22%3A%20%22acf31818e50ac3e818ca4bdbc433d6ab73176f0b9d5f9d5ad17e200cdab6fba4%22%0A%20%20%7D%0A%7D'
```

## [](#関連情報)関連情報

- [サポートされる認証方法](https://docs.mulesoft.com/jp/datagraph/security#supported-authentication-methods)
- [Anypoint DataGraph の権限の使用](https://docs.mulesoft.com/jp/datagraph/permissions)