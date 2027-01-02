---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4ef70f1a9c878c5550badce52e256a6169153d69cb92a472da2bff74c8e7a2f7
title: ステップ 4.自動化の BPMN ダイアグラムの設計
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-tutorial-design.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-design
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d5fcd5d70ba772cd7b2eaade69725caff22552efc0db341db4e2246f2f269f23
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ステップ 4.自動化の BPMN ダイアグラムの設計

新しい自動化プロジェクトを作成したら、自動化するプロセスの BPMN ダイアグラムの設計を開始できます。ダイアグラムは手動で作成することも、RPA Recorder を使用して作成することもできます。RPA Recorder では、アクションが記録され、ダイアグラムの対応する各ステップが作成されて、マウスとキーボードの操作に基づいてアクションステップが生成されます。

## [](#ステップ-4-1-編集用にプロジェクトを開いて-rpa-recorder-を起動する)ステップ 4.1: 編集用にプロジェクトを開いて RPA Recorder を起動する

次の手順に従い、RPA Recorder を使用してプロセスの BPMN ダイアグラムを編集します。

1. RPA Manager のナビゲーションパネルで ​**My RPA**​ モジュールをクリックします。
2. **\[私のバックログ\]**​ をクリックします。
3. プロセスリストで​**「MuleSoft newsletter sign-up (MuleSoft ニュースレター登録)」**​プロジェクトを検索し、​**\[プロセスを開く\]**​ (​![「プロセスを開く」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/open-process.png)​) ボタンをクリックします。
4. **\[自動化\]**​ パネルで、​**\[BPMN を記録\]**​ (​![「プロセスを記録」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/record-process.png)​) ボタンをクリックします。
    
    ![「自動化」 パネル内の 「BPMN を記録」 ボタン](/mulesoft/current/ja-jp/rpa-home/_images/automation-panel-recording.png)
    
    権限を要求するポップアップウィンドウが表示された場合は、チェックボックスをオンにして RPA Manager に RPA Recorder を開くことを許可して ​**\[開く\]**​ をクリックします。
5. RPA Manager ユーザーアカウントのパスワードを入力して ​**\[ログイン\]**​ をクリックします。

## [](#ステップ-4-2-rpa-recorder-でアクティビティステップを記録する)ステップ 4.2: RPA Recorder でアクティビティステップを記録する

RPA Recorder にログインしたら、アクティビティのレコーディングプロセスを開始できます。このプロセスでは、RPA Recorder でのアクティビティステップの追加と、コンピューターでの、記録して BPMN ダイアグラムに含める実際のアクションの実行を交互に繰り返します。この手順は、最後のアクションを実行してレコーディングを完了するまで続けます。

### [](#プロセスのレコーディングを開始する前に)プロセスのレコーディングを開始する前に

チュートリアル中の問題を防ぐため、レコーディング手順を開始する前に以下の操作を行ってください。

1. [https://blogs.mulesoft.com/signup-for-our-newsletter/](https://blogs.mulesoft.com/signup-for-our-newsletter/) に移動します。
2. Cookie 同意のポップアップが表示されたら、クッキーを受け入れます。

この操作を行うことで、次の自動化チュートリアルの手順中にポップアップが表示されるのを防ぎ、プロセスを正常に完了できるようになります。

### [](#レコーディングを開始する)レコーディングを開始する

RPA Recorder を使用してアクションを記録するには、BPMN ダイアグラムを作成して次の手順を実行します。

1. RPA Recorder で、​**\[Start Recording (記録を開始)\]**​ (​![「start recording (記録を開始)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/start-recording.png)​) ボタンをクリックして最初のアクティビティステップを追加します。
    
    1. **\[activity name (アクティビティ名)\]**​ 項目で​`「Open newsletter sign-up page」`​ (ニュースレター登録ページを開く) と記述します。
    2. ドロップダウンメニューで、​**\[Web task (Web タスク)\]**​ を選択します。
    3. **\[Add (追加)\]**​ をクリックします。
    4. ブラウザーセッションが開いたら、​`https://blogs.mulesoft.com/signup-for-our-newsletter/`​ に移動します。
2. 「RPA Recorder」 パネルで、​**\[Add activity (アクティビティを追加)\]**​ (​![「add activity (アクティビティを追加)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/add-activity.png)​) ボタンをクリックして新しいアクティビティステップを追加します。
    
    ![RPA Recorder のレコーダーパネル](/mulesoft/current/ja-jp/rpa-home/_images/rpa-recorder-panel.png)
    
    1. アクティビティ名項目で​`「Sign-up for newsletter」`​ (ニュースレターの登録) と記述します。
    2. ドロップダウンメニューで、​**\[Web task (Web タスク)\]**​ を選択します。
    3. **\[Continue with already existing web session (既存の Web セッションで続行)\]**​ チェックボックスをオンにします。
        
        このオプションにより、​`generatedWebSession1`​ アクションパラメーターが作成され、以降の Web タスクで同じ Web セッションを引き続き使用できるようになります。このパラメーターは、RPA Builder でのビルドフェーズ中に新しいアクションステップを作成するときに参照することもできます。
    4. **\[Add (追加)\]**​ をクリックします。
    5. 登録ページで、任意のメールアドレスを入力し、​**\[Sign up (サインアップ)\]**​ をクリックします。
3. 「RPA Recorder」 パネルで、​**\[Stop recording (記録を停止)\]**​ (​![「stop recording (記録を停止)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/stop-recording.png)​) ボタンをクリックします。
4. RPA Recorder で次のように BPMN ダイアグラムが生成されるのを確認します。
    
    ![2 つのステップ (ニュースレターページを開く、登録する) が含まれる BPMN ダイアグラム](/mulesoft/current/ja-jp/rpa-home/_images/newsletter-bpmn-diagram.png)

記録プロセスが完了したら、新規作成した BPMN ダイアグラムを RPA Manager にアップロードして現在の自動化プロジェクトのモデルを更新します。

## [](#ステップ-4-3-rpa-manager-に-bpmn-ダイアグラムをアップロードする)ステップ 4.3: RPA Manager に BPMN ダイアグラムをアップロードする

次の手順に従い、RPA Recorder を使用して作成した BPMN ダイアグラムを RPA Manager にアップロードします。

1. **RPA Recorder**​ で、​**\[Edit, Merge and Upload Recordings (記録を編集、マージ、アップロード)\]**​ (​![「edit](/mulesoft/current/ja-jp/rpa-home/_images/edit.png)​) ボタンをクリックします。
2. **\[Automation (自動化)\]**​ パネルで、​**\[Save (保存)\]**​ (​![「Save (保存)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/save.png)​) ボタンをクリックします。
3. **\[Process name (プロセス名)\]**​ 項目で「​`MuleSoft Newsletter (MuleSoft ニュースレター)`​」と記述し、​**\[Save (保存)\]**​ をクリックします。
4. **\[Upload to server (サーバーにアップロード)\]**​ (​![「upload to server (サーバーにアップロード)」 アイコン](/mulesoft/current/ja-jp/rpa-home/_images/upload-to-server.png)​) ボタンをクリックします。
5. アップロードが正常に完了した後に確認ウィンドウが表示されるため、​**\[OK\]**​ をクリックします。
    
    ![BPMN アップロード確認メッセージ](/mulesoft/current/ja-jp/rpa-home/_images/bpmn-upload-successful.png)
6. **\[RPA Recording Editor (RPA レコーディングエディター)\]**​ ウィンドウを閉じます。
7. **\[RPA Recorder\]**​ ウィンドウを閉じます。
8. RPA Manager に戻り、ブラウザーページを更新します。
9. **\[パブリッシュ\]**​ をクリックします。
    
    ![「パブリッシュ」 ボタン](/mulesoft/current/ja-jp/rpa-home/_images/publish-button.png)
10. 確認チェックボックスをクリックし、​**\[ビルドにリリース\]**​ をクリックします。

## [](#次のステップ)次のステップ

これで、自動化プロジェクトの BPMN ダイアグラムを作成してパブリッシュできたので、次はビルドフェーズに進み、ダイアグラムを編集して各アクションステップで実行するアクションを指定しましょう。

[「ステップ 5: BPMN ダイアグラムからの自動化のビルド」](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-build)​に進む

## [](#関連情報)関連情報

- [RPA Recorder のインストールおよび起動](https://docs.mulesoft.com/rpa-recorder/latest/getting-started)
- [Process Recording Editor](https://docs.mulesoft.com/rpa-recorder/latest/process-rec-editor)
- [プロセスモデルの設計](https://docs.mulesoft.com/jp/rpa-manager/processautomation-develop)