---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab03ea86447216c6d3e88b13b1343459c6f92e924d9ad9f626ef879eacc05a4c
title: Tableau リリース プレビューについて
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/ja-jp/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36e760f4f0adf97232c1405f098304e9c1dbbf7b293b8a62b9e59375b01437e8
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[メイン コンテンツに進む](#main-content)

# Tableau リリース プレビューについて

2025 年 4 月以降、[Cloud 管理者は](https://help.tableau.com/current/online/ja-jp/cloud_manager_admin.htm) リリース プレビュー サイトを作成して、Tableau Cloud のメジャー リリースの機能変更を本番環境に適用する前に評価することができます。このトピックでは、統合テスト、コンプライアンス、リリースの準備など、リリース プレビュー サイトの作成が役立つシナリオについて説明します。また、Tableau Cloud Manager (TCM) を使用してリリース プレビュー サイトを作成する方法についても詳しく説明します。

**注:** リリース プレビュー を利用できるのは、Tableau+ のお客様 のみです。詳細については、「[Tableau+ Bundle について](https://help.tableau.com/current/online/ja-jp/to_tab_plus_features.htm)」を参照してください。

## 開始する

リリース プレビュー サイトを使用すると、管理者と認証されたユーザーは、Tableau Cloud で本番環境のアップグレードを行う前に、新機能と機能変更を評価することができます。これらのサイトは、専用の限定リリース プレビュー環境でホストされ、標準の Tableau Cloud サイトとは別に更新されます。作成する各プレビュー サイトは、Tableau+ エディションの一部として付与された 50 のサイトに対してカウントされます。

次のシナリオでは、リリース プレビュー サイトの作成を検討してください。

- **統合テスト:** 独自の構成と統合を今後のリリースでテストします。これにより、本番環境のサイトに適用する前に、必要な調整を行って変更の準備を整えることができます。
- **コンプライアンス:** 組織の分析プラクティスと手順が、GxP や SOX などの規制基準や内部ポリシーに準拠していることを確認します。
- **リリースの準備状況:** 新機能とその仕組みを理解して、エンドユーザー向けのコミュニケーション、トレーニング、導入計画を策定できます。

## リリースの連絡

リリース プレビュー サイトの Cloud 管理者とサイト管理者は、リリースの 2 週間前と更新完了後に、プレビュー サイト内で製品内通知を受け取ります。通知には、暫定的なリリース スケジュールと Tableau Cloud ヘルプ ドキュメントへのリンクが含まれます。

リリース プレビュー サイトへのリリースの導入は、標準の Tableau リリース プロセスとは別のものです。リリース プレビュー サイトは、標準の Tableau Cloud サイトより少なくとも 2 週間早くメジャー リリースで更新されます。Tableau Cloud のメンテナンス コミュニケーションとリリース頻度については、「[Tableau Cloud のシステム メンテナンス](https://help.tableau.com/current/online/ja-jp/to_maintenance_schedule.htm)」を参照してください。

## リリース プレビュー サイトを作成する

テナント内の他のサイトと同様に、Cloud 管理者は Tableau Cloud Manager (TCM) を使用してリリース プレビュー サイトを作成できます。リリース プレビュー サイトを作成するには、次のステップに従ってください。

1. Tableau Cloud Manager に Cloud 管理者としてサインインします。
2. \[サイト\] ページで \[新しいサイト\] を選択します。
3. \[新しいサイト\] ダイアログで \[サイトの場所\] に移動し、ドロップダウン メニューから「リリース プレビュー」プレフィックスが付いた場所を選択します。たとえば、`Release Preview - US West - Oregon` のように使用します。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/release_preview_site_location.png)
4. ダイアログの残りのフィールドをすべて入力し、\[作成\] を選択します。

TCM でのサイト管理の詳細については、「[サイトの追加、名前変更、削除、有効化](https://help.tableau.com/current/online/ja-jp/cloud_manager_sites.htm)」を参照してください。

## Tableau リリース ナビゲーターで機能の変更を確認する

Tableau リリース ナビゲーターのダッシュボードを使用して、リリース プレビュー サイトに展開された変更を確認できます。リリース プレビュー サイトに含まれる機能は、変更が本番環境に適用されるまでダッシュボードに表示されます。

![](/tableau/current/ja-jp/online/ja-jp/Img/release_preview_navigator.png)

これらの機能を確認するには、次の手順に従ってください。

1. [Tableau Cloud のリリース ノート](https://help.tableau.com/current/online/ja-jp/whatsnew_online.htm) に移動し、Tableau リリース ナビゲーターのダッシュボードまで下にスクロールします。埋め込まれた表の外観は、ブラウザーのズーム レベルによって異なる場合があることに注意してください。見やすくしたい場合は、[Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash) でダッシュボード全体を確認できます。
2. プレビュー サイトで使用できる機能を確認するには、各項目の説明の先頭にある \[リリース プレビュー\] を見つけます。リリース プレビューの更新は、ダッシュボードの上部にあります。
3. 機能固有のドキュメントにアクセスするには、機能を選択するか、機能にカーソルを合わせます。Tableau Cloud ヘルプ トピックへのリンクを含むツールヒントが表示されます。
    
    **注:** リリース プレビューのリンクには、`https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`.などの一時的な URL を使用します。これらのトピックでは、今後の機能について説明しますが、変更される可能性があります。本番環境にアップグレードした後の最終的な機能の詳細については、現在のバージョンの Tableau ヘルプを参照してください。例: `https://help.tableau.com/**current**/online/en-us/<feature_name>`。