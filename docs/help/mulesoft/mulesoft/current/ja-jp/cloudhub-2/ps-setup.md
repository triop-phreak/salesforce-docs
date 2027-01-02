---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3def6276a7def3110d577c7b81b6544253316f999ba11a19758ffb509da29cfd
title: 非公開スペースを使用した Anypoint Platform へのネットワークの拡張
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-setup.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5e7a57b3d4a54a6adca4a72949e7ca91b495abd2fa3ef9f0e83f6133a1b957c
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 非公開スペースを使用した Anypoint Platform へのネットワークの拡張

## [](#始める前に)始める前に

- [権限を割り当てる](https://docs.mulesoft.com/jp/cloudhub-2/ps-assign-permissions)​。
- [必要なセットアップ情報を収集する](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info)​。

## [](#ワークフロー)ワークフロー

1. [非公開スペースを作成する](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure)​。
2. [非公開ネットワークを作成する](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure#create-private-network)​。
    
    1. [アプリケーションをデプロイして非公開ネットワークをテストする](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy-private-space)​。
    2. [必要に応じて内部 DNS サーバーを設定する](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure#resolve-private-domains)​。
3. [外部ネットワークへの接続を作成する](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure#create-connection-to-external-network)​。
    
    - [VPN 接続を作成する](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-vpn)​。
    - [トランジットゲートウェイに接続する](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-tgw)​。
4. [非公開スペースをカスタマイズする](https://docs.mulesoft.com/jp/cloudhub-2/ps-configure)​。
    
    1. [非公開スペースのドメインおよび証明書 (TLS コンテキスト) を設定する](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-domains)​。
    2. [非公開スペースへのトラフィックを管理するためのファイアウォールルールを設定する](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-fw-rules)​。
    3. [環境とビジネスグループを非公開スペースに関連付ける](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-env)​。
    4. [詳細設定を定義する](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-advanced)​ (HTTP 要求処理やイングレスロードバランサーログレベルなど)。

## [](#関連情報)関連情報

- [非公開スペースの作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure)
- [非公開スペースの設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-configure)