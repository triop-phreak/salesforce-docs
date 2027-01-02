---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1a617d2d5fd006f19ddea26bc7f0202e49979e08b3a7071acd1e1adc1c52b8cb
title: Mule Runtime Engine の登録に関するトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/register-server.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/register-server
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0e2bdc5f174721f644c61ef3379e455e5278cab096bdd0c83cd76e8e4021e7f8
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Mule Runtime Engine の登録に関するトラブルシューティング

[Runtime Manager でサーバーを作成](https://docs.mulesoft.com/jp/runtime-manager/servers-create)​するときに Mule Runtime Engine 登録エラーが発生する場合、使用している TLS 証明書を信頼するように Mule を設定する必要があることがあります。

手順は、次のとおりです。

1. Anypoint Platform Private Cloud Edition の公開証明書を取得します。
2. 証明書を Mule Runtime Engine として使用している JVM のトラストストアに追加します。

次の例を使用して、​`$ANYPOINT_DNS`​ を Anypoint Platform Private Cloud Edition の DNS に設定します。キーストアの場所とパスワードを JVM のトラストストアに置き換えます。

$ keytool -printcert -sslserver $ANYPOINT\_DNS:443 -rfc > /tmp/PCE\_Certificate.cer
$ keytool -importcert -alias anypoint.my-company -keystore <path to keystore> -storepass changeit -file /tmp/PCE\_Certificate.cer

CA 証明書のトラストストアについての詳細は、JVM ベンダーのドキュメント ( [Oracle のドキュメント](https://docs.oracle.com/en/java/javase/17/security/java-security-overview1.html#GUID-EB29B931-D1DE-420B-849C-D731A8DF9CDC)​など) を参照してください。