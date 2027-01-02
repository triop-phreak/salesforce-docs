---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d56710abbd255adbcabcead0146b9bd1934d67ba6eff98cbeae1a6ad61568e4
title: Tableau Bridge から アウトバウンド プライベート接続への移行
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d1fe43b71cbe280dee663e350e3c605464b40026c03a63dd6418aa57f9994f1
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Bridge から アウトバウンド プライベート接続への移行

Tableau Bridge、Data Connect、プライベート接続はすべて、Tableau Cloud と非公開データを操作する際の一般的なセキュリティとネットワーク要件を満たしています。プライベート接続は、Tableau Bridge や Data Connect よりもシンプルでメンテナンスの少ないソリューションを提供するため、Tableau Bridge や Data Connect ではなくプライベート接続を使用するようにワークブックやデータ ソースを更新したほうがよい場合もあります。接続サーバー名 (および必要に応じてポート) を変更することで、プライベート接続を使用するようにワークブックまたはデータ ソースを更新できます。

## プライベート接続を使用するようにデータ ソースまたはワークブックを更新する

### 前提条件

次の操作を実行する必要があります。

- プライベート接続の接続アドレス。サイト管理者と Cloud 管理者は、接続アドレスにアクセスできます。
- データベースのポート番号 (現在のポート番号と異なる場合)。ポート番号は AWS のエンドポイント サービスの設定によって異なり、設定したユーザー (または設定したユーザーとやり取りしたユーザー) は、別のポート番号が必要になるかどうかを把握している必要があります。サイト管理者と Cloud 管理者もそのことを把握しておく必要があります。

### 接続情報を更新する

1. 左側のナビゲーションで、\[検索\] を選択します。
2. パブリッシュされたデータ ソースまたはワークブックに移動します。
3. データ ソースの場合は、\[接続\] タブに移動します。ワークブックの場合は、\[データ ソース\] タブに移動します。
4. 接続またはデータ ソースの \[アクション\] メニュー (...) を選択し、\[接続の編集\] を選択します。
5. \[サーバー名\] をプライベート接続の \[接続アドレス\] に変更します。
6. \[サーバー ポート\] を新しいポートに変更します (変更が必要な場合)。
7. \[ネットワーク タイプ\] を \[Tableau Cloud\] に変更します。
8. \[保存\] を選択します。

### スケジュールされた抽出更新を使用するアセットに関する考慮事項

- \[ネットワーク タイプ\] を \[プライベート接続\] から \[Tableau Cloud\] に変更しても、既存の抽出更新スケジュールで使用されるネットワーク タイプは変更されません。既存のスケジュールが関連付けられているアセットのネットワーク タイプを変更する場合は、新しい抽出更新スケジュールを作成する必要があります。
- プライベート接続を介した抽出更新は[同時更新](https://help.tableau.com/v0.0/online/ja-jp/to_site_capacity.htm#site-extract-refresh-capacity)にカウントされますが、Tableau Bridge を使用した一部の抽出更新はカウントされません。