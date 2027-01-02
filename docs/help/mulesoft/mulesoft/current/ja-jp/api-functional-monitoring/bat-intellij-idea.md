---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6e534475c1b2f4ee119e87b3a87d79b4cb9f734533284363306ae3ce52f9ee80
title: IntelliJ IDEA での BAT テストの記述および実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/bat-intellij-idea.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/bat-intellij-idea
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce8e823744149c0f0e032c8eec8c462839591e8baaef4abfdc1e49a1d4e7b567
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# IntelliJ IDEA での BAT テストの記述および実行

IntelliJ IDEA で BAT テストを記述して実行できます。DataWeave 2.0 Intellij プラグインは必要なサポートを追加するものであり、次のような機能があります。

- ローカルリファクタリングのサポート
- 構文の強調表示
- 編集中の BAT テストの構造の表示
- MULE XML 言語のインジェクション
- 文字列補間
- テスト実行のサポート

## [](#このタスクについて)このタスクについて

この手順では、IntelliJ IDEA でサポートするために BAT プロジェクトを変更し、そのプロジェクトを開き、新しいテストファイルを作成して、テストを実行する方法について説明します。

## [](#始める前に)始める前に

- DataWeave 2.0 IntelliJ プラグインが IntelliJ IDEA エディターにインストールされていることを確認します。次の手順に従ってインストールできます。
    
    1. IntelliJ IDEA でプリファレンスを開きます。
    2. **\[Plugins (プラグイン)\]**​ を選択してから ​**\[Browse Repositories (リポジトリを参照)\]**​ をクリックします。
    3. **\[Manage Repositories (リポジトリを管理)\]**​ をクリックします。
    4. プラスアイコンをクリックして、カスタムリポジトリを追加します。
    5. 次の URL を貼り付けます: [https://plugins.jetbrains.com/plugins/Develop/10362](https://plugins.jetbrains.com/plugins/Develop/10362)
    6. **\[Check Now (今すぐ確認)\]**​ をクリックしてリポジトリにアクセスできることを確認します。続いて、​**\[OK\]**​ をクリックします。
    7. **\[Browse Repositories (リポジトリを参照)\]**​ ダイアログで、​`dataweave`​ を検索します。
    8. **\[DataWeave 2.0 IntelliJ Plugin (DataWeave 2.0 IntelliJ プラグイン)\]**​ を選択してからプラグイン詳細で ​**\[Install (インストール)\]**​ をクリックします。
    9. IntelliJ IDEA を再起動します。
- ターミナルウィンドウで BAT にログインして ​`bat --update`​ コマンドを実行し、BAT CLI の最新バージョンがあることを確認します。

## [](#intellij-idea-での-bat-テストの記述および実行)IntelliJ IDEA での BAT テストの記述および実行

1. 使用する BAT プロジェクトがまだない場合、ターミナルウィンドウで ​`bat init`​ コマンドを使用して作成します。
2. プロジェクトフォルダー内で、​`bat idea`​ コマンドを実行します。
    
    **結果**​: このコマンドによって、​`_project-name_​.iml`​ プロジェクトで新しいファイルが作成されます:
3. IntelliJ IDEA で、プロジェクトフォルダーを選択してプロジェクトを開きます。
4. **\[Project Structure (プロジェクト構造)\]**​ ダイアログで、プロジェクトで使用する Java SDK を設定します。
5. テストを記述する場合は、新しいテストファイルを作成します。
    
    1. テストが含まれるフォルダーを右クリックし、​**\[New (新規)\]**​ > ​**\[DataWeave Component (DataWeave コンポーネント)\]**​ の順に選択します。
    2. ダイアログボックスで、​**\[Kind (種類)\]**​ 項目の ​**\[Bat Test (Bat テスト)\]**​ を選択します。
    
    **結果**​: 新しい Bat テストファイルが Tests フォルダーに表示されます。このファイルをダブルクリックしてエディターペインで開きます。そのファイルでテストを記述します。
6. テストを実行するには、次の手順を実行します。
    
    1. エディターでテストを開きます。
    2. ファイル内を右クリックして、​**\[Run (実行)\]**​ > ​**\[Bat Test ​_filename_​ (Bat テスト ​_filename_​)\]**​ の順に選択します。
    
    **結果**​: テストの出力が ​**\[Run (実行)\]**​ ツールウィンドウに表示されます。