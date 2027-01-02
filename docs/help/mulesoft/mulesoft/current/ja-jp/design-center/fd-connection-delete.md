---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 595cfb60fff5649933e230056f30d646387a952b05bf4b26e688ab8da3373c72
title: "接続の削除:page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/fd-connection-delete.md
canonical_url: https://docs.mulesoft.com/jp/design-center/fd-connection-delete
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 31c10026daa6904c4e43eb9947fbeceb62497deb01473da19a30fe990939b8d2
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# 接続の削除:page-support-status: eolScheduled

特定のコネクタ種別で使用されているまたは使用できる接続を削除できます。たとえば、Database Connector のインスタンスで使用できる接続を削除できます。

接続を削除するには、接続の作成に使用したユーザー ID で Anypoint Platform にログインする必要があります。

ビジネスグループと共有している接続を削除する場合、ビジネスグループのすべての Mule アプリケーションプロジェクトと実行中の Mule アプリケーションのその種別の全コネクタに影響します。

- Mule アプリケーションプロジェクトで接続が使用されている場合、コネクタを表すカードにエラーインジケーターが表示されます。エラーインジケーターは、接続を使用する設定を再度開いたとき、プロジェクトを再度開いたとき、ユーザーが同じコネクタ種別の新しい設定を追加しようとしたとき、ユーザーがプロジェクトで ​**\[Test (テスト)\]**​ をクリックしたときに表示されます。
- デプロイ済み Mule アプリケーションで接続が使用されている場合、アプリケーションで引き続き使用されます。Mule アプリケーションを変更した場合、Mule アプリケーションを再デプロイする前に別の接続に切り替える必要があります。

**接続を削除する手順は、次のとおりです。**

1. 接続を削除するコネクタ種別が含まれる Mule アプリケーションプロジェクトを開きます。
2. コネクタ種別を表すカードをクリックします。
3. カードの上部で、​**\[Edit (編集)\]**​ をクリックします。
4. 使用可能な接続のリストで接続を見つけます。
    
    その接続が正しいことを確認します。選択した接続を本当に削除するかどうかを尋ねる確認ダイアログは表示されません。
5. 接続の名前の右側にある 3 つのドットをクリックして ​**\[Delete (削除)\]**​ をクリックします。
6. **\[Save (保存)\]**​ をクリックします。
7. **\[Cancel (キャンセル)\]**​ または ​**\[Save (保存)\]**​ をクリックして、コネクタの設定ダイアログを閉じます。
    
    どちらのボタンをクリックしても問題ありません。​**\[Connection configuration (接続設定)\]**​ ダイアログで ​**\[Save (保存)\]**​ をクリックすると、接続が完全に削除されます。

## [](#関連情報)関連情報

- [コネクタからシステムへの接続](https://docs.mulesoft.com/jp/design-center/fd-connections)
- [コネクタとモジュール (Mule 4 用)](https://docs.mulesoft.com/connectors/)