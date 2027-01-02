---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48e62a168286569e7e1e67bc6f7bdb7952307ea3e32505b12bc50a4f2b62c771
title: Tableau Cloud の更新スケジュールの再作成
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a95b23041b886c75bf2faf10eb7ae69fb1052c7853906393c656997bfb9752c2
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud の更新スケジュールの再作成

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

## 抽出データ ソースの新しい更新スケジュールを確立する

- 抽出データ ソースの場合、Tableau Cloud でパブリッシュ済みデータ ソースまたは埋め込みデータ ソースに移動します。\[抽出更新\]、\[新しい抽出更新\]、\[抽出スケジュールの選択\] の順に選択します。
    
    Tableau Bridge を必要とするデータ ソースの場合、抽出更新を確立する前に、Bridge が接続用に設定されていることを確認します。「[プライベート クラウド データに Bridge を使用する](https://help.tableau.com/current/online/ja-jp/to_bridge_vpc.htm)」を参照してください。

## Tableau Prep フローの新しい更新スケジュールの設定

スケジュール フローは、データ管理のお客様のみが利用できます。

- Tableau Prep フローの新しい更新スケジュールを設定するには、Tableau Cloud のフローに移動します。\[スケジュールされたタスク\]、\[新しいタスク\] の順に選択し、スケジュールを選択して設定します。リンクされたタスクに対しても同じことを行います。詳細については、[「フロー タスクのスケジュール設定」](https://help.tableau.com/current/online/ja-jp/prep_conductor_schedule_flow_task.htm)を参照してください。

Tableau Cloud では、フローのカスタム スケジュールはサポートされていません。

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. [移行計画](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part1.htm)
2. [Tableau Cloud サイトの作成と設定](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part2.htm)
3. [仮想接続の移行](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part2-5.htm)
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part3.htm)
5. **現在地**: Tableau Cloud の更新スケジュールの再作成
6. [移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part5.htm)
7. [Tableau Cloud への残りのユーザーの追加](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part6.htm)
8. [エンドユーザーの移行チェックリスト](https://help.tableau.com/v0.0/guides/migration/ja-jp/cloud_migration_part7.htm)