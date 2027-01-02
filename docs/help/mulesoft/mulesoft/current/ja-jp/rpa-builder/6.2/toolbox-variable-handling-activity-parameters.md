---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ade53aeca0ad62311abd6060808833fc6e70431f94723756b1cec0b008539c7a
title: Activity Parameters
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-variable-handling-activity-parameters.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-variable-handling-activity-parameters
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c2a707bf4fd01a20cc81bcbf0935ae10b5e6efa4f406f33bcc253629a46e29b5
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Activity Parameters

_Activity Parameters_​ アクションステップを使用すると、ワークフローだけでなくビジネスプロセスとゲートウェイのアクティビティでも使用できる変数をマップできます。これにより、異なる要素間でアクティビティパラメーターをエクスチェンジできます。たとえば、BPMN ゲートウェイではアクティビティパラメーターを使用して、次に実行する必要があるアクティビティを決定します。

![Activity Parameters アクションステップ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/toolbox-activity-parameters.png)

プロセスには 1 つの ​_Activity Parameters_​ アクションステップのみが存在できます。このアクションステップは新しいワークフローの作成時に ​_\[Workflow Initialization (ワークフローの初期化)\]_​ セクションに自動的に配置されます。

Activity Parameters は、名前、説明、型、値で構成されます。アクティビティパラメーター名には、次の要件があります。

- 名前が文字、数字、およびアンダースコアの組み合わせで構成される。
- 名前に特殊文字やスペースが含まれない。
- 名前の頭文字が小文字である。
- 名前が一意である。
    
    同じ名前を異なる変数で複数回使用することはできません。

定義済みの値は、RPA Builder でローカル実行中にのみ使用されるテスト値です。変数は、アップロードされると RPA Manager に自動的に登録されます。RPA Manager では、ワークフローが実行されているステーションに応じて、変数の値を変更し、さまざまな方法で変数を定義できます。詳細は、​[「変数の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.2/advanced-concepts-using-variables)​を参照してください。

テスト値は、ビジネスプロセスの過程で新しい値が割り当てられる可能性があるため、変更されることがあります。ビジネスプロセスが再度開始された場合、値はその初期状態にリセットされます。

## [](#defining-activity-parameters)アクティビティパラメーターの定義

アクティビティパラメーターを定義する手順は、次のとおりです。

1. BPMN エディターで、​**\[Business Process Initialization (ビジネスプロセス初期化)\]**​ (​![「Business Process Initialization (ビジネスプロセス初期化)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/business-process-initialization-icon.png)​) ボタンをクリックします。
2. **\[Activity Parameters (アクティビティパラメーター)\]**​ をクリックします。
    
    ![「Activity Parameters (アクティビティパラメーター)」 設定ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/toolbox-activity-parameters-config.png)
3. \[Business Process Initialization (ビジネスプロセス初期化)\] ウィンドウで、(​![「Add (追加)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/add-icon.png)​ ​**「Add New Parameter …​ (新規パラメーターを追加…​)」**​) をクリックします。
    
    ![「Business Process Initialization (ビジネスプロセス初期化)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/business-process-initialization-window.png)
4. リストから追加するアクティビティパラメーターを選択します。
    
    ![追加可能なアクティビティパラメーターのリスト](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/add-new-parameters.png)
    
    次のデータ型を使用できます。
    
    - テキスト (​**alphanumeric (英数字)**​)
        
        テキスト (英数字) 変数の値には、4000 文字の制限があります。
    - 整数 (​**integer (整数)**​)
    - 浮動小数点値 (​**floating-point (浮動小数点)**​)
    - ブール値 (​**boolean (ブール)**​)
    - リスト (​**array (配列)**​)
    - ログインデータ (​**user account (ユーザーアカウント)**​)
    - 画面座標 (​**coordinates (座標)**​)
    - ブラウザーセッション ID (​**Web Session id (Web セッション ID)**​)
    - AWS ログインデータ (​**AWS Credentials (AWS ログイン情報)**​)
    - OAuth ログイン情報 (​**OAuth Credentials (OAuth ログイン情報)**​)
5. アクティビティパラメーターの ​**\[Name (名前)\]**​、​**\[Description (説明)\]**​、​**\[Variable Value (変数値)\]**​ を定義します。
6. 追加するすべてのアクティビティパラメーターでこのプロセスを繰り返します。
7. **\[OK\]**​ をクリックします。

## [](#アクティビティパラメーターの削除)アクティビティパラメーターの削除

アクティビティパラメーターを削除するには、削除するアクティビティパラメーターの横にある ​**\[Delete (削除)\]**​ (​![「Delete (削除)」 アイコン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/delete-icon.png)​) ボタンをクリックします。

![「Business Process Initialization (ビジネスプロセス初期化)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/business-process-initialization-window.png)

アクティビティパラメーターは、ワークフローで使用されていない場合のみ削除できます。アクティビティパラメーターが 1 つ以上のワークフローにすでに接続されている場合、パラメーターがまだ使用されていることを示すポップアップメッセージが表示されます。

![パラメーターがまだ使用されているためにパラメーターを削除できないことを示している警告メッセージ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/delete-activity-parameter-warning.png)

アクティビティパラメーターが使用されているすべてのワークフローが表示されます。アクティビティパラメーターを削除するには、すべてのワークフローで接続を削除する必要があります。

## [](#アクティビティパラメーターの名前の変更)アクティビティパラメーターの名前の変更

アクティビティパラメーター名は作成後に変更できません。​**\[OK\]**​ をクリックしてウィザードを閉じると、​**\[Name (名前)\]**​ 項目はグレー表示のままになり、名前を変更できなくなります。​_\[Description (説明)\]_​ 項目と ​_\[Value (値)\]_​ 項目はいつでも編集できます。

その後名前を変更する場合は、アクティビティパラメーターを削除して、新しい名前で再度作成することができます。これは、アクティビティパラメーターがすでにプロセスで使用されていない場合のみ適用されます。

## [](#ワークフローへのアクティビティパラメーターの接続)ワークフローへのアクティビティパラメーターの接続

ワークフローにアクティビティパラメーターを接続する手順は、次のとおりです。

1. アクティビティパラメーターを接続するアクションステップの横にある ​**\[Edit Variable Mappings (変数のマッピングを編集)\]**​ (​![「Edit Variable Mappings (変数のマッピングを編集)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/pin-icon.png)​) ボタンをクリックします。
    
    ![「Activity Workflow (アクティビティワークフロー)」 ウィンドウ](rpa-home::activity-workflow-ocr.png)
2. 接続するアクティビティパラメーターを選択します。
    
    ![アクティビティパラメーターが表示されている 「Edit Variable Mappings (変数のマッピングを編集)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/connect-activity-parameters.png)

ウィザードにはすべてのアクティビティパラメーターがリストされます。それらを、使用可能なパラメーター種別をサポートするワークフローに接続できます。

## [](#ゲートウェイへのアクティビティパラメーターの接続)ゲートウェイへのアクティビティパラメーターの接続

ゲートウェイにアクティビティパラメーターを接続する手順は、次のとおりです。

1. BPMN エディターで、モデル内の任意の ​**\[Gateway (ゲートウェイ)\]**​ 要素をクリックします。
2. 開いたメニューで、​**\[Set Condition Expression (条件式を設定)\]**​ (​![「Set Condition Expression (条件式を設定)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/cogs-icon.png)​) ボタンをクリックします。
    
    ![「Gateway(ゲートウェイ)」 設定が表示されている BPMN エディター](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/set-expression-condition.png)
3. 開いたウィザードで、​**\[Build Expression (式をビルド)\]**​ をクリックします。
    
    ![「Set Condition Expression for Gateway (ゲートウェイの条件式を設定)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/set-expression-condition-for-gateway.png)
4. **\[Add Expression (式を追加)\]**​ をクリックし、使用可能なアクティビティパラメーターを使用して式をビルドします。

## [](#プロパティ)プロパティ

- **Misc (その他)**
    
    - **\[Write Variables to Log File / Run Protocol (ログファイル/実行プロトコルへの変数の書き込み)\]**
        
        このオプションが有効になっている場合、変数名とその値がログファイルと実行プロトコルに書き込まれます。

セキュリティ上の理由により、パスワードはユーザーアカウントデータに表示されません。 変数またはその値に機密データが含まれる場合は、単にこのオプションを無効のままにします。

## [](#インバウンド変数)インバウンド変数

_Activity Parameters_​ アクションステップには、インバウンド変数はありません。

## [](#アウトバウンド変数)アウトバウンド変数

_Activity Parameters_​ アクションステップには、アウトバウンド変数はありません。

## [](#ウィザード)ウィザード

![「Activity Parameters Wizard (アクティビティパラメーターウィザード)」](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/activity-parameters-wizard.png)

_\[Available Parameters (使用可能なパラメーター)\]_​ 列から目的のパラメーターをクリックして選択します。矢印を使用してパラメーターを ​_\[Used in this Workflow (このワークフローで使用)\]_​ 列にドラッグすると、パラメーターはワークフローに追加されます。

**\[Write Variables to Log File /Run Protocol (ログファイル/実行プロトコルへの変数の書き込み)\]**​ オプションについての詳細は、​[プロパティ](#プロパティ)​を参照してください。

## [](#ワークフローをインポートするときの不整合の処理)ワークフローをインポートするときの不整合の処理

アクティビティパラメーターを含むワークフローを、たとえば、アクティビティライブラリから既存のプロジェクトにインポートすると、不整合が発生することがあります。

たとえば、次のような場合があります。

- ワークフローで参照されているアクティビティパラメーターがプロジェクトに存在しない
- インポートしたアクティビティパラメーターの名前が、プロジェクトにすでに存在するアクティビティパラメーターと同じであるがそのデータ型が異なる

このような場合、RPA Builder ではダイアログを表示してこれらの不整合を通知します。

![「Inconsistent Activity Parameters (整合性のないアクティビティパラメーター)」 ダイアログ](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/inconsistent-activity-parameters.png)

ダイアログでは影響のあるすべてのアクティビティパラメーターが表示され、適切なアクションが提案されます (​_\[Suggested Auto-Correction (提案される自動修正)\]_​)。欠落したアクティビティパラメーターは追加され、名前が同じでデータ型が異なるアクティビティパラメーターは削除されます。

提案を受け入れるには、​_\[Proceed (続行)\]_​ をクリックすることができます。インポートしたワークフローのすべてのアクティビティパラメーターを削除するには、​_\[Remove Parameters from Workflow (ワークフローからパラメーターを削除)\]_​ をクリックします。​_\[Cancel (キャンセル)\]_​ をクリックすると、ワークフローのインポートがキャンセルされます。

## [](#関連情報)関連情報

- [変数の使用](https://docs.mulesoft.com/jp/rpa-builder/6.2/advanced-concepts-using-variables)
- [アクティビティライブラリの使用](https://docs.mulesoft.com/jp/rpa-builder/6.2/activity-library)
- RPA Manager ドキュメント内の​[アクティビティパラメーターを初期化するためのグローバル変数](https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-deployment-variable)
- RPA Manager ドキュメント内の​[アクティビティパラメーターを初期化するためのログイン情報](https://docs.mulesoft.com/jp/rpa-manager/processautomation-prepare-deployment-credential)