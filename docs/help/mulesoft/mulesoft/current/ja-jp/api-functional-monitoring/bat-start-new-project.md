---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fbc938b32a7b28b968e2be677bdb8fc5121bbec80aacff7d7a23bd4470963c5a
title: 新しいテストスイートの開始
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/bat-start-new-project.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/bat-start-new-project
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87bddd5cd0a3d64fa4a22e0efe92c85309fbafadb2473cd6c91c9848522f3e6c
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# 新しいテストスイートの開始

API エンドポイントをテストする新しいテストスイートを開始する場合、簡単な手順を実行して、​`bat.yaml`​ という名前のファイルを作成し、最初の行を入力します。このファイルにより、テストスイートの構造が BAT CLI に伝わります。

## [](#新しいテストスイートの開始)新しいテストスイートの開始

1. コンピューターのファイルシステムにディレクトリを作成します。
2. 新しいディレクトリに移動します。
3. `bat.yaml`​ という名前のファイルを作成します。
4. 編集するファイルを開きます。
5. 次の 5 つの行を追加して、テストスイートの名前を指定します。
    
    ```yaml
    suite:
      name: "name_of_suite_of_tests"
    
    files:
    ```
    
    name\_of\_suite\_of\_tests
    
    記述するテストのスイートに付ける名前を指定します。
6. ファイルを保存します。
7. ディレクトリにテストを作成するフォルダーを作成します。
    
    フォルダーには任意の名前を付けることができます。
8. 省略可能: `config`​ という名前のフォルダーを作成します。
    
    このフォルダーでは、テストで使用する設定ファイルを作成します。設定ファイルには、実行時にテストに挿入される変数が含まれます。​`config`​ 変数を使用して、それらの変数をテストで参照できます。
    
    たとえば、設定ファイルの ​`url`​ という名前の変数を参照するには、'$(config.url)' という参照を使用します。​`bat`​ コマンドを実行してテストを実行する場合、​`--config=file.dwl`​ オプションを含めて使用する設定ファイルを指定します。​`file.dwl`​ はテストスイートのフォルダーの設定ファイルのパスと名前です。

## [](#次のステップ)次のステップ

テストの記述を開始できます。

## [](#関連情報)関連情報

- [テストスイートの例](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-example-test-suite)