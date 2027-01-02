---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2059aa91feb639ce56c0f33c6b467d6827a0fcc2c505b6a08363152ae136ce17
title: Zuora AQuA Connector の Studio 設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-aqua-connector/latest/zuora-aqua-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/zuora-aqua-connector/latest/zuora-aqua-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c726a25a6364d483bb2d6275572aba13846eed58a6d9e132ba8f0cb175fbafd3
description: MuleSoft Documentation Site
products:
  - Zuora AQuA Connector
release: "1.0"
latest: true
---
# Zuora AQuA Connector の Studio 設定

Anypoint Studio でコネクタを設定するには、次のプロセスを実行します。

1. コネクタを Mule プロジェクトに追加します。
2. コネクタを設定します。
3. コネクタの入力元を設定します。

## [](#プロジェクトへのコネクタの追加)プロジェクトへのコネクタの追加

Anypoint Studio には、コネクタを Mule プロジェクトに追加する方法が 2 つあります。

- Studio タスクバーの Exchange ボタンから
- \[Mule Palette (Mule パレット)\] ビューから

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange ​**(X)**​ アイコンをクリックします。
3. Exchange で、​**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、​**「Zuora AQuA」**​を検索します。
5. コネクタを選択して ​**\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従ってコネクタをインストールします。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、\[​**(X)**​ Search in Exchange ((X) Exchange 内を検索)\] をクリックします。\*
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「Zuora AQuA」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、このコネクタの名前をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#入力元の設定)入力元の設定

このコネクタのコネクタ操作、​**HTTP リスナー**​、​**スケジューラー**​などのコネクタの入力元を設定します。

## [](#コネクタの設定)コネクタの設定

このコネクタを設定する手順は、次のとおりです。

1. コネクタの操作を Studio キャンバスにドラッグします。
2. コネクタのグローバル要素を作成するには、次の項目を設定します。
    
    - **Username (ユーザー名)**​: Zuora ユーザー名
    - **Password (パスワード)**​: Zuora パスワード
    - **Base Uri (ベース URI)**​: インスタンスの AQuA API のベースパス。例:  
        `[https://rest.apisandbox.zuora.com:443/](https://rest.apisandbox.zuora.com:443/)`
        
        ![基本認証の \[Global Element Properties (グローバル要素プロパティ)\] ウィンドウ](_images/zuora-aqua-basic-auth-studio.png)

## [](#次のステップ)次のステップ

このコネクタを Studio で設定したら、​[「Zuora AQuA の例」](https://docs.mulesoft.com/jp/zuora-aqua-connector/latest/zuora-aqua-connector-examples)​セクションを参照して Zuora AQuA Connector をお試しください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)