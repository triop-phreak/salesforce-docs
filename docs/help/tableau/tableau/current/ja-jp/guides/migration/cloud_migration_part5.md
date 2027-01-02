---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: baaa8e122b0053e6b85e7cee21107a85eeb17b878141c167dc4dbcc152ee9785
title: 移行済みユーザーのパーミッションとコンテンツ アクセスの設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 401794428c776ecf4ea1f877ebab5f8868ce37c401e2376aac5d946131412871
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# 移行済みユーザーのパーミッションとコンテンツ アクセスの設定

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

データ ソース、ワークブック、Prep フローを Tableau Cloud に追加したので、ユーザーを追加する準備ができました。そのためには、誰がどのデータにアクセスできるかを Tableau がどのように判定しているか理解することが重要です。Tableau Cloud を使用すると、コンテンツにアクセスできるユーザーを指定したり、データ ソース内のデータへのアクセスを制限したりできます。

コンテンツ アイテムにアクセスできるユーザーは、コンテンツ アクセス ツールを使用して制限します。ユーザーがデータ ソース内で表示できるデータは、行レベル セキュリティ ツールを使用して制限します。

## コンテンツ アクセス

プロジェクト、ネストされたプロジェクト、個々のコンテンツ アイテムはすべて、パーミッション ルールの対象となります。これらのルールは、Tableau Server 環境でどのように使用されているかを確認することができ、Tableau Cloud で再作成できます。「[パーミッション](https://help.tableau.com/current/online/ja-jp/permissions.htm)」を参照してください。

## 行レベル セキュリティ

行レベルのセキュリティを備えたデータ ソースまたはワークブックがある場合、行レベル セキュリティのパーミッションと計算を Tableau Cloud 用に更新する必要があります。これは、変換中にユーザー名とグループ名が変更される可能性があるためです。「[データ行レベルでのアクセスの制限](https://help.tableau.com/current/pro/desktop/ja-jp/publish_userfilters.htm)」および「[行レベルのセキュリティに使用するデータ ポリシーの作成](https://help.tableau.com/current/online/ja-jp/dm_vconn_create_rlspolicy.htm)」を参照してください。

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. [移行計画](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part1.htm)
2. [Tableau Cloud サイトの作成と設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2.htm)
3. [仮想接続の移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2-5.htm)
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part3.htm)
5. [Tableau Cloud の更新スケジュールの再作成](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part4.htm)
6. **現在地**: 移行済みユーザーのパーミッションとコンテンツ アクセス権の設定
7. [Tableau Cloud への残りのユーザーの追加](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part6.htm)
8. [エンドユーザーの移行チェックリスト](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part7.htm)