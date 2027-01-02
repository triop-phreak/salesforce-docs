---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a4d282a945154c99fa83c58d05b1b9391fcdd78431a2053447f4eee4f46be27d
title: ステップ 3.自動化プロジェクトの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-tutorial-create.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-create
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e11c1e32d7e6120f344dd775e2484cad2d8a4582ba54243106bfdea3b0613a0d
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ステップ 3.自動化プロジェクトの作成

自動化のプロセスを評価して承認したら、承認済みのプロセス提案から自動化プロジェクトを作成してカテゴリを割り当てます。組織に存在するカテゴリを使用することも、新規作成することもできます。

## [](#ステップ-3-1-カテゴリを作成する)ステップ 3.1: カテゴリを作成する

カテゴリを作成するには、次の手順を実行します。

1. RPA Manager のナビゲーションパネルで ​**Process Automation**​ モジュールをクリックします。
2. **\[プロセス管理\]**​ ビューを開きます。
3. **\[Create (作成)\]**​ をクリックします。
4. **\[Name (名前)\]**​ 項目で​`「Web Automations」`​ (Web 自動化) と記述します。
5. **\[OK\]**​ をクリックします。

## [](#ステップ-3-2-自動化プロジェクトを作成する)ステップ 3.2: 自動化プロジェクトを作成する

カテゴリを作成したら、次の手順を実行して自動化プロジェクトを作成します。

1. ナビゲーションパネルで ​**My RPA**​ モジュールをクリックします。
2. **\[私のバックログ\]**​ を開きます。
3. プロセスリストで​**「MuleSoft newsletter sign-up (MuleSoft ニュースレター登録)」**​プロジェクトを検索し、​**\[自動化を開始\]**​ (​![承認アイコン](/mulesoft/current/ja-jp/rpa-home/_images/start-automation-icon.png)​) ボタンをクリックします。
4. プロジェクトに必要な情報を指定します。
    
    - **\[Process name (プロセス名)\]**​ で​`「MuleSoft newsletter sign-up (MuleSoft ニュースレター登録)」`​と記述します。
    - **\[User (ユーザー)\]**​ で、​**\[設計\]**​、​**\[ビルド\]**​、​**\[テスト\]**​、​**\[本番\]**​ を選択し、ユーザーがこの自動化プロジェクトのすべてのフェーズへのアクセス権を持っていることを確認します。
    - **\[Category (カテゴリ)\]**​ で、前のステップで作成した ​**\[Web Automations (Web 自動化)\]**​ カテゴリを選択します。
    - **\[Use Process Board (プロセスボードを使用)\]**​ を選択解除します。
5. **\[Save (保存)\]**​ をクリックします。

## [](#次のステップ)次のステップ

これで自動化プロジェクトが作成できたので、次は設計フェーズに進み、プロセスの BPMN ダイアグラムを作成しましょう。

[「ステップ 4: 自動化の BPMN ダイアグラムの設計」](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-design)​に進む

## [](#関連情報)関連情報

- [承認済みプロセスの自動化の開始](https://docs.mulesoft.com/jp/rpa-manager/myrpa-start)