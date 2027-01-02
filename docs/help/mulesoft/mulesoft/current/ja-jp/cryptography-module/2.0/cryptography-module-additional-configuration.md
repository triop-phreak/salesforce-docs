---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6d36abc01b2a8b41bfc57569d009b809ef7056216019cce3268d08be18b6ea80
title: Cryptography Module - 追加設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cryptography-module/2.0/cryptography-module-additional-configuration.md
canonical_url: https://docs.mulesoft.com/jp/cryptography-module/2.0/cryptography-module-additional-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 698256b7273561850337ebf0c852ddc04c455db59b9a1e308bf3d00e584d0a2a
description: MuleSoft Documentation Site
products:
  - Cryptography Module
release: "2.0"
latest: true
---
# Cryptography Module - 追加設定

Cryptography Module の基本設定が完了したら、追加設定タスクを実行できます。

## [](#ランダム初期化ベクトルの使用の設定)ランダム初期化ベクトルの使用の設定

ランダム初期化ベクトル (IV) を使用するには、​**\[Use random IVs (ランダム IV を使用)\]**​ 項目を設定します。この項目を設定すると、復号化アルゴリズムは復号化中に IV が暗号テキストの先頭に追加されることを想定します。

以下の手順で設定します。

1. Anypoint Studio で Cryptography Module 操作 (​**Jce sign**​ など) をフローにドラッグします。
2. フローから操作を選択します。
3. 操作の設定画面で、プラス記号 (+) をクリックして、モジュールのグローバル設定にアクセスします。
4. **\[Global Element Properties (グローバル要素のプロパティ)\]**​ ウィンドウで、​**\[Use random IVs (ランダム IV を使用)\]**​ 項目を有効化します。

![キーストアおよびランダム IV の使用のオプションが含まれる暗号化 JCE の設定](/mulesoft/current/ja-jp/cryptography-module/2.0/_images/crypto-random-iv.png)

**XML エディター**​ウィンドウでは、この設定は次のように記述されます。

```xml
crypto:jce-config name="Crypto_Jce" doc:name="Crypto Jce" keystore="/Users/MuleSoft/Desktop/jcekeystore.jks" password="mulesoft" useRandomIVs="true">
		<crypto:jce-key-infos >
			<crypto:jce-symmetric-key-info keyId="key100" alias="jceclient100" password="mulesoft" />
		</crypto:jce-key-infos>
	</crypto:jce-config>
```

## [](#関連情報)関連情報

- [Cryptography Module の例](https://docs.mulesoft.com/jp/cryptography-module/2.0/cryptography-module-examples)
- [Cryptography Module リファレンス 2.0](https://docs.mulesoft.com/jp/cryptography-module/2.0/cryptography-module-reference)