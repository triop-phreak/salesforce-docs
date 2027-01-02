---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f63a1a8555d9264f26ac0aa3d341358a95311d21597995be7fb2ed186fd40f5
title: Database Connector を使用して MS SQL Server の Azure Active Directory 認証を設定する
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/db-connector/1.14/database-connector-integratedsecurity.md
canonical_url: https://docs.mulesoft.com/jp/db-connector/1.14/database-connector-integratedsecurity
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c91608421630465aa0e53962713d22e29887cd7bf7c00483f6cfaf101c0e7d76
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.14"
latest: true
---
# Database Connector を使用して MS SQL Server の Azure Active Directory 認証を設定する

Database 用 Anypoint Connector (Database Connector) では、接続設定の ​`IntegratedSecurity`​ 値を使用して MS SQL Server の Azure Active Directory 認証を設定できます。次の例は、Anypoint Studio でこの値を設定する方法を示しています。

1. Studio で、​**\[Global Elements (グローバル要素)\]**​ タブに移動します。
2. **\[Create (作成)\]**​ をクリックします。
3. 検索条件ボックスで、「​`データベース`​」を検索します。
4. **\[Database Config (データベース設定)\]**​ を選択します。
5. **\[OK\]**​ をクリックします。
6. **\[Database Config (データベース設定)\]**​ ウィンドウの ​**\[Connection (接続)\]**​ で ​**\[MS SQL Server Connection (MS SQL Server 接続)\]**​ を選択します。
7. **\[Advanced (詳細)\]**​ タブで、​**\[Connection properties (接続プロパティ)\]**​ を ​**\[Edit inline (インライン編集)\]**​ に設定します。
8. 緑のプラス記号をクリックします。
9. **\[Key (キー)\]**​ を ​`Integratedsecurity`​ に設定します。
10. **\[Value (値)\]**​ を ​`true`​ に設定します。
11. **\[Finish (完了)\]**​ をクリックします。
12. データベースへの残り接続文字を完了します。
13. **\[OK\]**​ をクリックします。

![Anypoint Studio の Integratedsecurity キー設定](/mulesoft/current/ja-jp/db-connector/1.14/_images/database-connector-integrated.png)

**設定 XML**​ エディターでは、​`key="integratedsecurity`​ 設定は次のように記述されます。

```xml
<db:config name="Database_Config1" doc:name="Database Config" >
		<db:my-sql-connection >
			<db:connection-properties >
				<db:connection-property key="integratedsecurity" value="true" />
			</db:connection-properties>
		</db:my-sql-connection>
	</db:config>
```

## [](#関連情報)関連情報

- [Database Connector リファレンス](https://docs.mulesoft.com/jp/db-connector/1.14/database-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)