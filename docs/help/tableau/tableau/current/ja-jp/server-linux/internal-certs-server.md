---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2f87e72c077ad90292205552f9c41877697498caa770dae4bddf0c7066cb393
title: Tableau Server の内部カスタム証明書の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/internal-certs-server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/internal-certs-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4310637cbc39d954a17fca53a0bf5d9c4f7a0c068d14903d82fcf2e994f731bd
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の内部カスタム証明書の構成

**バージョン:** バージョン 2026.3.0 で追加。

既定では、Tableau Server は自己署名証明書を使用して内部サービスとコンポーネント間の通信を暗号化します。バージョン 2026.3.0 以降、サーバー管理者は、TSM で生成されたこれらの証明書を、独自のエンタープライズ PKI または証明機関 (CA) によって発行されたカスタム証明書に置き換えることができます。このトピックでは、内部のサービス間通信用に、既定の自己署名証明書ではなく、カスタム証明書を使用するように Tableau Server を構成する方法について説明します。(証明書にはサービス固有のものと、複数のサービスを使用するコンポーネント用のものがあります。わかりやすくするため、ここでは両方のケースで「サービス」という用語を使用しています)。

**注:** ここで説明する Tableau Server を構成するためのカスタム証明書と tsm コマンドは、Tableau Server サービス間の内部通信に固有のものです。これらの証明書は、ブラウザーやその他の外部クライアントとやり取りする外部 (ゲートウェイ) SSL とは異なります。外部 SSL の構成の詳細については、「[Tableau Server との双方向の外部 HTTP トラフィック用に SSL を構成する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config.htm)」を参照してください。外部ゲートウェイ SSL には別の証明書を使用することをお勧めします。

## カスタム証明書を使用する理由

Tableau Server のすべてのインストールでカスタム証明書が必要なわけではありませんが、規制業界のコンプライアンス要件 (FIPS など) に従う必要がある企業にとって、自己署名証明書の代わりにカスタム証明書を使用できる機能は極めて重要です。また、カスタム証明書は、自己署名した内部証明書にフラグを付けるセキュリティ スキャンを解決するために必要になる場合があります。カスタム証明書を使用する必要があるかどうかは、IT チームやセキュリティ チームから通知されます。

## カスタム証明書をサポートするサービス

次の内部サービスでカスタム証明書がサポートされています。`tsm security internal-cert set` と `tsm security internal-cert reset`. の `--name` オプションには、サービス名を指定してください。使用可能なサービス名を表示するには、`--name` オプションを指定せずに、`tsm security internal-cert list` を実行します。

- シンプルな TLS (サーバー証明書とキー、オプションのチェーン):
    
    `apiGateway`、`gatewayInternal`、`hyper`、`jmx`、`thrift`、`tsigLogs`、`relationshipService`、`recommendationsService`、`vizportalMetadataApi`、`backgrounderMetadataApi`
- サーバー証明書に加えてクライアント証明書とキーが必要な相互 TLS (mTLS):
    
    `activemqMTLS`、`coordinationService`
    
    **注:** コーディネーション サービスに別の証明書を使用する場合は、独自のコマンドを使用して、コーディネーション サービスを構成することもできます。詳細については、以下の「[(オプション) コーディネーション サービス用に別のカスタム証明書を構成する](#internal-cert-zk)」を参照してください。

また、`tsm security internal-cert set-all` により、次の既存のサブシステムが調整されます。

- リポジトリ SSL (PostgreSQL)、TSM コントローラ SSL、OpenSearch (インデックス作成/検索サーバー)。
    
    `set-all` を使用すると、サーバー証明書はノード証明書とサービス証明書に、クライアント証明書は ActiveMQ クライアントと OpenSearch 管理者に、チェーンは OpenSearch CA にそれぞれマッピングされます。

## 証明書の要件

これらのコマンドに指定する証明書とキーは、次の要件を満たす必要があります。

- 証明書は PEM エンコードされた X.509 証明書である必要があります。秘密キーは PKCS#1 または PKCS#8 形式にする必要があります。
- キー アルゴリズム RSA および ECC (EC/ECDSA) がサポートされています。DSA キーは拒否されます。
- 暗号化されたキーがサポートされています。パスフレーズを指定するには、`--passphrase` および `--client-passphrase` オプションを使用します。
- チェーン ファイルの提供はオプションですが、ほとんどの導入でチェーン ファイルが必要です。プライベート CA または内部 CA の場合、ルート CA がチェーンに含まれている必要があります。JVM によって既に信頼されている既知のパブリック CA が証明書を発行した場合にのみ、ルート CA を省略できます。すべてのノードのオペレーティング システムと Java トラストストアにもルート CA をインストールする必要があります。
- ホスト名の検証: TSM コントローラ証明書には、コントローラ ノードの完全修飾ドメイン名 (FQDN) が共通名 (CN) として含まれているか、DNS サブジェクトの別名 (SAN) として含まれている必要があります (例: `DNS:<value returned by the Linux hostname command>`)。これだけで検証条件が満たされます。他の内部証明書では、現時点でホスト名は検証されません。TSM コントローラが別のノードに移動した場合でも証明書を有効にしておくには、コントローラを実行する可能性のあるクラスター内のすべてのノードをカバーする SAN を含めて証明書を発行するか、共有ドメインに対してワイルドカード SAN を使用してください (例: `DNS:*.corp.example.com`)。
- 拡張キー使用法 (EKU): EKU を `serverAuth` または `clientAuth` のみに設定しないでください。EKU を未設定のままにするか、両方の値に設定することはできますが、一方の値のみに個別に設定することはできません。

## 内部通信用のカスタム証明書を使用して Tableau Server を構成する

Tableau Server カスタム証明書機能では、多数の新しい TSM CLI コマンドが導入されます。これらのコマンドにより、管理者は Tableau Server が内部サービス間の通信に使用する証明書を指定できます。新しいコマンドには、`tsm security internal-cert` 配下の一連のサブコマンドと、コーディネーション サービスに固有の `tsm security coordination-service-internal-cert` 配下の同様の一連のサブコマンドが含まれます。

### 個別サービス用のカスタム証明書を構成する

サーバー管理者は、個々のサービスにカスタム証明書を設定できます。

個々のサービスごとにカスタム証明書を設定するには、次のようにします。

- `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#internal-cert-list)` を使用して、構成済みの内部証明書を表示します。
- `[tsm security internal-cert reset](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#internal-cert-reset)` を使用して、指定したサービスの内部証明書を既定の自己署名証明書にリセットします。
- `[tsm security internal-cert set](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#internal-cert-set)` を使用して、指定したサービスの内部証明書を構成します。
- `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#coordination-service-internal-cert-set)` を使用して、コーディネーション サービスの内部証明書を構成します。

### カスタム証明書を一括して構成する

サーバー管理者は、カスタム証明書を該当するすべてのサービスに一括して設定することもできます。

カスタム証明書を (該当するすべてのサービスに) 一括して設定するには、次の操作を行います。

- `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#internal-cert-list)` を使用して、構成済みの内部証明書を表示します。
- `[tsm security internal-cert reset-all](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#internal-cert-reset-all)` を使用して、該当するすべてのサービスの内部証明書を既定の自己署名証明書にリセットします。
- `[tsm security internal-cert set-all](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#internal-cert-set-all)` を使用して、該当するすべてのサービスの内部証明書を構成します。

注: `set-all` または `reset-all` コマンドの使用時に特定のサービスを除外するには、`--exclude <service>` オプションを使用します。

### (オプション) コーディネーション サービス用に別のカスタム証明書を構成する

コーディネーション サービス (ZooKeeper) の証明書は、`tsm security coordination-service-internal-cert` コマンドを使用して個別に構成できます。また、この証明書には特定の要件と制限事項があります。セキュリティ上の理由から、または問題が発生して証明書をリセットする必要がある場合の影響を抑えるために、コーディネーション サービスを個別に構成することをお勧めします。

- `[tsm security coordination-service-internal-cert list](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#coordination-service-internal-cert-list)` を使用して、コーディネーション サービスの構成済みの内部証明書を表示します。
- `[tsm security coordination-service-internal-cert reset](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#coordination-service-internal-cert-reset)` を使用して、コーディネーション サービスの内部証明書を既定の自己署名証明書にリセットします。
- `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#coordination-service-internal-cert-set)` を使用して、コーディネーション サービスのカスタム証明書を構成します。

コーディネーション サービスの証明書に問題がある場合は、Tableau Server のバックアップによる完全な再インストールを回避するために、特定の手順を実行する必要があります。詳細については、「[調整サービスのカスタム証明書の復元](https://help.tableau.com/current/server-linux/ja-jp/internal-certs-recovery-zk.htm)」を参照してください。

## 関連トピック

## このセクションの他の記事