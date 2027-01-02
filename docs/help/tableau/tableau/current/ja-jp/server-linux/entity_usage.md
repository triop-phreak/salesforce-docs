---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 724a017040405564e15526db4f3e24bb7be6677fe0d0f5f74976819db73594c7
title: shareProductUsageDataSettings エンティティ
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2d2c4715d45cd3b057beff0dd4515158d0f75180ee06e7a14854bd3850ca211
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[メイン コンテンツに進む](#main-content)

# shareProductUsageDataSettings エンティティ

このエンティティを構成する前に、[製品利用状況データ](https://help.tableau.com/current/server-linux/ja-jp/config_general.htm#product_data)を参照して、Tableau が収集する行動データおよび利用状況データについての理解を深めてください(機密データベース値は含まれていません)。

下記の構成ファイル テンプレートを使用して json ファイルを作成してください。オプションに適切な値を指定したら、次のコマンドを実行して json ファイルを渡し、設定を適用します。

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

## 構成テンプレート

このテンプレートを使用して、製品利用状況データの設定を構成します。

**重要:** エンティティ オプションは、すべて大文字と小文字を区別します。

構成ファイル、エンティティ、およびキーの詳細については、[構成ファイルの例](https://help.tableau.com/current/server-linux/ja-jp/config_file_example.htm)を参照してください。

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## 構成ファイル リファレンス

`"shareProductUsageDataSettings"` エンティティ セットに含めることができるすべてのオプションは次のとおりです。

\_type

必須の値: `shareProductUsageDataSettingsType`

enabled

オプション: `true` または `false`

既定では、`true` を使用してサーバーからの製品利用状況データを Tableau と共有します。