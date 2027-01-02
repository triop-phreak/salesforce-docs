---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7cc04dd01d9d17d98f12a7f4efa8fd37684cea0f0bb391811f353829e2199142
title: Zuora Studio 設定 - Mule 4
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/zuora-connector/5.0/zuora-connector-studio.md
canonical_url: https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a0b5ebca5f4ecb6226a625c4c244c483df5ad38428dbcec80709dab686a7acd5
description: MuleSoft Documentation Site
products:
  - Zuora Connector
release: "5.0"
latest: false
---
# Zuora Studio 設定 - Mule 4

Anypoint Studio でコネクタを設定するには、次のプロセスを実行します。

1. コネクタを Mule プロジェクトに追加します。
2. コネクタを設定します。
3. コネクタのフローの入力元を設定します。

## [](#studio-プロジェクトへのコネクタの追加)Studio プロジェクトへのコネクタの追加

Anypoint Studio には、コネクタを Mule プロジェクトに追加する方法が 2 つあります。

- Studio タスクバーの Exchange ボタンから
- \[Mule Palette (Mule パレット)\] ビューから

### [](#exchange-を使用してコネクタを追加する)Exchange を使用してコネクタを追加する

1. Studio で Mule プロジェクトを作成します。
2. Studio タスクバーの左上にある Exchange アイコン **(X)**​ をクリックします。
3. Exchange で、**\[Login (ログイン)\]**​ をクリックし、Anypoint Platform のユーザー名とパスワードを指定します。
4. Exchange で、「zuora」を検索します。
5. コネクタを選択して **\[Add to project (プロジェクトに追加)\]**​ をクリックします。
6. 画面の指示に従い、コネクタを Mule プロジェクトに追加します。

### [](#studio-でコネクタに追加する)Studio でコネクタに追加する

1. Studio で Mule プロジェクトを作成します。
2. \[Mule Palette (Mule パレット)\] ビューで、**\[(X) Search in Exchange ((X) Exchange 内を検索)\]**​ をクリックします。
3. **\[Add Modules to Project (モジュールをプロジェクトに追加)\]**​ で、検索項目に「zuora」と入力します。
4. **\[Available modules (使用可能なモジュール)\]**​ で、そのコネクタ名をクリックします。
5. **\[Add (追加)\]**​ をクリックします。
6. **\[Finish (完了)\]**​ をクリックします。

## [](#コネクタの設定)コネクタの設定

Zuora Connector を設定する手順は、次のとおりです。

1. コネクタの操作を Studio キャンバスにドラッグします。
2. コネクタのグローバル要素を作成するには、次の項目を設定します。
    
    - **username (ユーザー名)**​: Zuora ユーザー名。
    - **password (パスワード)**​: Zuora パスワード。
    - **Base Uri (ベース URI)**​: インスタンスの Zuora REST API のベースパス。例: ​`[https://apisandbox-api.zuora.com:443/](https://apisandbox-api.zuora.com:443/)`​。
        
        ![Studio 7 での Zuora Connector 設定](/mulesoft/current/ja-jp/zuora-connector/5.0/_images/zuora-5-basic-auth-studio.png)

## [](#入力元の設定)入力元の設定

**HTTP リスナー**​や​**スケジューラー**​などのコネクタの入力元を設定します。

## [](#次のステップ)次のステップ

Studio でアプリケーションを設定したら、[「Zuora の例」](https://docs.mulesoft.com/jp/zuora-connector/5.0/zuora-connector-examples)​セクションを参照して Zuora Connector をお試しください。

## [](#関連情報)関連情報

[MuleSoft ヘルプセンター](https://help.mulesoft.com)