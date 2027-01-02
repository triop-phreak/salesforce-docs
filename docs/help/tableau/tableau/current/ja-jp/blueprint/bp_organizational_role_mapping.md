---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d149c5b65a5574b65ebbe7180fa79fda59ad045d8a63281cc24e52295522d478
title: Tableau 教育の役割の割り当て
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_organizational_role_mapping.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_organizational_role_mapping.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7164ed45c34d393c176217631373445027af68a9d91f4a6ede349af4f11ca8eb
description: Blueprint guidance on mapping current and future analytics roles to license types and education paths.
---
[メイン コンテンツに進む](#main-content)

# Tableau 教育の役割の割り当て

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

組織では、それぞれが意識しているかどうかにかかわらず、データを使う目的は人によってさまざまです。所属する事業部門を前進させるためにデータを使って答えを導き出す人もいれば、所属部門に配布するスプレッドシートやレポートを作成する人もいます。また、クラウドアプリケーションから生データを引き出す人や、チームミーティングで使おうと重要な KPI の簡単なスナップショットを取得する人もいるでしょう。

組織内のそれぞれの役割や業務に対し、データとの関係を把握してその関係を Tableau の役割に割り当ててください。組織内のそれぞれの役割で Tableau を利用するのに必要なスキルを評価するには、各 Tableau 製品で達成できるタスクを理解すること、そしてその製品が前のトピックで詳しく述べた Tableau のライセンスに、どのように対応しているかを理解することが必要です。事前に行う発見と計画の作業の一環として、Tableau に対する短期と長期のロードマップで必要になるライセンスについて計画を立てましょう。

## 現状の定義

発見のプロセスでは、部門内でデータをどのように配布し利用しているか、そしてチームメンバーがすでに持っているスキルを把握するのに、「データと分析の調査」が役立ちました。調査結果を検討するときは、レポートの配布者、2 次利用者、受領者にユーザーを区分するといいでしょう。

![レポートが管理された状態から管理されていない状態に遷移する様子を示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_organizational_role_mapping_721x235.png)

## 将来像の定義

現状を把握した後、次は将来像を定義する必要があります。ユーザーがどのようにデータを操作するようになるかを検討して、必要なライセンスタイプと教育の役割を判断してください。

### ライセンスタイプ

「データと分析の調査」で見出した情報を使って、組織内の各役割とデータの関係を評価し、ユーザーのタイプをカテゴリーに分け、ライセンスタイプごとの学習ニーズに何が最適かを見極めてください。将来像の図で示したように、レポートを作成し配布するユーザーは Creator に、また既存のレポートに変更を加え組み合わせるユーザーはおそらく Explorer になります。Viewer はコンテンツ利用者です。詳しくは「Tableau のライセンス タイプ」を参照してください。

![データ ガバナンスのフレームワーク内での Creator、Explorer、Viewer の役割を示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_organizational_role_mapping_1_720x246.png)

### 教育の役割

Tableau は、データに基づいた組織の成長に貢献するために必要なスキルを従業員に教育する、処方的な[学習過程](https://www.tableau.com/ja-jp/learn/learning-paths)に対応させて、教育の役割を 12 個に分類しました。教育リソースを独自に整備する場合やトレーニングコースを個別に利用する場合でも、組織内のそれぞれの役割が持つ教育上のニーズを見直すことをお勧めします。詳しくは、「[Tableau の教育](https://help.tableau.com/current/blueprint/ja-jp/bp_education.htm)」と関連トピックをご覧ください。

**組織でのデータ カルチャーの実現**: これらの役割は、すべての Tableau ユーザーを組織の分析目標に合わせるための文化的、技術的な標準を確立します。

![組織内でデータ文化を確立するために必要な各組織の役割に対する教育の役割を示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_learning_data_culture.png)

**インサイトの提供とビジュアライゼーション ソリューションの開発**: これらの役割は、Tableau プラットフォームの機能を使用して、アドホックなビジュアライゼーションから埋め込み分析に至るまで、幅広いビジネス ソリューションを利用および作成します。

![インサイトを提供し、視覚化ソリューションを開発するために必要な各組織の役割に対する教育の役割を示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_learning_provide_insights.png)

**Tableau の導入と管理**: これらの役割は、Tableau Server または Tableau Cloud のスケーラブルな導入を計画し、本番稼働後は、ユーザーが必要なときに必要なものにアクセスできるようにします。

![Tableau の導入と管理に必要な各組織の役割に対する教育の役割を示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_learning_admin.png)

『[Tableau Blueprint プランナー](https://mkt.tableau.com/TableauBlueprintPlanner_ja-JP.xlsx)』の「教育の役割の割り当て」タブに挙げられているそれぞれの「教育の役割」に、対応する職名を入力してください。それぞれの教育の役割について詳しくは、「[Tableau 教育の役割別のスキル](https://help.tableau.com/current/blueprint/ja-jp/bp_skills_tableau_education_role.htm)」をご覧ください。