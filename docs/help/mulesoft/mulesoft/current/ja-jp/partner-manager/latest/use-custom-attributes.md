---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 72a15c4392fc4318617eeb138ddd4edd84b134446795059db6e7bb455a057084
title: メッセージ種別でのカスタムメッセージ属性の使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/use-custom-attributes.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/use-custom-attributes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fbe19fdbfc49a7aa8a3144af13db90cf1961522c257e92e87509f9c2ffa5aa82
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージ種別でのカスタムメッセージ属性の使用

\[Receive from Partners (パートナーから受信)\] または \[Source at Host (ホストの送信元)\] メッセージ種別には、最大 5 件のカスタムメッセージ属性を関連付けることができます。これらの属性を使用することで、B2B ワークフローのライフサイクル全体を可視化することができます。

たとえば、メッセージの注文番号、販売注文番号、請求書番号、出荷 ID などに対して属性を定義できます。これらの属性をメッセージフローでメッセージ種別に関連付けると、Partner Manager はこのデータをインバウンドまたはアウトバウンドペイロードから抽出して、​**\[Activity (アクティビティ)\]**​ ウィンドウのメッセージビューに表示します。このビューでは、特定の注文番号などの属性値を検索して、特定の属性値を持つすべてのメッセージを表示できます。

## [](#カスタムメッセージ属性を作成する)カスタムメッセージ属性を作成する

**<host>**​ を使用して新規のカスタムメッセージ属性を作成します。

1. サイドバーで、​**\[<ホスト>\]**​ を選択します。
2. **\[Custom message attributes (カスタムメッセージ属性)\]**​ セクションで ​**\[New (新規)\]**​ をクリックします。
3. 属性の別名と表示ラベルを入力します。
    
    別名は、メッセージ種別に関連付けられるリファレンスマップで使用されます。表示ラベルは、トランザクションのメッセージビューで使用されます。別名と表示ラベルは、どちらもホスト全体で一意である必要があります。
4. 属性を ​**\[Activity (アクティビティ)\]**​ ウィンドウで検索可能にするには、​**\[Is searchable (検索可能)\]**​ チェックボックスをオンにします。
5. 定義する新規属性ごとに上記の手順を繰り返します。
6. **\[Save (保存)\]**​ をクリックします。

## [](#メッセージ種別にカスタムメッセージ属性を関連付ける)メッセージ種別にカスタムメッセージ属性を関連付ける

カスタムメッセージ属性をメッセージ種別に関連付けるには、属性の定義をメッセージ種別のリファレンスマップに含めます。詳細は、​[「メッセージ種別のリファレンスマップの作成」](https://docs.mulesoft.com/jp/partner-manager/latest/create-reference-map)​を参照してください。

## [](#メッセージ種別とカスタムメッセージ属性との関連付けを解除する)メッセージ種別とカスタムメッセージ属性との関連付けを解除する

カスタムメッセージ属性とメッセージ種別との関連付けを解除するには、属性の定義をメッセージ種別のリファレンスマップから削除します。

## [](#カスタムメッセージ属性を削除する)カスタムメッセージ属性を削除する

リファレンスマップで使用されていないカスタム属性を削除できます。

1. サイドバーで、​**\[<ホスト名>\]**​ を選択します。
2. **\[Custom message attributes (カスタムメッセージ属性)\]**​ セクションで、削除する属性を特定します。
3. 削除する属性の行で、属性の表示ラベルにマウスポインターを置いて、表示されるゴミ箱アイコンを選択してから ​**\[Delete (削除)\]**​ をクリックします。

## [](#関連情報)関連情報

- [メッセージ種別の作成](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type)
- [メッセージ種別設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/modify-message-type-settings)