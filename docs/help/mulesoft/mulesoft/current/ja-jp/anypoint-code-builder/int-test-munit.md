---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 19c6a5131bbaf627097eeadc32bcb17062de3bfcc853610c8c6156f236f519b1
title: MUnit を使用したプロジェクトのテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-code-builder/int-test-munit.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-code-builder/int-test-munit
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68d59e6407739eeab75e81ec9f5ccf9eea31020d1895325106b4bb03cbde6cd7
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
# MUnit を使用したプロジェクトのテスト

![logo cloud IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-cloud-ide.png "Cloud IDE") Cloud IDE

![logo desktop IDE](/mulesoft/current/ja-jp/_/img/logos/deployment-desktop-ide.png "Desktop IDE") Desktop IDE

**進行中のベータリリース**​: **クラウド IDE は進行中のベータリリースです**​。ベータ状態での Anypoint Code Builder の使用には、IDE で入手できる、該当するベータサービス契約条件が適用されます。

Anypoint Code Builder で実装プロジェクトとインテグレーションプロジェクトの MUnit テストを作成、実行、変更します。MUnit テストファイルが含まれるプロジェクトをインポートします。

MUnit は、​[「MUnit の概要」](https://docs.mulesoft.com/munit/latest/)​で説明されているように Mule アプリケーションで単体テストを作成および実行するための MuleSoft 単体テストフレームワークです。

MUnit を使用して、MUnit テストと MUnit テストスイートを作成します。MUnit テストは、​`<munit:test>`​ 要素によって定義される個別のテストケースであり、Mule アプリケーションの機能をテストするための特定の検証とアサーションが含まれています。MUnit テストスイートは、複数の MUnit テストのコンテナです。これは、通常は ​`/src/test/munit`​ ディレクトリにある XML ファイルでテストを整理します。

Anypoint Code Builder には、テストを実行できる ​**\[Testing (テスト)\]**​ パネルが用意されています。テストスイートは、​**\[Explorer\]**​ のプロジェクトディレクトリ ​`/src/test/munit`​ 内にもあります。IDE には、MUnit テストスイートを作成および維持するためのキャンバス、テストの状況を示す \[Testing Results (テスト結果)\] パネル、テストの状況を識別するログも表示されます。

Anypoint Extension Pack に含まれる Anypoint Code Builder - MUnit 拡張機能では、Anypoint Code Builder の MUnit 機能がサポートされています。拡張機能については、​[「Anypoint Extension Pack」](https://docs.mulesoft.com/jp/anypoint-code-builder/#extension-pack)​を参照してください。

## [](#prereqs)始める前に

MUnit の基礎を理解します。テスト設定に関する概要と指針については、MUnit ドキュメントを参照してください。

- [MUnit Overview](https://docs.mulesoft.com/munit/latest/)
- [MUnit Test Structure Fundamentals](https://docs.mulesoft.com/munit/latest/munit-test-concept)
- [MUnit Event Processors](https://docs.mulesoft.com/munit/latest/event-processors)
- [MUnit Cookbook](https://docs.mulesoft.com/munit/latest/munit-cookbook)

## [](#workflow)MUnit タスクとワークフロー

ワークフローに 1 つ以上のステップを含めることができます。

1. [テストとテストスイートの作成](#create-tests)
2. [テストを開く](#open-test)
3. [テストの実行](#run)
4. [デバッグ](#run-debug)
5. [エラーの修正](#fix-errors)
6. [MUnit テストが含まれるプロジェクトのインポート](#import-test)

## [](#create-tests)MUnit テストおよびテストスイートを作成する

フローから、またはキャンバスか XML エディターを使用して、MUnit テストおよびテストスイートを設定します。

- [MUnit テストスイートを作成する](#create-suite)
- [MUnit テストを作成する](#create-test)

### [](#create-suite)MUnit テストスイートを作成する

**\[Explorer\]**​ からプロジェクトの MUnit テストスイートを作成します。

1. **\[Explorer\]**​ で、​`/src/test/munit`​ にプロジェクトを開きます。
2. `munit`​ フォルダーにスイートファイルを作成します。
    
    1. `munit`​ フォルダーを右クリックし、​**\[New MUnit Test Suite File (新規 MUnit テストスイートファイル)\]**​ を選択します。
    2. スイートの名前を入力します (例: `my-suite.xml`​)。
        
        スコープとフロー構造のオプションを使用して新しいテストを作成するためのリンクを含むキャンバスが表示されます。
        
        新しいスイートファイルには、XML 宣言 (​`<?xml>`​) と、​`<mule/>`​ および ​`<mule-config>`​ 要素が含まれます。次に例を示します。
        
        ```xml
        <?xml version="1.0" encoding="UTF-8"?>
        
        <mule xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                         xmlns:munit="http://www.mulesoft.org/schema/mule/munit"
                         xmlns:munit-tools="http://www.mulesoft.org/schema/mule/munit-tools"
                         xmlns="http://www.mulesoft.org/schema/mule/core"
                         xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
                         xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
                         http://www.mulesoft.org/schema/mule/munit http://www.mulesoft.org/schema/mule/munit/current/mule-munit.xsd
                         http://www.mulesoft.org/schema/mule/munit-tools
                         http://www.mulesoft.org/schema/mule/munit-tools/current/mule-munit-tools.xsd">
        
          <munit:config name="my-suite.xml" />
        
        </mule>
        ```
3. テストをカスタマイズするには、キャンバスからコンポーネントを選択します。
    
    - 「munit:before-test」、「munit:after-test」などの ​**Behavior**​ コンポーネントを使用すると、テストの条件を設定できます。
    - **Execution**​ コンポーネント、「<flow-ref>」または「<munit:execution>」ブロック内のインラインフロー定義を使用すると、テストするアクションまたはプロセスを指定できます。
    - 「munit:assert-that」などの ​**Validation**​ コンポーネントを使用すると、実行フェーズ後にアプリケーションの出力または状態をチェックして、期待される結果と一致していることを確認し、アプリケーションが意図したとおりに動作することを確認できます。
        
        詳細は、[MUnit Event Processors](https://docs.mulesoft.com/munit/latest/event-processors)を参照してください。
4. [MUnit テストを作成する](#create-test)​に進みます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Code Builder では、キャンバスから MUnit テストスイートを作成するために MUnit 3.4.0 以降が必要です。</td></tr></tbody></table>

### [](#create-test)MUnit テストを作成する

新規または既存のテストスイートで MUnit テストを作成します。​`flow`​ コンポーネントを右クリックするか、キャンバスまたは XML エディターを使用して、MUnit テストを開始します。テスト設定に関する指針は、前提条件に記載されている ​[MUnit ドキュメント](#prereqs)​を参照してください。

#### [](#create-test-from-flow)フローからテストを作成する

Mule アプリケーション内の特定のフローをテストするために設計された MUnit テストの基本構造を生成します。

1. Mule プロジェクトを開きます。
2. キャンバスで、​`flow`​ コンポーネントを右クリックします。
3. **\[Create Test (テストを作成)\]**​ を選択します。
4. Anypoint Code Builder によって、選択したフローを対象とするテスト構造の新しい MUnit テストスイートファイルがプロジェクトの ​`/src/test/munit`​ フォルダーに作成されます。

#### [](#create-test-from-canvas)キャンバスからテストを作成する

[MUnit テストスイートを作成する](#create-suite)​を参照してください。

#### [](#create-test-from-xml)XML エディターからテストを作成する

1. エディターでテストスイート XML を開きます。
    
    案内については、​[MUnit テストを開く](#open-test)​を参照してください。
2. XML で、Ctrl+Space を押して使用可能なオプションを表示し、​`「munit」`​と入力します。例:
    
    ![XML のオートコンプリートを使用した MUnit テスト要素の選択](anypoint-code-builder::munit-tests-test-xml-autocomplete.png)
3. `munit:test`​ を選択し、スイートのテスト要素を挿入します。例:
    
    ```xml
    <munit:test name="name" >
    
    </munit:test>
    ```
4. 名前や他の XML 要素を入力して、テストを作成します。
    
    たとえば、次の例のような XML の行です。
    
    ```xml
    <munit:test name="test-01-suite1">
      <munit:validation>
        <munit-tools:assert-equals actual='#["that"]' expected='#["this"]' />
      </munit:validation>
    </munit:test>
    ```
    
    他の例については、​[MUnit の例](#examples)​を参照してください。
5. \[Test (テスト)\] パネルからテストを実行します。
    
    案内については、​[MUnit テストを実行する](#run)​を参照してください。

## [](#open-test)MUnit テストを開く

**\[Testing (テスト)\]**​ パネルまたは ​**\[Explorer\]**​ からテストスイート XML を開きます。  
2025 年 2 月のリリース以降、IDE にはテストコンポーネントを含むキャンバスが表示されるか、新しいテストを作成するためのリンクが提供されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Code Builder では、キャンバスから MUnit テストスイートを作成するために MUnit 3.4.0 以降が必要です。</td></tr></tbody></table>

- **\[Testing (テスト)\] パネル**​ - IDE のアクティビティバーから ​**\[Testing (テスト)\]**​ パネルを開きます。
    
    1. MUnit テストスイートが含まれるプロジェクトを開きます。
    2. ![](anypoint-code-builder::icon-munit-testing.png)​ (​**\[Testing (テスト)\]**​) をクリックして、​**\[Testing (テスト)\]**​ パネルを開きます。
    3. スイートまたはテスト名をクリックするか、その上にマウスポインターを置き、​![](anypoint-code-builder::icon-munit-go-to-test-gray.png)​ (​**\[Go to test (テストに移動)\]**​) または強調表示された ​![](anypoint-code-builder::icon-munit-go-to-test.png)​ (​**\[Go to test (テストに移動)\]**​) をクリックし、テストが含まれる XML ファイルを開きます。
        
        テスト名をクリックしても、XML ファイルが開きます。
- **Explorer**​ - ​**\[Explorer\]**​ から、プロジェクトディレクトリで MUnit テストスイートファイルを見つけます。
    
    1. MUnit テストスイートが含まれるプロジェクトを開きます。
    2. アクティビティバーで、​![](anypoint-code-builder::icon-explorer.png)​ (​**\[Explorer\]**​) をクリックします。
    3. `src/main/test/munit`​ に移動します。
    4. テストスイート XML ファイルをクリックして、スイートのテストを表示します。

## [](#run)MUnit テストを実行する

次のいずれかのオプションを使用して MUnit テストを実行します。

- [\[Testing (テスト)\] パネルからテストを実行する](#run-test-panel)
- [キャンバスからテストを実行する](#run-test-canvas)
- [MUnit 設定 XML ファイルからテストを実行する](#run-test-xml)
- [MUnit 起動設定を使用してテストを実行する](#run-launch-config)
- [デバッグモードで MUnit テストを実行する](#run-debug)
- [カバー率を使用して MUnit テストを実行する](#run-coverage)

テストを実行すると、テストビルドが実行され、\[Terminal (ターミナル)\] にテストの進行状況が表示されます。すべてのテストが正常に実行されると、ビルドは成功します。それ以外の場合、ビルドは失敗します。

IDE の ​**\[Testing (テスト)\]**​ パネル、​**\[Terminal (ターミナル)\]**​、​**\[Test Results (テスト結果)\]**​ パネルにテストの結果が表示されます。​**\[Test Results (テスト結果)\]**​ パネルからタイムスタンプのあるログを利用することもできます。結果はいつでもクリアできます。

### [](#run-test-panel)\[Testing (テスト)\] パネルからテストを実行する

**\[Testing (テスト)\]**​ パネルから、すべてのテスト、スイートのすべてのテスト、1 つのテストを実行できます。​**\[Testing (テスト)\]**​ パネルには、プロジェクトのすべての MUnit テストスイートがリストされます。

テストを実行する手順は、次のとおりです。

1. MUnit テストスイートが含まれるプロジェクトを開きます。
    
    テストスイートを確認するには、[MUnit テストを開く](#open-test)を参照してください。
2. アクティビティバーから、​![](anypoint-code-builder::icon-munit-testing.png)​ (​**\[Testing (テスト)\]**​) をクリックして、​**\[Testing (テスト)\]**​ パネルを開きます。
    
    アイコンが表示されていない場合、アクティビティバー内をクリックして ​**\[Testing (テスト)\]**​ を選択し、アイコンを表示します。
3. **\[Testing (テスト)\]**​ パネルから、3 つのレベルのいずれかでテストを実行します。
    
    !["\[Testing (テスト)](anypoint-code-builder::munit-testing-panel.png) パネル"\]
    
    デバッグ機能を使用して/使用しないでテストを実行します。XML にブレークポイントが含まれていて、デバッグすることを選択した場合、ブレークポイントでテストの実行が停止します。デバッグについては、[デバッグモードで MUnit テストを実行する](#run-debug)を参照してください。
    
    <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>すべてのスイート: すべてのスイートのすべてのテストを実行するには、​<strong>[Run Tests (テストを実行)]</strong>​、​<strong>[Debug Tests (テストをデバッグ)]</strong>​、または ​<strong>[Run Tests with Coverage (カバー率を使用してテストを実行)]</strong>​ アイコンをクリックします。 右クリックしメニューから同じオプションを選択できます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>スイート: 1 つのスイートのすべてのテストを実行するには、スイートにマウスポインターを置くか、それをクリックし、​<strong>[Run Test (テストを実行)]</strong>​、​<strong>[Debug Test (テストをデバッグ)]</strong>​、または ​<strong>[Run Tests with Coverage (カバー率を使用してテストを実行)]</strong>​ アイコンをクリックします。 右クリックしメニューから同じオプションを選択できます。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>テスト: 1 つのテストを実行するには、テストスイートのテストにマウスポインターを置くか、それをクリックし、​<strong>[Run Test (テストを実行)]</strong>​、​<strong>[Debug Test (テストをデバッグ)]</strong>​、または ​<strong>[Run Tests with Coverage (カバー率を使用してテストを実行)]</strong>​ アイコンをクリックします。</td></tr></tbody></table>
    
    右クリックしメニューから同じオプションを選択できます。
4. テストを監視して、テスト結果を確認します。
    
    - **\[Testing (テスト)\]**​ パネルと XML:
        
        次の例では、実行中のテストが表示されています。
        
        !["\[Test (テスト)](anypoint-code-builder::munit-xml-test-run-panel-xml.png) パネルと XML の実行中のテスト"\]
        
        テストの実行後、パネルと XML に結果が表示されます。
    - Terminal (ターミナル):
        
        次の例は、実行されて失敗しているテストの進行状況を示しています。
        
        \================================================================================
        === Running suite: myTestSuiteEx3.xml                                         ===
        ================================================================================
        
        
        ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        + Running test: test-03-suite3                                                 +
        ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        
        
        ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        java.lang.AssertionError:  at file: \[myTestSuiteEx3.xml\], line: \[27\]
        Expected: "this" as String {encoding: "UTF-8", mediaType: "application/java; charset=UTF-8", mimeType: "application/java", class: "java.lang.String", contentLength: 4}
             but: "that" as String {encoding: "UTF-8", mediaType: "application/java; charset=UTF-8", mimeType: "application/java", class: "java.lang.String", contentLength: 4} at (root)
                at org.hamcrest.MatcherAssert.assertThat(MatcherAssert.java:20)
        
        ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
        \[INFO\] ===============================================================================
        \[INFO\] MUnit Run Summary - Product: MULE\_EE, Version: 4.6.0
        \[INFO\] ===============================================================================
        \[INFO\]  >> myTestSuiteEx3.xml test result: Tests: 1, Errors: 0, Failures: 1, Skipped: 0
        \[INFO\]   --- test-03-suite3 <<< FAILED
        \[INFO\]
        \[INFO\] ===============================================================================
        \[INFO\]  > Tests:        1
        \[INFO\]  > Errors:       0
        \[INFO\]  > Failures:     1
        \[INFO\]  > Skipped:      0
        \[INFO\] ===============================================================================
        \[INFO\] ------------------------------------------------------------------------
        \[INFO\] BUILD FAILURE
        \[INFO\] ------------------------------------------------------------------------
        \[INFO\] Total time:  03:10 min
        \[INFO\] Finished at: 2024-04-29T08:49:39-07:00
        \[INFO\] ------------------------------------------------------------------------
5. テスト結果で失敗が示されている場合は、​[テストエラーを修正する](#fix-errors)​に移動します。

テスト結果をクリアするには、[テスト結果をクリアする](#clear-results)を参照してください。

### [](#run-test-canvas)キャンバスからテストを実行する

カバー率を使用して/使用しないでテストを実行します。テストスコープを追加して、Mule アプリケーションまたはフロー構造の特定の部分をテストし、実行コンテキストを定義します。

![キャンバスからテストを実行](/mulesoft/current/ja-jp/anypoint-code-builder/_images/munit-run-test-canvas.png)

[MUnit テストおよびテストスイートを作成する](#create-tests)​を参照してください。  
[カバー率を使用して MUnit テストを実行する](#run-coverage)​を参照してください。

### [](#run-test-xml)MUnit 設定 XML ファイルからテストを実行する

デバッグ機能を使用して/使用しないでテストを実行します。XML にブレークポイントが含まれていて、デバッグすることを選択した場合、ブレークポイントでテストの実行が停止します。デバッグについては、[デバッグモードで MUnit テストを実行する](#run-debug)を参照してください。

テストスイート XML からテストを実行する手順は、次のとおりです。

1. **\[Testing (テスト)\]**​ パネルから、プロジェクトのテストスイート XML ファイルを開きます。
    
    **\[Testing (テスト)\]**​ パネルから開く方法に関する指針は、​[MUnit テストを開く](#open-test)​を参照してください。
2. テストスイート XML ファイルの 1 つのテストまたはすべてのテストを実行します。
    
    ![テストスイート XML のテストオプション](/mulesoft/current/ja-jp/anypoint-code-builder/_images/munit-xml-test-options.png)
    
    - テストスイート XML の 1 つのテストを実行する手順は、次のとおりです。
        
        1. テスト (​`munit:test`​) の XML が含まれる行にカーソルを置きます。
            
            たとえば、次の例のような XML の行です。
            
            ```xml
            <munit:test name="test-02-suite1">
              <munit:validation>
                <munit-tools:assert-equals actual='#["that"]' expected='#["this"]' />
              </munit:validation>
            </munit:test>
            ```
        2. 右クリックして、オプションを選択します。
            
            - **Run Test at Cursor (カーソル位置でテストを実行)**
            - **Debug Test at Cursor (カーソル位置でテストをデバッグ)**
            - **Run Test at Cursor with Coverage (カバー率を使用してカーソル位置でテストを実行)**
                
                これらのメニュー項目が表示されていない場合、\*\[Testing (テスト)\]\* パネルで ![](anypoint-code-builder::icon-munit-go-to-test-gray.png) または強調表示された ![](anypoint-code-builder::icon-munit-go-to-test.png) (\*\[Go to test (テストに移動)\]\*) から XML ファイルを開いてください。
    - テストスイート XML のすべてのテストを実行する手順は、次のとおりです。
        
        1. XML ファイルにカーソルを置きます。
        2. 右クリックして、オプションを選択します。
            
            - **Run Tests in Current File (現在のファイルでテストを実行)**
            - **Debug Tests in Current File (現在のファイルでテストをデバッグ)**
            - **Run Tests with Coverage in Current File (現在のファイルでカバー率を使用してテストを実行)**
                
                これらのメニュー項目が表示されていない場合、\*\[Testing (テスト)\]\* パネルで ![](anypoint-code-builder::icon-munit-go-to-test-gray.png) または強調表示された ![](anypoint-code-builder::icon-munit-go-to-test.png) (\*\[Go to test (テストに移動)\]\*) から XML ファイルを開いてください。
3. \[Testing (テスト)\]、\[Terminal (ターミナル)\]、\[Testing Results (テスト結果)\] パネルで実行中のテストの状況を確認します。​[例](#results-example)​を参照してください。

テスト結果をクリアするには、[テスト結果をクリアする](#clear-results)を参照してください。

### [](#run-launch-config)MUnit 起動設定を使用してテストを実行する

\[Run and Debug (実行とデバッグ)\] パネルから MUnit 起動設定を使用して MUnit テストを実行します。

MUnit 起動設定を作成して実行します。

Unresolved include directive in modules/ROOT/pages/int-test-munit.adoc - include::anypoint-code-builder::partial$acb-reusable-steps.adoc\[\]

1. 起動設定を ​`launch.json`​ に追加します。
    
    1. ![](anypoint-code-builder::icon-gear.png)​ (歯車アイコン) をクリックして、​**\[launch.json\]**​ タブを開きます。
        
        デフォルト設定は次のようになります。
        
        ```json
        {
            "version": "0.2.0",
            "configurations": [
              {
                "type": "mule-xml-debugger",
                "request": "launch",
                "name": "Debug Mule Application",
                "mule.project": "${workspaceFolder}",
                "mule.runtime.args": "${config:mule.runtime.defaultArguments}"
              }
            ]
          }
        ```
    2. `launch.json`​ ファイルで、配列の最初のオブジェクトの後にカンマを追加し、Ctrl+Space を押してオートコンプリートメニューを開き、​**\[MUnit Debug Launch (MUnit デバッグ起動)\]**​ を選択して MUnit 起動設定を追加します。例:
        
        ![オートコンプリートメニューからの MUnit の起動設定の追加](/mulesoft/current/ja-jp/anypoint-code-builder/_images/munit-launch-config-autocomplete.png)
        
        この操作により、​`[Munit Debug Tests (Munit テストデバッグ)]`​ という名前の新しい JSON オブジェクトがファイルに追加されます。例:
        
        ```JSON
        {
            "version": "0.2.0",
            "configurations": [
              {
                "type": "mule-xml-debugger", (1)
                "request": "launch",
                "name": "Debug Mule Application",
                "mule.project": "${workspaceFolder}",
                "mule.runtime.args": "${config:mule.runtime.defaultArguments}"
              },
              {
                "type": "munit-xml-debugger", (2)
                "request": "launch",
                "name": "Munit Run Tests",
                "mule.project": "${workspaceFolder}",
                "munit.runtime.args": "${config:munit.runtime.defaultArguments}",
                "munit.runtime.debugger.version": "${config:munit.runtime.debugger.version}",
                "munit.debug": "false"
              }
            ]
          }
        ```
        
        <table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><code>[Debug Mule Application (Mule アプリケーションをデバッグ)]</code>​ という名前の標準デバッガーのランチャー。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><code>[Munit Run Tests (Munit テスト実行)]</code>​ という名前の MUnit デバッガーのランチャー。</td></tr></tbody></table>
2. 設定を ​`launch.json`​ に保存します。
3. **\[MUnit Debug Tests (Munit テストデバッグ)\]**​ 起動設定から MUnit テストを実行します。
    
    1. \[Run and Debug (実行とデバッグ)\] パネルの起動メニューから ​**\[MUnit Debug Tests (Munit テストデバッグ)\]**​ を選択します。例:
        
        !["起動メニューからの <strong>\[MUnit Debug Tests (Munit テストデバッグ)](/mulesoft/current/ja-jp/anypoint-code-builder/_images/munit-launch-config-munit.png) の選択"\]
    2. **\[Run an Debug\]**​ パネルの ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-start-debug.png)​ (\[launch (起動)\]) をクリックして、​**\[MUnit Debug Tests (Munit テストデバッグ)\]**​ を実行します。
4. MUnit テストが実行されていることを確認します。​[例](#results-example)​を参照してください。

## [](#run-debug)デバッグモードで MUnit テストを実行する

テストまたは Mule アプリケーションの XML にブレークポイントを追加したら、デバッグモードでテストを実行します。Mule がブレークポイントに達したら、\[Run and Debug (実行とデバッグ)\] パネルで変数を確認できます。

1. MUnit テストスイートが含まれるプロジェクトを開きます。
2. Mule アプリケーションまたはテストスイートの XML にブレークポイントを追加します。
    
    ブレークポイントと Mule イベントに関する指針は、[Mule アプリケーションのデバッグ](https://docs.mulesoft.com/jp/anypoint-code-builder/int-debug-mule-apps)を参照してください。
3. デバッグコマンドで次のいずれかのオプションを使用してテストを実行します。
    
    - **\[Testing (テスト)\]**​ パネルから、任意のレベル (すべてのテスト、スイートのすべてのテスト、1 つのテスト) で ​![](anypoint-code-builder::icon-munit-run-debug.png)​ (​**\[Debug test (テストをデバッグ)\]**​) をクリックします。
        
        詳細は、​[\[Testing (テスト)\] パネルからテストを実行する](#run-test-panel)​を参照してください。
    - スイート XML から、右クリックメニューを使用してテストを実行します。
        
        詳細は、​[MUnit 設定 XML ファイルからテストを実行する](#run-test-xml)​を参照してください。
    - \[Run and Debug (実行とデバッグ)\] パネルの起動設定から、テストを実行します。
        
        案内については、​[MUnit 起動設定を使用してテストを実行する](#run-launch-config)​を参照してください。
4. ビルドプロセスがブレークポイントに達したら、アクティビティバーから ​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-run-debug.png)​ (​**\[Run and Debug (実行とデバッグ)\]**​) をクリックして変数 (Mule イベント変数やテストパラメーターを含む) を確認します。例:
    
    ![ブレークポイントでテストをデバッグした後の変数](anypoint-code-builder::munit-debug-test-mule-event.png)
5. データを調べて、問題に対処します。

デフォルトでは、タイムアウト期間を過ぎると実行中のテストは失敗します。デバッグセッションがテストのブレークポイントに達したら、テストとビルドはタイムアウトで失敗します。​[「タイムアウト属性のテスト」](https://docs.mulesoft.com/munit/latest/munit-test-concept#test-timeout-attribute)​を参照してください。

## [](#run-coverage)カバー率を使用して MUnit テストを実行する

カバー率を使用してテストを実行し、一連の MUnit テストによって Mule アプリケーションがどの程度実行されるかを測定します。

1. MUnit テストスイートが含まれるプロジェクトを開きます。
2. カバー率で次のいずれかのオプションを使用してテストを実行します。
    
    - キャンバスから、​**\[Run Test (テストを実行)\]**​ および ​**\[Run Test with Coverage (カバー率を使用してテストを実行)\]**​ をクリックします。
        
        **\[Testing (テスト)\]**​ パネルにテストカバー率の結果が表示されます。 詳細は、​[キャンバスからテストを実行する](#run-test-canvas)​を参照してください。
    - **\[Testing (テスト)\]**​ パネルから、任意のレベル (すべてのテスト、スイートのすべてのテスト、1 つのテスト) で ​**\[Run Test with Coverage (カバー率を使用してテストを実行)\]**​ をクリックします。
        
        詳細は、​[\[Testing (テスト)\] パネルからテストを実行する](#run-test-panel)​を参照してください。
    - スイート XML から、右クリックしてテストを実行するオプションを選択します。
        
        詳細は、​[MUnit 設定 XML ファイルからテストを実行する](#run-test-xml)​を参照してください。
3. テストスイートの実行後、次のいずれかのオプションを使用してカバー率の結果を表示します。
    
    - アクティビティバーで、​![](anypoint-code-builder::icon-munit-testing.png)​ (​**\[Testing (テスト)\]**​) をクリックして、​**\[Testing (テスト)\]**​ パネルを開きます。​**\[Test Coverage (テストカバー率)\]**​ パネルには、ディレクトリとファイルのカバー率が表示されます。
        
        ![カバー率を使用してテストを実行した後のテストカバー率パーセント](anypoint-code-builder::munit-test-coverage-panel.png)
    - アクティビティバーで、​![](anypoint-code-builder::icon-explorer.png)​ (​**\[Explorer\]**​) をクリックします。IDE にディレクトリとファイルのカバー率が表示されます。

数値とグラフィックのパーセントは両方とも、MUnit テストによって実行されたイベントプロセッサーのパーセントを示します。

## [](#fix-errors)テストエラーを修正する

[テストを実行](#run)​したら、エラーを修正します。

1. **\[Testing (テスト)\]**​ パネルから、失敗したテストの名前をクリックして、XML のテストエラーを確認します。
    
    XML の例のエラーでは、​`java.lang.AssertionError`​ というエラーが識別されます。
    
    - 想定される結果 (赤で強調表示):
        
        "yes" as String {encoding: "UTF-8", mediaType: "application/java;
                         charset=UTF-8", mimeType: "application/java",
                        class: "java.lang.String", contentLength: 3}
    - 実際の結果 (緑で強調表示):
        
        "no" as String {encoding: "UTF-8", mediaType: "application/java;
                        charset=UTF-8", mimeType: "application/java",
                        class: "java.lang.String", contentLength: 2} at (root)
        
        **\[Test Results (テスト結果)\]**​ パネルでテストログの失敗したテストをクリックしてテストを確認することもできます。例:
        
        !["\[Test Results (テスト結果)](anypoint-code-builder::munit-test-results-panel-failed.png) パネルのエラー"\]
2. エラーを修正します。
    
    1. エラーを確認したら、​**\[x\]**​ アイコンをクリックして、XML のエラーメッセージを閉じます。例:
        
        ![XML のテストエラーメッセージを閉じる](anypoint-code-builder::munit-test-error-xml-close.png)
    2. 想定される出力が生成されるように XML を編集します。
        
        たとえば、この例の失敗したテストケースでは、​`"no"`​ ではなく ​`"yes"`​ が返される必要があります。
3. エラーを修正したら、テストを再実行して、修正が機能していることを確認します。
    
    - XML からテストを再実行するには、テストの ​![](anypoint-code-builder::icon-munit-failed-test.png)​ (​**\[Test failure (失敗をテスト)\]**​) をクリックします。
    - **\[Testing (テスト)\]**​ パネルからテストを再実行するには、​![](anypoint-code-builder::icon-munit-run-test.png)​ (​**\[Run test (テストを実行)\]**​) をクリックします。
    - \[Testing Results (テスト結果)\] パネルからテストを再実行するには、パネルを開き、テストログの失敗したテストの名前をクリックし、テストログから ​![](anypoint-code-builder::icon-munit-run-test.png)​ (​**\[Run test (テストを実行)\]**​) をクリックします。

MUnit XML 設定に関する指針は、​[MUnit Test Structure Fundamentals](https://docs.mulesoft.com/munit/latest/munit-test-concept) and [MUnit Event Processors](https://docs.mulesoft.com/munit/latest/event-processors)​を参照してください。

テスト結果をクリアするには、[テスト結果をクリアする](#clear-results)を参照してください。

## [](#import-test)MUnit テストが含まれるプロジェクトをインポートする

Anypoint Studio および Anypoint Code Builder で作成された、インテグレーションまたは実装の Mule プロジェクトには、MUnit テストを含めることができます。

- プロジェクトを Anypoint Code Builder にインポートして開くには、[IDE へのプロジェクトのインポート](https://docs.mulesoft.com/jp/anypoint-code-builder/int-import-mule-project)を参照してください。
- Anypoint Code Builder にインポートする前に Anypoint Studio からプロジェクトをエクスポートするには、​[「Studio からのプロジェクトのエクスポート」](https://docs.mulesoft.com/studio/import-export-packages#export-project-studio)​のいずれかの手順を使用します。
- Anypoint Exchange の MUnit テストが含まれるサンプルまたはテンプレートをインポートするインテグレーションを開始するには、​[「インテグレーションプロジェクトを作成する」](https://docs.mulesoft.com/jp/anypoint-code-builder/int-create-integrations#create-integration-project)​を参照してください。
    
    インテグレーションプロジェクトを作成する場合、空のプロジェクトから始める代わりに ​**\[Template or Example Project (テンプレートまたはサンプルプロジェクト)\]**​ をクリックします。これにより、テストが含まれるアセットをプロジェクトにインポートできます。

## [](#clear-results)テスト結果をクリアする

テストが完了したら、​**\[Testing (テスト)\]**​ パネルからテスト結果をクリアできます。また、不要な場合はログをクリアすることもできます。

- **\[Testing (テスト)\]**​ パネルから、​**\[Views and More Actions (…​) (表示およびその他のアクション (…​))\]**​ をクリックして、​**\[Clear All Results (すべての結果をクリア)\]**​ を選択します。
- **\[Test Results (テスト結果)\]**​ パネルから、​![](/mulesoft/current/ja-jp/anypoint-code-builder/_images/icon-munit-clear-test-results.png)​ (​**\[Clear All Results (すべての結果をクリア)\]**​) をクリックします。例:
    
    !["\[Test Results (テスト結果)](/mulesoft/current/ja-jp/anypoint-code-builder/_images/munit-clear-testing-results-log.png) パネルからのテスト結果のクリア"\]

## [](#targeting-specific-processors-and-attributes-in-your-test)テストで特定のプロセッサーと属性を対象にする

Mule フローの個々のコンポーネントに焦点を当てるには、次のプロセッサーを MUnit テストに追加します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">プロセッサー</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Mock-when</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">フロー内にイベントプロセッサーのモックを作成し、イベントプロセッサーを実行せずにその動作をシミュレーションします。</p></td>
</tr>
</tbody>
<tfoot>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">​<code>Spy</code>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">フロー内の特定のイベントプロセッサーの動作を変更せずに、その実行前と実行後に何が起こるかを観察します。</p></td>
</tr>
</tfoot>
</table>

### [](#setting-up-processors)プロセッサーをセットアップする

1. テストスイートで、​**\[+\]**​ をクリックします。
2. フローを観察するように設計されたプロセッサーを検索します (​[テストで特定のプロセッサーと属性を対象にする](#targeting-specific-processors-and-attributes-in-your-test)​を参照)。
3. **\[+\]**​ アイコンをクリックして、観察するプロセッサーの種別を選択します。 ![プロセッサーを追加するためのコンポーネントウィンドウ](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-munit-processor.png)
4. 観察するプロセッサーのコンポーネントと属性を選択します。 ![プロセッサーウィンドウで強調表示されているコンポーネントと属性](/mulesoft/current/ja-jp/anypoint-code-builder/_images/acb-munit-select-component-attribute.png)
5. **\[Add (追加)\]**​ をクリックして、プロセッサーをテストスイートに追加します。
    
    プロセッサーは XML エディターとキャンバスに表示されます。

プロセッサーとその属性を選択するときは、次の点を考慮してください。

- 1 つのプロセッサーの設定は、フロー内の同じ種別のすべてのプロセッサーに適用されます。
- 同じ種別のすべてのプロセッサーの属性がリストされます。

## [](#examples)MUnit の例

MUnit ドキュメントには、いくつかの例が記載されています。[MUnit Cookbook](https://docs.mulesoft.com/munit/latest/munit-cookbook)を参照してください。

次の MUnit テストの例では、​`payload`​ が文字列 ​`"Example"`​ であるかどうかを検証します。

```xml
<munit:test name="my-test" doc:id="e536ea1f" description="Test Example">
  <munit:execution >
  	<flow-ref doc:name="Reference to Main Flow" doc:id="058d41ef" name="mainFlow"/>
  </munit:execution>
  <munit:validation >
  	<munit-tools:assert-equals actual="#[payload]" expected="Example"
                               message="The payload is expected to be 'Example'."/>
  </munit:validation>
</munit:test>
```

`munit:execution`​、​`munit:validation`​、および他の MUnit テスト要素については、​[MUnit Test Structure Fundamentals](https://docs.mulesoft.com/munit/latest/munit-test-concept) and [MUnit Event Processors](https://docs.mulesoft.com/munit/latest/event-processors)​を参照してください。