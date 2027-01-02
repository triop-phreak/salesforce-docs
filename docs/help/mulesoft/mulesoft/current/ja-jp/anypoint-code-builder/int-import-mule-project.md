---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 000d6844d8fb5c48c818eb171b33e76e3b66aa02ccb648dcd045025d9abb48eb
title: IDE へのプロジェクトのインポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/int-import-mule-project.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/int-import-mule-project
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 40edc7a6ddd5f5213b36a1450adfd7ca0aaf1f1b4844f7f1ef20e13e972fb201
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# IDE へのプロジェクトのインポート

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

プロジェクトの JAR ファイルまたはフォルダーを IDE のワークスペースにインポートします。 プロジェクトディレクトリには、インテグレーションまたは実装用の Mule アプリケーションが含まれます。

インポートの問題が発生する場合は、「Anypoint Code Builder リリースノート」の​[「Known Issues (既知の問題)」](https://docs.mulesoft.com/jp/anypoint-code-builder/acb-release-notes#import-issues)​または[トラブルシューティング](https://docs.mulesoft.com/jp/anypoint-code-builder/troubleshooting)で回避策を確認してください。

アプリケーションからのリソースでプロジェクトをパッケージ化している JAR ファイルを​_エクスポート_​するには、[Mule プロジェクトのエクスポート](https://docs.mulesoft.com/jp/anypoint-code-builder/int-export-mule-project)を参照してください。

## [](#始める前に)始める前に

- [Web またはデスクトップ IDE をセットアップしてアクセスします](https://docs.mulesoft.com/jp/anypoint-code-builder/start-acb)​。
- IDE で開いているプロジェクトをすべて閉じます。
    
    手順を表示
    
    - デスクトップ IDE で、​**\[File (ファイル)\]**​ > ​**\[Close Folder (フォルダーを閉じる)\]**​ を選択する。
    - クラウド IDE で、​![](anypoint-code-builder::icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[File (ファイル)\]**​ > ​**\[Close Folder (フォルダーを閉じる)\]**​ を選択する。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">別のプロジェクトフォルダー内でプロジェクトフォルダーを開いたり、展開したりしないでください。</td></tr></tbody></table>

## [](#import-desktop)デスクトップ IDE にプロジェクトをインポートして開く

デスクトップ IDE を使用してプロジェクトディレクトリまたは共有可能な JAR ファイルをプロジェクトワークスペースにアップロードします。

- [共有可能なプロジェクト JAR ファイルをデスクトップ IDE にインポートする](#desktop-project-package)
- [プロジェクトフォルダーをデスクトップ IDE にインポートする](#desktop-project-folder)
- [デスクトップ IDE またはクラウド IDE からプロジェクトフォルダーを開く](#both-open-project-folder)

### [](#desktop-project-package)共有可能なプロジェクト JAR ファイルをデスクトップ IDE にインポートする

Mule プロジェクトのスナップショットの共有可能な JAR ファイルをデスクトップ IDE にインポートします。

共有可能な JAR ファイルを作成するには、​[「共有可能な JAR ファイルにエクスポートする」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-export-mule-project#shareable)​を参照してください。 コンテンツに連動関係は含まれないため、コンテンツは軽量です。 IDE では、プロジェクトの ​`pom.xml`​ で設定された連動関係が生成されます。

共有可能な JAR ファイルをデスクトップ IDE にインポートする手順は、次のとおりです。

1. IDE で開いているプロジェクトがないことを確認します。
2. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - **\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
3. 次のコマンドを入力します。
    
    ```command
    MuleSoft: Import a Mule Project
    ```
4. インポートする共有可能な JAR ファイルに移動し、​**\[Select jar file to import (インポートする JAR ファイルを選択)\]**​ をクリックします。
5. JAR ファイルを展開するフォルダー (ホームディレクトリや、Mule プロジェクトフォルダー​_外部_​のフォルダーなど) に移動します。
6. **\[Select project folder (プロジェクトフォルダーを選択)\]**​ をクリックします。
    
    IDE により、プロジェクトの共有可能な JAR ファイルが選択したフォルダーに展開されます。
7. Mule プロジェクトフォルダーが閉じている場合は、プロジェクトの​_ルート_​ディレクトリでプロジェクトの​[ワークスペースを開きます](#both-open-project-folder)​。
    
    グラフィカルキャンバスの読み込みに加えて、IDE はプロジェクトの ​`pom.xml`​ で定義された連動関係も読み込みます。 Mule Runtime または Java 設定がない場合は、キャンバスから使用するバージョンを設定します。
    
    ライブラリは、プロジェクトフォルダー内の ​`target/repositories`​ ディレクトリに読み込まれます。
8. プロジェクトをテストします。
    
    1. 開いているプロジェクトでエラーをチェックし、設定 XML とキャンバスが正しく読み込まれていることを確認します。これは、コンポーネントの連動関係が解決されたことを示します。
    2. 設定 XML 内のポートやファイルパスなど、変更する設定を確認します。
    3. プロジェクトを実行してデバッグします。
        
        案内については、​[「デバッグモードでのアプリケーションの実行」](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#run-debug-mode)​を参照してください。

### [](#desktop-project-folder)プロジェクトフォルダーをデスクトップ IDE にインポートする

一般的には、共有可能な JAR ファイルをインポートするか、ファイルディレクトリからプロジェクトワークスペースを開きますが、Mule プロジェクトフォルダーを \[Explorer\] ビューにドラッグしてプロジェクトを VS Code ワークスペースで開くこともできます。

デスクトップに保存されている Anypoint Studio (Studio) からのプロジェクトを含め、有効なプロジェクトフォルダーを開きます。または、​[デスクトップ IDE またはクラウド IDE からプロジェクトフォルダーを開く](#both-open-project-folder)​の手順を使用して、フォルダーを IDE にドラッグアンドドロップするのではなくプロジェクトをファイルディレクトリから開きます。

プロジェクトフォルダーをデスクトップ IDE にインポートする手順は、次のとおりです。

1. IDE で開いているプロジェクトがないことを確認します。
2. プロジェクトフォルダーの場所に移動します。
    
    1. コマンドパレットを開きます。
        
        手順を表示
        
        - キーボードショートカットを使用する。
            
            - Mac: Cmd+Shift+p
            - Windows: Ctrl+Shift+p
        - **\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    2. 次のコマンドを入力します。
        
        ```command
        File: Open Folder
        ```
    3. インポートしたプロジェクトのフォルダー (ホームディレクトリや、Mule プロジェクトフォルダー​_外部_​のフォルダーなど) に移動して選択し、​**\[Open (開く)\]**​ をクリックします。
3. プロジェクトディレクトリをコンピューターから VS Code のエクスプローラービューにドラッグします。次に例を示します。
    
    ![プロジェクトフォルダーをエクスプローラービューにドラッグ](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-drag-folder.png)
4. **\[Copy Folder (フォルダーをコピー)\]**​ を選択します。
    
    代わりに ​**\[Add Folder to Workspace (ワークスペースにフォルダーを追加)\]**​ を選択した場合は、エクスプローラーでプロジェクトを選択し、右クリックして ​**\[Remove Folder from Workspace (ワークスペースからフォルダーを削除)\]**​ を選択することで、最初からやり直すことができます。 削除したら、プロジェクトフォルダーをワークスペースには追加せずに、IDE にドラッグしてコピーします。
5. Mule プロジェクトフォルダーが閉じている場合は、プロジェクトの​_ルート_​ディレクトリでプロジェクトの​[ワークスペースを開きます](#both-open-project-folder)​。
    
    グラフィカルキャンバスの読み込みに加えて、IDE はプロジェクトの ​`pom.xml`​ で定義された連動関係も読み込みます。 Mule Runtime または Java 設定がない場合は、キャンバスから使用するバージョンを設定します。
    
    ライブラリは、プロジェクトフォルダー内の ​`target/repositories`​ ディレクトリに読み込まれます。
6. 確認を促されたら、​**\[Set Version (バージョンを設定)\]**​ をクリックして、​**\[Project Properties (プロジェクトプロパティ)\]**​ タブでサポートされる Mule Runtime または Java バージョンを設定します。
7. プロジェクトをテストします。
    
    1. 開いているプロジェクトでエラーをチェックし、設定 XML とキャンバスが正しく読み込まれていることを確認します。これは、コンポーネントの連動関係が解決されたことを示します。
    2. 設定 XML 内のポートやファイルパスなど、変更する設定を確認します。
    3. プロジェクトを実行してデバッグします。
        
        案内については、​[「デバッグモードでのアプリケーションの実行」](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#run-debug-mode)​を参照してください。

## [](#import-web)クラウド IDE にプロジェクトをインポートして開く

クラウド IDE を使用すると、プロジェクトディレクトリまたは JAR ファイルをワークスペースにアップロードできます。

- [共有可能なプロジェクト JAR ファイルをクラウド IDE にインポートする](#web-project-package)
- [プロジェクトフォルダーをクラウド IDE にインポートする](#web-project-folder)
- [デスクトップ IDE またはクラウド IDE からプロジェクトフォルダーを開く](#both-open-project-folder)

### [](#web-project-package)共有可能なプロジェクト JAR ファイルをクラウド IDE にインポートする

Mule プロジェクトの JAR ファイルをインポートし、展開したプロジェクトを IDE のワークスペースに読み込みます。

1. クラウド IDE で開いているプロジェクトがないことを確認します。
2. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - ![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
3. 次のコマンドを入力します。
    
    ```command
     File: Open Folder...
    ```
4. Anypoint Code Builder のホームディレクトリ、または Mule プロジェクトフォルダー​_外部_​のディレクトリを選択し、​**\[OK\]**​ をクリックします。
    
    プロンプトが表示されたら、ディレクトリ内のファイルの作成者を信頼します。
    
    Anypoint Code Builder にディレクトリが読み込まれます。
5. 共有可能な JAR ファイルをコンピューターからクラウド IDE の \[Explorer\] ビューにドラッグします。次に例を示します。
    
    ![JAR ファイルをクラウド IDE の \[Explorer\] ビューにドラッグ](_images/int-drag-jar-cloud.png)
    
    プロンプトが表示されたら、ファイルまたはディレクトリの作成者を信頼します。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">IDE の警告​<code>「This file is not displayed in the text editor because it is either binary or uses an unsupported encoding. (このファイルはバイナリであるか、サポートされていない文字コードを使用しているため、テキストエディターに表示されません。)」</code>​への応答として ​<strong>[Open Anyway (このまま開く)]</strong>​ をクリックしないでください。</td></tr></tbody></table>
    
    インポートするフォルダーが大きい場合、Anypoint Code Builder にアップロードの進行状況バーが表示されます。ユーザーはこれをクリックして展開することができます。
6. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - ![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
7. 次のコマンドを選択します。
    
    ```command
    MuleSoft: Import a Mule Project
    ```
8. インポートする共有可能な JAR ファイルに移動して選択します。
9. 展開されたプロジェクトの展開先のフォルダー (ホームディレクトリや、Mule プロジェクトフォルダー​_外部_​のフォルダーなど) に移動して、​**\[OK\]**​ をクリックします。
    
    IDE により、プロジェクトの共有可能な JAR ファイルが選択したフォルダーに展開されます。
10. Mule プロジェクトフォルダーが閉じている場合は、プロジェクトの​_ルート_​ディレクトリでプロジェクトの​[ワークスペースを開きます](#both-open-project-folder)​。
    
    グラフィカルキャンバスの読み込みに加えて、IDE はプロジェクトの ​`pom.xml`​ で定義された連動関係も読み込みます。 Mule Runtime または Java 設定がない場合は、キャンバスから使用するバージョンを設定します。
    
    ライブラリは、プロジェクトフォルダー内の ​`target/repositories`​ ディレクトリに読み込まれます。
11. 確認を促されたら、​**\[Set Version (バージョンを設定)\]**​ をクリックして、​**\[Project Properties (プロジェクトプロパティ)\]**​ タブでサポートされる Mule Runtime または Java バージョンを設定します。
12. プロジェクトをテストします。
    
    1. 開いているプロジェクトでエラーをチェックし、設定 XML とキャンバスが正しく読み込まれていることを確認します。これは、コンポーネントの連動関係が解決されたことを示します。
    2. 設定 XML 内のポートやファイルパスなど、変更する設定を確認します。
    3. プロジェクトを実行してデバッグします。
        
        案内については、​[「デバッグモードでのアプリケーションの実行」](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#run-debug-mode)​を参照してください。

### [](#web-project-folder)プロジェクトフォルダーをクラウド IDE にインポートする

1. クラウド IDE で開いているプロジェクトがないことを確認します。
2. コマンドパレットを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+p
        - Windows: Ctrl+Shift+p
    - ![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
3. 次のコマンドを入力します。
    
    ```command
     File: Open Folder...
    ```
4. Anypoint Code Builder のホームディレクトリ、または Mule プロジェクトフォルダー​_外部_​のディレクトリを選択し、​**\[OK\]**​ をクリックします。
    
    プロンプトが表示されたら、ディレクトリ内のファイルの作成者を信頼します。
    
    Anypoint Code Builder にディレクトリが読み込まれます。
5. プロジェクトフォルダーをコンピューターからクラウド IDE の \[Explorer\] ビューにドラッグします。次に例を示します。
    
    ![プロジェクトフォルダーをクラウド IDE の \[Explorer\] ビューにドラッグ](_images/int-drag-folder-cloud.png)
    
    プロンプトが表示されたら、ファイルまたはディレクトリの作成者を信頼します。
    
    インポートするフォルダーが大きい場合、Anypoint Code Builder にアップロードの進行状況バーが表示されます。ユーザーはこれをクリックして展開することができます。
6. Mule プロジェクトフォルダーが閉じている場合は、プロジェクトの​_ルート_​ディレクトリでプロジェクトの​[ワークスペースを開きます](#both-open-project-folder)​。
    
    グラフィカルキャンバスの読み込みに加えて、IDE はプロジェクトの ​`pom.xml`​ で定義された連動関係も読み込みます。 Mule Runtime または Java 設定がない場合は、キャンバスから使用するバージョンを設定します。
    
    ライブラリは、プロジェクトフォルダー内の ​`target/repositories`​ ディレクトリに読み込まれます。
7. 確認を促されたら、​**\[Set Version (バージョンを設定)\]**​ をクリックして、​**\[Project Properties (プロジェクトプロパティ)\]**​ タブでサポートされる Mule Runtime または Java バージョンを設定します。
8. プロジェクトをテストします。
    
    1. 開いているプロジェクトでエラーをチェックし、設定 XML とキャンバスが正しく読み込まれていることを確認します。これは、コンポーネントの連動関係が解決されたことを示します。
    2. 設定 XML 内のポートやファイルパスなど、変更する設定を確認します。
    3. プロジェクトを実行してデバッグします。
        
        案内については、​[「デバッグモードでのアプリケーションの実行」](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#run-debug-mode)​を参照してください。

## [](#both-open-project-folder)デスクトップ IDE またはクラウド IDE からプロジェクトフォルダーを開く

アプリケーションのプロジェクトワークスペースフォルダーを開くか、再度開きます。この手順は、Anypoint Code Builder で構築されたプロジェクトと、デスクトップに保存されている、Anypoint Studio (Studio) で構築されたプロジェクトで機能します。

プロジェクトフォルダーを Studio からクラウド IDE にインポートするには、​[プロジェクトフォルダーをクラウド IDE にインポートする](#web-project-folder)​の手順を使用します。

1. Mule プロジェクトフォルダーが閉じている場合は、プロジェクトの​_ルート_​ディレクトリでプロジェクトを開きます。
    
    1. コマンドパレットを開きます。
        
        手順を表示
        
        - キーボードショートカットを使用する。
            
            - Mac: Cmd+Shift+p
            - Windows: Ctrl+Shift+p
        - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
        - クラウド IDE で、​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Command Palette (コマンドパレット)\]**​ を選択する。
    2. 次のコマンドを入力します。
        
        ```command
        File: Open Folder...
        ```
    3. プロジェクトの​_ルート_​フォルダーに移動して選択します。次に例を示します。
        
        - インテグレーションまたは実装例
        - 設計プロジェクトの例
        
        Anypoint Code Builder のインテグレーションまたは実装プロジェクトのルートフォルダーとサブディレクトリの例:
        
        ![インテグレーションまたは実装プロジェクトのプロジェクトフォルダー](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-open-root.png)
        
        VS Code はルートをワークスペースとして扱うため、IDE でキャンバスを適切に読み込めます。
        
        Anypoint Code Builder の API 設計プロジェクトのルートディレクトリの例:
        
        ![設計プロジェクトのプロジェクトフォルダー](/mulesoft/current/ja-jp/anypoint-code-builder/_images/int-open-root-design.png)
        
        プロジェクトのルートは、プロジェクトの作成時に Anypoint Code Builder によって生成される最上位のフォルダーです。プロジェクトルートの親または上位ディレクトリに移動したり、いずれかの子または下位ディレクトリに移動したりしないでください。
2. プロジェクトの設定 XML ファイルが自動的に開かない場合は、そのファイルをクリックします。
3. キャンバス UI が自動的に開かない場合は、アクティビティバーの ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-tree-view.png)​ (​**Show Mule graphical mode (Mule グラフィカルモードを表示)**​) アイコンをクリックしてキャンバス UI を開きます。
4. プロジェクトの読み込み時の進行状況を監視するには、\[Output (出力)\] パネルを開きます。
    
    手順を表示
    
    - キーボードショートカットを使用する。
        
        - Mac: Cmd+Shift+u
        - Windows: Ctrl+Shift+u
    - デスクトップ IDE で、​**\[View (表示)\]**​ > ​**\[Output (出力)\]**​ を選択する。
    - クラウド IDE で、​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-menu.png)​ (メニュー) アイコンをクリックし、​**\[View (表示)\]**​ > ​**\[Output (出力)\]**​ を選択する。
5. ドロップダウンリストから ​**\[Mule DX Server (Mule DX サーバー)\]**​ を選択します。スキャフォールディングエラーのみを表示するには、リストから ​**\[Mule DX Server: Scaffolding (Mule DX サーバー: スキャフォールディング)\]**​ を選択します。
6. プロジェクトをテストします。
    
    1. 開いているプロジェクトでエラーをチェックし、設定 XML とキャンバスが正しく読み込まれていることを確認します。これは、コンポーネントの連動関係が解決されたことを示します。
    2. 設定 XML 内のポートやファイルパスなど、変更する設定を確認します。
    3. プロジェクトを実行してデバッグします。
        
        案内については、​[「デバッグモードでのアプリケーションの実行」](https://docs.mulesoft.com/anypoint-code-builder/int-debug-mule-apps#run-debug-mode)​を参照してください。