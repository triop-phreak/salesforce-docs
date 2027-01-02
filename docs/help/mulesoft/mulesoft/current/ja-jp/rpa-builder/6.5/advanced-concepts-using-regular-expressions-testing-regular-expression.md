---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e23999ed154b855e7b79bbf6211c2e144baecf581fa5ab41d2f28f5d9f6d6849
title: 正規表現のテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/advanced-concepts-using-regular-expressions-testing-regular-expression.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/advanced-concepts-using-regular-expressions-testing-regular-expression
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a5de1bbfaeb483777e44a147d175f3fb257fc32a827cc223b8a7e7ccafad2b4
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# 正規表現のテスト

_\[Regex Tester (正規表現テスター)\]_​ は、正規表現の作成とテストができる RPA Builder のツールです。 _\[Regex Tester (正規表現テスター)\]_​ は 3 つの方法で開くことができます。

- 上部のメニューバーで ​**\[Tools (ツール)\]**​ → ​**\[Open Regex Tester (正規表現テスターを開く)\]**​ をクリックします。
- 上部のメニューバーで ​**\[Open Regex Tester (正規表現テスターを開く)\]**​ ボタン (​![「Regex Tester (正規表現テスター)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/advanced-concepts-using-regular-expressions-testing-regular-expression-image1.png)​) をクリックします。
- 正規表現をサポートする​_アクションステップ_​で、​**\[Test Regex (正規表現をテスト)\]**​ ボタン (​![「Regex Tester (正規表現テスター)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/test-regex-icon.png)​) をクリックします。
    
    この方法で ​_\[Regex Tester (正規表現テスター)\]_​ を開くと、​_アクションステップ_​に関連付けられているすべての正規表現とテキストパターンが自動的にツールに転送されます。

## [](#正規表現テスターウィザード)正規表現テスターウィザード

![正規表現テスターウィザード](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/advanced-concepts-using-regular-expressions-testing-regular-expression-image2.png)

- **Regex (正規表現)**​
    
    テストする正規表現を入力します。一般的に使用される正規表現を選択するには、​**\[Commonly used Regex (一般的に使用される正規表現)\]**​ から目的のエントリをダブルクリックします。
- **Test Pattern (テストパターン)**​
    
    正規表現のテストで使用するテキストを入力します。\[Execute Test (テストを実行)\] ボタンをクリックして、テストを実行します。​**\[Test Pattern (テストパターン)\]**​ 項目で一致が強調表示されます。
- **Commonly used Regex (一般的に使用される正規表現)**​
    
    このテーブルには、​**\[Regex (正規表現)\]**​ 項目で使用できる一般的に使用される正規表現が含まれます。目的のエントリをダブルクリックして、​_\[Regex (正規表現)\]_​ 項目に転送します。

## [](#関連情報)関連情報

- [正規表現の例](https://docs.mulesoft.com/jp/rpa-builder/6.5/advanced-concepts-using-regular-expressions-examples)