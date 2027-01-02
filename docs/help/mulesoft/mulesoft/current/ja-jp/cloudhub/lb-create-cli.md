---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9e2d0ab9f47c08d603f61fac9c3850af42f8f544e3b9d83fb29c795fd4fa9709
title: Anypoint Platform CLI でのロードバランサーの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/lb-create-cli.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/lb-create-cli
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 65036ebe677fcfae92f97531379c2c1e089ed352de20fcc6bc91634808cbaaaa
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# Anypoint Platform CLI でのロードバランサーの作成

Anypoint Platform CLI を使用して専用ロードバランサー (DLB) を作成できます。

## [](#前提条件)前提条件

ロードバランサーを作成する前に以下を行ってください。

- 自分が DLB を作成する組織のシステム管理者であることを確認する。
- DLB を作成する組織で Anypoint Virtual Private Cloud (Anypoint VPC) インスタンスを作成する。
- 少なくとも 1 つの証明書と証明書用の非公開鍵を作成する。

## [](#cli-を使用したロードバランサーの作成)CLI を使用したロードバランサーの作成

CLI から DLB を作成するには、次のコマンドを使用します。

```linenums
cloudhub load-balancer create myVPC myLB_name certificateName privateKey
```

このコマンドでは、DLB を作成する Anypoint VPC インスタンス ​_myVPC_​ と、DLB が使用する ​_certificateName_​ および ​_privateKey_​ を指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">DLB の作成後は名前を変更することはできません。名前を変更するには、削除してから新しい名前で作成し直してください。</td></tr></tbody></table>

CloudHub DLB 名の先頭を ​`internal-`​ にすることはできません。

## [](#cli-を使用した-dlb-での-tls-1-0-の有効化)CLI を使用した DLB での TLS 1.0 の有効化

セキュリティの脆弱性のため TLS 1.0 は推奨されませんが、従来のクライアントとの通信に必要な場合はサポートを有効にできます。

TLS 1.0 のサポートは、DLB のデフォルトの SSL エンドポイントでのみ有効にできます。 TLS 1.0 のサポートの有効化は単一の SSL エンドポイントではなく DLB 全体に適用されます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">セキュリティ上の理由により、TLS 1.0 は有効にしたままにしないでください。 TLS 1.0 が不要になった場合は、デフォルトの暗号化スイートを、たとえば ​<code>NewDefault</code>​ などに置き換えてください。</td></tr></tbody></table>

CLI を使用して DLB で TLS 1.0 のサポートを有効にする手順は、次のとおりです。

1. 次のコマンドを実行して ​_myLB\_name_​ ロードバランサーの SSL エンドポイントを再作成し、TLS 1.0 のサポートを追加します。
    
    ```linenums
    cloudhub load-balancer ssl-endpoint add --tlsv1 myLB_name certificateName privateKey
    ```
2. 次のコマンドを実行して、​_certificateName_​ を ​_myLB\_name_​ ロードバランサーのデフォルトの SSL エンドポイントとして設定します。
    
    ```linenums
    cloudhub load-balancer ssl-endpoint set-default myLB_name certificateName
    ```
3. API を使用して、デフォルトの暗号化スイートを ​`OldDefault`​ に変更します。
    
    [「TLS 1.0 をサポートするようにデフォルトの暗号化スイートを変更する」](https://docs.mulesoft.com/jp/cloudhub/lb-cert-validation#change-the-default-cipher-suite-to-support-tls-1-0)​を参照してください。

## [](#関連情報)関連情報

- [cloudhub load-balancer create](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-create)
- [cloudhub load-balancer ssl-endpoint add](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-ssl-endpoint-add)
- [cloudhub load-balancer ssl-endpoint set-default](https://docs.mulesoft.com/jp/cloudhub/cloudhub-cli#cloudhub-load-balancer-ssl-endpoint-set-default)
- [専用ロードバランサーへの証明書の追加](https://docs.mulesoft.com/jp/cloudhub/lb-cert-upload)
- [アクセス管理](https://docs.mulesoft.com/jp/access-management/)