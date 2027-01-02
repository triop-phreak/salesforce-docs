---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d83b7b0b3862736c0ae649f83af27d1b4867284a38346c5ce1c1161ef1a0a94
title: ホームディレクトリへのフォルダーの追加
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/start-add-folders.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/start-add-folders
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e0a5d81120865ab61c51c0e175aa2175a1635f8a0c40517563e7033ab5ec91dd
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# ホームディレクトリへのフォルダーの追加

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

プロジェクトを作成すると、Anypoint Code Builder によりプロジェクトはデフォルトでホームディレクトリに保存されます。プロジェクトの他のフォルダーを IDE に作成できます。

別のプロジェクトディレクトリ内にプロジェクトを作成しないでください。

## [](#クラウド-ide-にプロジェクトフォルダーを作成する)クラウド IDE にプロジェクトフォルダーを作成する

Mule プロジェクトを保存するフォルダーをホームディレクトリの下に作成する手順は、次のとおりです。

1. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
2. 次のコマンドを選択します。
    
    ```command
    File: Open Folder...
    ```
    
    ![コマンドパレットでのコマンドの検索](/mulesoft/current/ja-jp/anypoint-code-builder/_images/file-open-folder-command.png)
3. Anypoint Code Builder ホームディレクトリを選択します。
    
    ![\[Open Folder (フォルダーを開く)\] 項目へのホームディレクトリの追加](_images/select-home-directory.png)
    
    確認を促されたら、ディレクトリ内のファイルの作成者を信頼します。
    
    ![フォルダー内のファイルの作成者の信頼](/mulesoft/current/ja-jp/anypoint-code-builder/_images/trust-home-directory.png)
4. Anypoint Code Builder にホームディレクトリが読み込まれたら、\[Explorer\] ビューを右クリックして、​**\[New Folder (新規フォルダー)\]**​ を選択します。
    
    ![\[Explorer\] からの \[New Folder (新規フォルダー) の選択\]](_images/new-folder-home-directory.png)
5. 新しいディレクトリに名前を付けて、Enter キーを押す。
6. ![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[File (ファイル)\]**​ > ​**\[Close Folder (フォルダーを閉じる)\]**​ を選択して、ホームディレクトリを閉じます。
    
    ![\[File (ファイル)\] メニューからのフォルダーの選択](_images/close-working-directory.png)

## [](#デスクトップ-ide-にプロジェクトフォルダーを作成する)デスクトップ IDE にプロジェクトフォルダーを作成する

デスクトップ IDE からプロジェクトのローカルフォルダーを作成する手順は、次のとおりです。

1. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
2. 次のコマンドを選択します。
    
    ```command
     File: Open Folder...
    ```
    
    ![コマンドパレットからフォルダーを開く](/mulesoft/current/ja-jp/anypoint-code-builder/_images/file-open-folder-command.png)
3. ローカルディレクトリを使用して新しいフォルダーを作成します。

## [](#デスクトップ-ide-またはクラウド-ide-からプロジェクトフォルダーを作成する)デスクトップ IDE またはクラウド IDE からプロジェクトフォルダーを作成する

IDE のターミナルを使用してフォルダーを作成します。

1. 開いているプロジェクトがないことを確認します。 Unresolved include directive in modules/ROOT/pages/start-add-folders.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]
2. 次のコマンドを入力してフォルダーを作成します。
    
    ```none
    mkdir <name-of-your-folder>
    ```
    
    `<name-of-your-folder>`​ をディレクトリの任意の名前に置き換えます。