---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9d38e11003b52d27644634f420cce2d171d580e9af2d0e143fff9581bb924e9
title: "Tableau データ ストーリー設定の構成: 関係"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6036b07da5b1a6f6d6e5c153a8a03ec44efe40bb3e903153c2d0e834858c68b8
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau データ ストーリー設定の構成: 関係

**Tableau データ ストーリーの重要な変更**

Tableau データ ストーリーは、2025 年 1 月 (2025.1) の Tableau Desktop、Tableau Cloud、Tableau Server で廃止されます。自然言語技術の進歩に伴い、Tableau は、データに関する質問や変更点の把握をより簡単に行えるように、インターフェイスの改善に取り組んでいます。詳細については、[「Tableau AI を搭載した Tableau Pulse がデータ エクスペリエンスを刷新」](https://www.tableau.com/ja-jp/blog/tableau-pulse-and-tableau-ai)を参照してください。

\[関係\] の設定を使用すると、複数のメジャーがある Tableau データ ストーリーのメジャー間の関係を割り当てることができます。関係を構成するには、ストーリーに 1 つのディメンションと複数のメジャーが必要です。詳細については、「[Tableau データ ストーリーでカスタム メジャー関係を作成する](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_relationship_story.htm)」を参照してください。

関係には次の 2 つのタイプがあります。

- Actual vs. Benchmark (実際のデータとベンチマーク)
- Current/Most Recent vs Previous Period (現在/最新と前の期間)

割り当てレポートを実行する場合など、パフォーマンス ベンチマークを上回っているか下回っているかを知りたい場合は、\[Actual vs. Benchmark (実際のデータとベンチマーク)\] を使用します。また、このタイプの関係は、ベンチマークを大幅に上回ったり下回ったりしているため追加の分析が必要なデータ ポイントを特定するのに役立ちます。\[Actual vs. Benchmark (実際のデータとベンチマーク)\] を使用するには、比較するメジャーの値のタイプが同じである必要があります。

主要業績評価指標 (KPI) が時間の経過とともに増加、減少、または一貫性を維持しているかどうかを確認する場合は、\[Current/Most Recent vs. Previous Period (現在/最新と前の期間)\] を使用します。\[Current/Most Recent vs. Previous Period (現在/最新と前の期間)\] を使用するには、不連続ストーリー タイプを使用する必要があります。詳細については、「[自分の Tableau Desktop データス トーリーに合った適切なストーリー タイプを選択する](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_story_types.htm)」を参照してください。

\[Actual vs. Benchmark (実際のデータとベンチマーク)\] と \[Current/Most Recent vs. Previous Period (現在/最新と前の期間)\] を同時に使用することもできます。構成された関係の一部ではない Viz のメジャーは、別の段落に記述されます。

## 連続ストーリーまたは不連続ストーリーの \[Actual vs. Benchmark (実際のデータとベンチマーク)\] 関係を作成する

1 つのメジャーが他のメジャーのベンチマークである場合は、\[Actual vs. Benchmark (実際のデータとベンチマーク)\] 関係を使用します。たとえば、実際の売上高と売上目標を比較して、目標を上回ったか下回ったかについてのインサイトをストーリーで記述できます。このタイプの関係を使用した場合、ストーリーでは不要なコンテンツが削除され、最も重要なこと、つまり、メトリクスとその関連するベンチマークとの比較に焦点が当てられます。

1. [ダッシュボードに Tableau データ ストーリーを追加する](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_create.htm)。
2. ダッシュボードで、データ ストーリー オブジェクトの左上隅にある \[設定\] アイコンをクリックします。
3. \[データ ストーリー\] ダイアログ ボックスで \[関係\] タブをクリックします。
4. \[Actual vs. Benchmark (実際のデータとベンチマーク)\] のボックスをオンにします。
5. 最初に、ベンチマークとなるメジャーを選択します。
6. 次に、ベンチマークと比較するメジャーを選択します。
7. \[保存\] をクリックします。

## \[Current/Most Recent vs. Previous Period (現在/最新と前の期間)\] 関係を作成する

\[Current/Most Recent vs. Previous Period (現在/最新と前の期間)\] 関係を使用して、一定期間にわたる 2 つのメジャーのパフォーマンスを比較します。たとえば、2 つの製品を比較して、昨年最も多くの収益を上げた製品を確認できます。

1. [ダッシュボードに Tableau データ ストーリーを追加する](https://help.tableau.com/current/public/desktop/ja-jp/data_stories_create.htm)。
2. ダッシュボードで、データ ストーリー オブジェクトの左上隅にある \[設定\] アイコンをクリックします。
3. \[データ ストーリー\] ダイアログ ボックスで \[関係\] タブをクリックします。
4. \[Current/Most Recent vs. Previous Period (現在/最新と前の期間)\] のボックスをオンにします。
5. 最初に、前の期間のメジャーを選択します。
6. 次に、現在の期間のメジャーを選択します。
7. 測定している期間のラベルを入力します (例：年)。
8. 測定する期間の数を選択します。
9. \[保存\] をクリックします。