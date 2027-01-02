---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e46c325104e3041429c56afbfca262fd59a978e72d3b91eb29a2a402ddaa134
title: "ステップ 5: Slack とメトリクスのインサイト サマリーを設定して管理する"
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/v0.0/tableau-next/ja-jp/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9f653c5c9e944424bd61e665820a9a8b6f50ceef98b2a4c98414a433177e6be
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 5: Slack とメトリクスのインサイト サマリーを設定して管理する

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Tableau Next 管理者、Salesforce 管理者、Slack 管理者または Slack 組織オーナー

**このステップについて:** オプションですが、Slack とメトリクス インサイト サマリーを接続すると、ユーザーは Slack でTableau Nextメトリクスのプレビューへのリンクを共有できます。

## Tableau Next で Slack 統合を有効にする

**目的:** ダッシュボードとメトリクスを Slack で共有します。

**注:** Slack を Salesforce に接続するには、Slack 組織の所有者または管理者が Salesforce 管理者と調整する必要があります。

設定方法

1. 「[Salesforce と Slack を連携させる](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)」
    
    1. Slack: Slack で Salesforce 接続をリクエストします
    2. Salesforce: Salesforce でリクエストを承認します
    3. Slack: Slack で接続を有効化します
2. Tableau Next で \[管理\]、\[設定\] の順にクリックします。
3. \[一般\] ペインで、\[Slack と Tableau Next の連携\] が有効になっていることを確認します。

詳細: [「Slack 統合の有効化」Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## メトリクスのインサイト サマリーの有効化

**目的:** メトリクスのインサイト サマリーは、ユーザーがフォローしている Tableau Next のメトリクスに関するインサイトを提供します。

設定方法

1. メトリクスのインサイト サマリーの有効化
    
    1. Tableau Next で \[管理\]、\[設定\] の順にクリックします。
    2. \[全般\] ページで、\[メトリクス インサイト サマリー\] を有効にします。
2. \[メトリクスのフォロー\] Tableau Next ユーザー権限を割り当てます。
    
    1. \[設定\] の \[クイック検索\] ボックスに「ユーザー」と入力し、\[ユーザー\] を選択します。
    2. ユーザーを選択します。
    3. \[編集\] をクリックします。
    4. \[Tableau Next のメトリクスをフォローする\] ユーザー パーミッションを有効にします。
    5. \[保存\] をクリックします。

詳細:「[メトリクスのインサイト サマリーの有効化](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)」

## これで完了です。

おめでとうございます! Tableau Next と Slack を接続して、ユーザーが作業のフローの中でメトリクスとメトリクスの概要を表示および共有できるようにしました。

「[ステップ 6: Data Cloud でデータを接続、変換、調和させる](https://help.tableau.com/v0.0/tableau-next/ja-jp/tableau_next_setup_guide_data_cloud.htm)」_に_進みます

## リソース

- [メトリクスのインサイト サマリーの有効化](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Tableau Next で Slack 統合を有効にする](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [「Salesforce と Slack を連携させる」](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)