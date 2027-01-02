---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7af9cd0e2e8d2e7136070abd85bd01ff4131f3210991576c30f0a632e43ce452
title: 接続設定のテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/int-configure-components-check-connection.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/int-configure-components-check-connection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c67297a8e0a9923539b7e428e2a782b9cb9672791a0ed209af57de640e4da652
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# 接続設定のテスト

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

ほとんどのコネクタは、フローの開始をトリガーする操作 (HTTP Listener 操作など) を提供します。これらの操作には通常、テストできる接続設定が含まれています。

## [](#設定パネルから接続をテストする)設定パネルから接続をテストする

コネクタの ​**\[Configuration (設定)\]**​ パネルから接続をテストできます。たとえば、HTTP リスナー接続をテストします。

![コネクタの設定パネル](anypoint-code-builder::acb-configuration-panel-test.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>コネクタの ​<strong>[+]</strong>​ アイコンをクリックして、設定パネルを開きます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>必須項目に入力したら、​<strong>[Test Connection (接続をテスト)]</strong>​ をクリックします。</td></tr></tbody></table>

ステータスバーに進行状況が表示されます。

- **Verifying connection (接続を検証中)**​: テストが進行中であることを示します。
- **Connection is valid (接続は有効)**​: 正常に接続されていることを示します。
- **Invalid Connection Got status code: 500 when trying to resolve a Mule Runtime operation (Mule Runtime 操作を解決しようとしているときに無効な接続で状況コード 500 を取得)**​: 接続エラーを示します。

## [](#設定-xml-からの接続をテストする)設定 XML からの接続をテストする

設定 XML から接続をテストできます。たとえば、HTTP Listener 接続をテストするには、設定 XML で ​**\[Test Connection (接続をテスト)\]**​ をクリックします。

![設定 XML 内の HTTP リスナーの \[Test Connection (接続をテスト)\] リンク](_images/http-listener-test-connection.png)

ステータスバーに進行状況が表示されます。

- **Verifying connection inbound-request (接続のインバウンド要求を検証中)**​: テストが進行中であることを示します。
- **Connection is valid (接続は有効)**​: 正常に接続されていることを示します。
- **Invalid Connection Got status code: 500 when trying to resolve a Mule Runtime operation (Mule Runtime 操作を解決しようとしているときに無効な接続で状況コード 500 を取得)**​: 接続エラーを示します。
    
    一般的なコード ​`500`​ エラーは、​`[port 8081: Address already in use (ポート 8081: アドレスはすでに使用中)]`​ です。ポート競合の場合、別のポート (​`8082`​ など) を設定して設定をリセットします。

パブリッシュする前にアプリケーションをデバッグモードで実行します。