---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 14414ddbd9a137680bccc09f09a57b7303a525f84e91e580f411f78a122ad1de
title: SAP Connector 5.0 へのアップグレード - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-connector/5.1/sap-connector-5-upgrade.md
canonical_url: https://docs.mulesoft.com/jp/sap-connector/5.1/sap-connector-5-upgrade
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1597490c24b3d02744ad11b4b2b3de30784fca24077f9c97bfead8f80892f68e
description: MuleSoft Documentation Site
products:
  - SAP Connector
release: "5.1"
latest: false
---
# SAP Connector 5.0 へのアップグレード - Mule 4

SAP 用 Anypoint Connector バージョン 5.0 には、機能強化と変更が含まれます。SAP Connector 5.0 で導入された主な変更の一部を次に示します。

- `Create`​ 操作が `Retrieve IDoc`​ という名前に変更されました。
- Execute BAPI Function over qRFC、tRFC、sRFC の各操作が Synchronous Remote Function Call (sRFC) および Asynchronous Remote Function Call (aRFC) 操作にマージされました。
- `Disable function template cache`​ フラグが `Disable JCo internal cache`​ という名前に変更され、関数とソースの両方に適用されます。デフォルト値は `false`​ です。
- ソースの別名には `source`​ の代わりに `-listener`​ が含まれるようになりました。 たとえば、XML は `sap:document-source`​ から `sap:document-listener`​ に変更されます。
- SAP 設定には次の変更があります。
- SAP インバウンド設定と SAP アウトバウンド設定が新しい SAP 設定にマージされました。
- **\[Message Server (メッセージサーバー)\]**​ 項目が **\[General (一般)\]**​ タブに含まれるようになりました。  
    この新しい設定により、コネクタで使用する設定をより直感的に理解できるようになります。

これらの新機能と機能強化によって、後方互換性の問題が生じる場合があります。

## [](#アップグレード手順)アップグレード手順

1. Studio で Mule プロジェクトを作成します。
2. **\[Mule Palette (Mule パレット)\]**​ で、**\[Search in Exchange (Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「SAP」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、**\[SAP Connector - Mule 4 (SAP Connector - Mule 4)\]**​ を選択します。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。
7. プロジェクトの `pom.xml`​ ファイルで、`sap-connector`​ の連動関係バージョンが 5.x.x であることを確認します。
    
    <dependency>
        <groupId>com.mulesoft.connectors</groupId>
        <artifactId>mule-sap-connector</artifactId>
        <version>5.x.x</version>
        <classifier>mule-plugin</classifier>
    </dependency>
    
    Anypoint Studio はコネクタを自動的にアップグレードします。

## [](#関連情報)関連情報

[SAP Connector リファレンス 5.0](https://docs.mulesoft.com/jp/sap-connector/5.1/sap-connector-reference)