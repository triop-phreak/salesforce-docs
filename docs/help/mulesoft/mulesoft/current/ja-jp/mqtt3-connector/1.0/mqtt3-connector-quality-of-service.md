---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 914fcc22caa32ed5ce50ad7d6bd152c226f9e27d3f8a077f9e280d2f4e0f91ec
title: MQTT Connector のサービス品質の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mqtt3-connector/1.0/mqtt3-connector-quality-of-service.md
canonical_url: https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-quality-of-service
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a43118f97b0872da716f3d3868a5dc52653d110d716db2e1b70a316454a06974
description: MuleSoft Documentation Site
products:
  - MQTT Connector
release: "1.0"
latest: true
---
# MQTT Connector のサービス品質の設定

MQTT プロトコルを使用すると、インバウンドまたはアウトバウンドメッセージの配信保証のレベルを指定できます。このレベルを​_サービス品質_​ (QoS) と呼びます。

MQTT Connector で設定できる QoS レベルを次に示します。

- **AT\_MOST\_ONCE**
    
    メッセージが最大で 1 回配信され (「ファイヤアンドフォゲット」)、配信は保証されません。
- **AT\_LEAST\_ONCE**
    
    メッセージが少なくとも 1 回正しく配信されます。メッセージが複数回配信される可能性があります。
- **EXACTLY\_ONCE**
    
    メッセージが 1 回配信され、配信が保証されます。

パブリッシュされたメッセージとサブスクリプションに共通のトピックが含まれている場合でも、メッセージのパブリッシュとメッセージのサブスクライブでサービス品質が異なることがあります。たとえば、該当のリスナーソースが QoS ​**AT\_MOST\_ONCE**​ (QoS=0) でサブスクライブしている場合、QoS 1 または 2 でパブリッシュされたメッセージは ​**On New Message**​ ソースに正常に配信されない可能性があります。

## [](#関連情報)関連情報

- [MQTT3 Connector の例](https://docs.mulesoft.com/jp/mqtt3-connector/1.0/mqtt3-connector-examples)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)