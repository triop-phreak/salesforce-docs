---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e99308a8785796dad69863dd15c83457d21de3657995ae3330f4c077f3aff2c9
title: Java Module のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/java-module/latest/java-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/java-module/latest/java-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f975a060c9c5a29437ca3a0af649ae22bf9af0a6b4700bb63c3d7dd6a6bb06bd
description: MuleSoft Documentation Site
products:
  - Java Module
release: "2.0"
latest: true
---
# Java Module のトラブルシューティング

Java Module のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと Java Module のやりとりが失敗する理由の理解を深めるには、モジュールの冗長ログを一時的に有効にします。  

Mule アプリケーションのパフォーマンスに影響するため、トラブルシューティングが完了したら、必ず拡張された冗長性を無効にしてください。

設定ファイルで冗長ログを有効にする手順は、次のとおりです。

1. Anypoint Studio で ​**\[Package Explorer\]**​ ビューに移動します。
2. アプリケーションのプロジェクト名を開きます。
3. `src/main/resources`​ パスフォルダーを開きます。
4. フォルダー内の ​`log4j2.xml`​ ファイルを開きます。
5. `<Loggers>`​ タグ内に ​`<AsyncLogger>`​ タグを追加します。
    
    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="org.mule.extensions.java" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. Anypoint Studio の ​**Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。 .

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- JAVA:ARGUMENTS\_MISMATCH

いずれかの引数の種別が無効か、いずれかの引数がないか、指定されている引数が多すぎます。

- JAVA:CLASS\_NOT\_FOUND

指定された名前のクラスの定義が見つかりませんでした。

- JAVA:INVOCATION

メソッドまたはコンストラクターの呼び出し中にエラーが発生しました。

- JAVA:NO\_SUCH\_METHOD

指定されたメソッドが見つかりませんでした。

- JAVA:WRONG\_INSTANCE\_CLASS

指定されたインスタンスのクラスが想定されるクラスと一致しません。

- JAVA:NO\_SUCH\_CONSTRUCTOR

クラスに一致するコンストラクターがないか、そのコンストラクターを参照できません。

- JAVA:NOT\_INSTANTIABLE\_TYPE

指定されたクラスが抽象クラスまたはインターフェースです。

## [](#関連情報)関連情報

- [Java Module リファレンス](https://docs.mulesoft.com/jp/java-module/latest/java-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)