---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b4402898b0c6b619b6e43409341ee82c1cbd73a02708f8e833ef6479426164f
title: PDK のネットワークプロキシの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/pdk/1.4/policies-pdk-configure-network-proxy.md
canonical_url: https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-configure-network-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 46d07dbef2d34007a0df17e6f78f6b6f34165adf8e47067ba2c78a8843708c4f
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.4"
latest: false
---
# PDK のネットワークプロキシの設定

ネットワークプロキシを使用してインターネットに接続する場合、Flex Gateway ポリシー開発キット (PDK) で使用するソフトウェアツールのネットワークプロキシの定義が必要な場合があります。Docker 以外にも、​[PDK の前提条件](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-prerequisites)​でダウンロードされるすべてのツールは、​`HTTP_PROXY`​ および ​`HTTPS_PROXY`​ 環境変数を受け入れます。

環境変数の設定は、​[ネットワークプロキシの設定](#configure-a-network-proxy)​を参照してください。

でネットワークプロキシを使用するには、​[Docker のネットワークプロキシの設定](#configure-a-network-proxy-for-docker)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">使用するネットワークプロキシによっては、PDK ツールがアクセスするドメインをプロキシの許可リストで定義する必要があります。</td></tr></tbody></table>

## [](#configure-a-network-proxy)ネットワークプロキシの設定

`HTTP_PROXY`​ または ​`HTTPS_PROXY`​ 環境変数を設定するには、次のいずれかのコマンドを、変数値を自分の情報に置き換えて実行します。

- `HTTP_PROXY`​:
    
    ```ssh
    export HTTP_PROXY=<proxy-method>://<proxy-server>:<proxy-port>
    ```
- `HTTPS_PROXY`​:
    
    ```ssh
    export HTTPS_PROXY=<proxy-method>://<proxy-server>:<proxy-port>
    ```
- ネットワークプロキシで認証が必要な場合は、次のコマンドを使用します。
    
    ```ssh
    export HTTPS_PROXY=<proxy-method>://<username>:<password>@<proxy-server>:<proxy-port>
    ```

## [](#configure-a-network-proxy-for-docker)Docker のネットワークプロキシの設定

[インテグレーションテスト](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-integration-tests)​と​[デバッグ環境](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-debug-local)​では Docker が必要です。

Docker は、Docker イメージを取得するためにインターネットにアクセスする必要があります。Docker のネットワークプロキシの設定方法は、自分のユースケースに関連した Docker ドキュメントを参照してください。

- [Docker CLI クライアント](https://docs.docker.com/network/proxy/)
- [Docker Desktop on Mac](https://docs.docker.com/desktop/settings/mac/#proxies)
- [Docker Desktop on Windows](https://docs.docker.com/desktop/settings/windows/#proxies)
- [Docker Desktop on Linux](https://docs.docker.com/desktop/settings/linux/#proxies)