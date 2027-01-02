---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 971eb20d161097bd61b49ed233a88077ae06aa7239559a0329fe8a0b86003082
title: メタデータエディターへのアクセス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/access-metadata-editor-task.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/access-metadata-editor-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fedfde035c637ecf21141681d0ef4801cf91d70decabb663c3decd9441a0caab
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# メタデータエディターへのアクセス

Anypoint Studio でメタデータエディターにアクセスする方法はいくつかあります。

## [](#metadata-メタデータ-タブ)\[Metadata (メタデータ)\] タブ

1. キャンバスでコンポーネントを選択し、その \[Mule Properties (Mule プロパティ)\] ビューを開きます。
2. コンポーネントの \[Mule Properties (Mule プロパティ)\] ビューで \[Metadata (メタデータ)\] タブを選択します。
3. \[Add Metadata (メタデータを追加)\] ボタンをクリックし、ペイロード、属性、および変数のメタデータの定義を開始します。
4. 定義するメタデータの対象の Mule イベントコンポーネントを選択します。
5. 編集アイコン ![access metadata editor task 93b19](/mulesoft/current/ja-jp/studio/7.x/_images/access-metadata-editor-task-93b19.png) をクリックし、メタデータエディターを開きます。

たとえば、次の図は、HTTP リスナー提供元のメタデータタブです。

![access metadata editor task 320a3](/mulesoft/current/ja-jp/studio/7.x/_images/access-metadata-editor-task-320a3.png)

インバウンドエンドポイントメタデータを編集する場合、アウトバウンドメタデータのみを定義できます。

## [](#transform-message-コンポーネント)Transform Message コンポーネント

1. キャンバスで Transform コンポーネントを選択し、その \[Mule Properties (Mule プロパティ)\] ビューを開きます。
2. 定義するメタデータに応じて、コンポーネントの入力列または出力列で \[Define Metadata (メタデータを定義)\] リンクをクリックします。  
    フロー内の以前のコンポーネントで出力メタデータがすでに定義されている場合、Transform コンポーネントの入力セクションでその出力メタデータはすでに認識されています。ペイロード項目を右クリックし、\[Set Metadata (メタデータを設定)\] を選択できます。
    
    ![access metadata editor task b0be6](/mulesoft/current/ja-jp/studio/7.x/_images/access-metadata-editor-task-b0be6.png)

Transform Message コンポーネントのメタデータを設定する場合、チェックボックスを選択してコレクション内の要素をラップできます。要素のラップオプションを選択すると、メタデータがリストとして設定され、リスト上の各要素が、定義する構造のインスタンスになります。たとえば、メタデータを XML 構造として設定し、このチェックボックスをクリックすると、メタデータは、その XML 構造の N 個のインスタンスを含むリストとして表されます。

## [](#package-explorer-ビュー)\[Package Explorer\] ビュー

1. Package Explorer がまだ表示されていない場合は、​**\[Window (ウィンドウ)\] > \[Show View (ビューを表示)\] > \[Package Explorer\]**​ を選択します。
2. \[Package Explorer\] ビューでプロジェクトを右クリックします。
3. **\[Mule\] > \[Manage Metadata Types (メタデータ型を管理)\]**​ を選択します。

## [](#関連情報)関連情報

- [メタデータクラスの作成](https://docs.mulesoft.com/jp/studio/7.x/create-metadata-class-task)
- [変換の入力および出力構造の定義](https://docs.mulesoft.com/mule-runtime/latest/transform-input-output-structure-transformation-studio-task)