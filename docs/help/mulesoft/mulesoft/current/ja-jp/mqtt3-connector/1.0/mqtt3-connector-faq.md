---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4264af99d5e738ba6eb7fdd9cf656ace2eb8c7e425c69f8c0d8ec8efc44ee064
title: MQTT Connector に関する FAQ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mqtt3-connector/1.0/mqtt3-connector-faq.md
canonical_url: https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-faq
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5cebeacb9927121ade497f521728c59132fa7d8a387a4fc0caaceb044de47aa6
description: MuleSoft Documentation Site
products:
  - MQTT Connector
release: "1.0"
latest: true
---
# MQTT Connector に関する FAQ

MQTT Connector に関するよくある質問 (FAQ) を次に示します。

## [](#mqtt-connector-では-enable-file-persistence-ファイル永続性を有効化-機能でオブジェクトストアを使用しますか)MQTT Connector では \[Enable File Persistence (ファイル永続性を有効化)\] 機能でオブジェクトストアを使用しますか?

**\[Enable file persistence (ファイル永続性を有効化)\]**​ 機能はオンプレミスインストールでのみ使用でき、永続的なメッセージ用にファイルを使用します。オブジェクトストアでは、CloudHub アプリケーション用の永続的なストレージが可能になります。詳細は、​[オブジェクトストア](https://docs.mulesoft.com/jp/object-store/)​のドキュメントを参照してください。

## [](#mqtt-connector-は-cloudhub-とクラスター環境でサポートされますか)MQTT Connector は CloudHub とクラスター環境でサポートされますか?

はい、MQTT Connector は CloudHub とクラスター環境でサポートされます。

## [](#mqtt-connector-はクラスター対応ですか)MQTT Connector はクラスター対応ですか?

MQTT Connector はクラスター対応です。通常、MQTT ブローカーでは、既存の (古い) 接続と同じクライアント ID を使用する新しい接続要求を受信した場合に古い接続を閉じて新しい接続を受け入れるクライアントテークオーバーメカニズムが実装されます。 アプリケーションをクラスターにデプロイし、クライアントを識別する明示的なクライアント ID を提供する場合、このクライアントテークオーバーメカニズムが問題になる可能性があります。MQTT Connector により提供されるクライアント ID ジェネレーターを使用して、ユーザーは静的クライアント ID を設定したり、動的コンポーネントを使用するクライアント ID を設定してさまざまなデプロイメントシナリオに対応したり、カスタムクライアント ID ジェネレーターを定義したりできます。

詳細は、​[「MQTT Connector を使用したクライアント ID の設定」](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-client-id)​を参照してください。

## [](#サポートされる認証種別は)サポートされる認証種別は?

MQTT Connector 認証ではユーザーとパスワード、および証明書ベースの認証 (TLS または WSS) がサポートされます。​[「認証用のログイン情報の設定」](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-studio-configuration#configure-authentication)​を参照してください。

## [](#mqtt-connector-では接続と操作の実行が追跡されますか)MQTT Connector では接続と操作の実行が追跡されますか?

コネクタ、Eclipse Paho ドライバー、Mosquitto ブローカーの DEBUG モードでの冗長ログを有効にする方法は、​[「MQTT Connector のトラブルシューティング」](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-troubleshooting)​を参照してください。

## [](#mqtt-connector-を動作するために必要なサーバー側の設定は)MQTT Connector を動作するために必要なサーバー側の設定は?

MQTT Connector は、任意の MQTT バージョン 3.x 準拠のサーバー (MQTT ブローカーとも呼ばれる) で動作します。 このサーバーを設定するには、MQTT ブローカーのドキュメント ( [Eclipse Mosquitto](https://mosquitto.org/documentation)​ ブローカーのドキュメントなど) を参照してください。

## [](#mqtt-connector-では外部システムとの接続にサードパーティライブラリを使用しますか)MQTT Connector では、外部システムとの接続にサードパーティライブラリを使用しますか?

MQTT Connector では Eclipse Mosquitto ライブラリを使用します。ArtifactID は ​`org.eclipse.paho.client.mqttv3`​ です。

## [](#eclipse-mosquitto-外部ライブラリに関するドキュメントやリリースノートはありますか)Eclipse Mosquitto 外部ライブラリに関するドキュメントやリリースノートはありますか?

Eclipse Mosquitto ライブラリのリリースノートを取得するには、 [Eclipse 公開リポジトリ](https://github.com/eclipse/paho.mqtt.java/releases)​を参照してください。

## [](#mqtt-connector-を使用しログイン情報を使用して接続するのにブローカー側で必要な権限ロールまたは追加の設定はありますか)MQTT Connector を使用し、ログイン情報を使用して接続するのに、ブローカー側で必要な権限、ロール、または追加の設定はありますか?

いいえ、MQTT バージョン 3.x 準拠の MQTT ブローカーに接続するための追加の権限や設定要件はありません。MQTT ブローカー側では、リスナーを適切に設定する必要があります。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)