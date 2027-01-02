---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 743214dc3ab2063a25d1e1bb01f17e755f72df5b2d44f7bd5922a6bdaad6c2f6
title: Tableau のユーザーエンゲージメントとユーザー利用の評価
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_measure_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_measure_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05458c1bfe799c17ab5e1aa696d074b3d8ef685937c546280091d871c3ef2aa4
description: Blueprint guidance on measuring user engagement and adoption to keep content discoverable and relevant.
---
[メイン コンテンツに進む](#main-content)

# Tableau のユーザーエンゲージメントとユーザー利用の評価

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

Tableau は組織全体であらゆるスキルレベルのユーザーに広く導入されるため、管理者は、作成され利用されるコンテンツが見つかる状態にあり、新しく、オーディエンスにとって適切なものであるようにする必要があります。そのために、管理者はユーザーエンゲージメントとユーザー利用を評価しなければなりません。

評価を行うと、導入環境を規模に応じて運用し発展させるのに役立ちます。また、コンテンツを作成したり利用したりするユーザーの行動、品質、パブリッシュされたダッシュボードとデータソースの妥当性、認証済みコンテンツとサンドボックスコンテンツの利用状況の違いを理解する助けにもなります。コンテンツが利用されていない場合には、それを突き止め、適切な次のステップをとり、アーカイブまたは削除することができます。

ベスト プラクティスの推奨情報:

Tableau のユーザーエンゲージメントおよびユーザー利用の評価データと [Tableau の監視](https://help.tableau.com/current/blueprint/ja-jp/bp_monitoring.htm)データを組み合わせて新しい振る舞いを把握し、それらのインサイトを[社内の Tableau アクティビティ](https://help.tableau.com/current/blueprint/ja-jp/bp_internal_tableau_activities.htm) (管理者、ユーザー、およびチャンピオングループのミーティング) に取り入れることで、さらにデータに基づいた組織になるという目標に向けて進めていきます。

たとえば、パブリッシュされたデータソースの数が少なく、そのいずれも認証されていないことが分かった場合は、次のユーザーグループミーティングで、ユースケースの特定、オーディエンスサイズに基づいたパブリッシュの優先付け、また、組織のベストプラクティスチェックリストを使用したデータソースの認証に関するセッションを追加することで、データキュレーションの新たなスキルを身につけていくことができます。

現在の使用状況と今後の成長を確実に検討するには、データソース、ワークブックコンテンツ、ユーザーと、システムのパフォーマンス、スケーラビリティ、サイジングの間にある関係を理解しましょう。プラットフォームの新しいユーザーとユースケースの計画には、Tableau Server 管理者と Tableau サイト管理者/プロジェクトリーダー、または Tableau Cloud サイト管理者とプロジェクトリーダーの間のオープンなコミュニケーションが必要です。次の点を考慮に入れてください。

- チームやユーザーのグループには、そこで知られているさまざまなデータソースがあります。そのデータソースを明らかにして、パブリッシュされたデータソースとしてユーザー向けに準備するか、ワークブックに埋め込むことができます。
- パブリッシュされたデータソースも埋め込まれたデータソースも、ダッシュボードの作成で使用されます。
- ダッシュボードには、それを見る必要がある特定のオーディエンス (ユーザーのグループ) がいます。
- 特に Tableau Server については、ユーザーエンゲージメントにより Server のスケーラビリティとサイジングに関する意思決定が促され、予算計画と調達要求に沿ってハードウェア要件が定義されます。Tableau Cloud はホスティング型の分析ソリューションであるため、スケーリングは Tableau が管理します。

![データ ソース、ダッシュボード、ユーザー アクセス、およびサーバー サイズの関係を示す図。](/tableau/current/ja-jp/blueprint/ja-jp/Img/bp_measure_user_engagement_691x194.png)

## このセクションの他の記事