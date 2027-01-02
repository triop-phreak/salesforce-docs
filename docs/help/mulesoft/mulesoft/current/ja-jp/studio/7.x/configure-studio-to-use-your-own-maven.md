---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 74169949a23f7f8c84a2655e29a783e2713a9f0211a37e3ed19bab9a2de457ca
title: 自身の Maven を使用するための Studio の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/configure-studio-to-use-your-own-maven.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/configure-studio-to-use-your-own-maven
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 684352208eb885290592315e4fa19b07f70bc698ac20b873d8fb3374bdb53dcb
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# 自身の Maven を使用するための Studio の設定

Anypoint Studio には Maven がバンドルされていますが、Studio で外部の Maven インストールを使用することもできます。

1. Studio を開きます。
2. Studio の動作環境設定に移動します。
    
    - macOS の場合は、​**\[Anypoint Studio\] > \[Settings (設定)\]**​ に移動します。
    - Windows の場合は、​**\[Anypoint Studio\] > \[Preferences (プリファレンス)\]**​ に移動します。
3. \[Preferences (プリファレンス)\] パネルで、​**\[Anypoint Studio\] > \[Maven\]**​ に移動します。
4. **\[Use embedded Maven Installation (埋め込み Maven インストールを使用)\]**​ の選択を解除します。
5. **\[Maven installation home directory (Maven インストールのホームディレクトリ)\]**​ 項目の横にある ​**\[Browse (参照)\]**​ をクリックします。
6. Maven のルートインストールパスを選択して ​**\[Open (開く)\]**​ をクリックします。
7. **\[Test Maven Configuration (Maven 設定をテスト)\]**​ をクリックして Studio で Maven が正しく設定されていることを確認します。
    
    ![\*Preferences (プリファレンス)\* メニューで Maven のオプションがハイライトされています。](/mulesoft/current/ja-jp/studio/7.x/_images/maven-preferences.png)
8. **\[Apply and Close (適用して閉じる)\]**​ をクリックします。

## [](#関連情報)関連情報

- [Maven プリファレンスリファレンス](https://docs.mulesoft.com/jp/studio/7.x/maven-preferences-reference)