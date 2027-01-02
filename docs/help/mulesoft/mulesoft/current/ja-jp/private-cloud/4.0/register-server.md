---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1cf65712015fbf863eb71d3ab77dc40a7ce4c052193b35f21e29656ab01f2f0
title: Mule Runtime Engine の登録に関するトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/4.0/register-server.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/4.0/register-server
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5de2d2ccf276f51d76d742769d23f24857dfb4440612c919d9f2ef1f544a0df2
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
# Mule Runtime Engine の登録に関するトラブルシューティング

[Runtime Manager でサーバーを作成](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​するときに Mule Runtime Engine (Mule) 登録エラーが発生する場合、使用している TLS 証明書を信頼するように Mule を設定してください。

手順は、次のとおりです。

1. Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) の公開証明書を取得します。
2. 証明書を Mule として使用している JVM のトラストストアに追加します。

次の例を使用して、​`$ANYPOINT_DNS`​ を Anypoint Platform PCE の DNS に設定します。キーストアの場所とパスワードを JVM のトラストストアに置き換えます。

$ keytool -printcert -sslserver $ANYPOINT\_DNS:443 -rfc > /tmp/PCE\_Certificate.cer
$ keytool -importcert -alias anypoint.my-company -keystore <path to keystore> -storepass changeit -file /tmp/PCE\_Certificate.cer

CA 証明書のトラストストアについての詳細は、JVM ベンダーのドキュメント ( [Oracle のドキュメント](https://docs.oracle.com/en/java/javase/17/security/java-security-overview1.html#GUID-EB29B931-D1DE-420B-849C-D731A8DF9CDC)​) を参照してください。

## [](#関連情報)関連情報

- [Anypoint Platform PCE の管理](https://docs.mulesoft.com/jp/private-cloud/4.0/operating-about)