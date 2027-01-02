---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 104813d8426cee4cfc2c2604161aa190035f82e4daebeaafc168db7ac1ac5478
title: "MuleSoft Accelerator for Healthcare:hls-version: 2.21"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.21/index.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.21/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2f21706e90a8205f8512728ec3062b8de7ac5345cb477bb2fc4fb89992770fd7
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.21"
latest: false
---
# MuleSoft Accelerator for Healthcare:hls-version: 2.21

MuleSoft Accelerator for Healthcare には、デジタルトランスフォーメーションジャーニーを加速する基本アセットを含む支払者組織、提供者組織、およびライフサイエンス組織が装備されています。IT チームは、事前作成済みの API、コネクタ、実装テンプレート、リファレンスアーキテクチャを使用して、それらを最初から作成するのではなくイノベーションにより多くの時間をかけることができます。

ライフサイエンスに関連するソリューションの場合、​[MuleSoft Accelerator for Life Sciences](https://docs.mulesoft.com/life-sciences/latest/)​ は、製薬会社、医療機器会社、医薬品開発業務受託機関 (CRO) がデジタル操作を統合し、商品の市場投入までの期間を短縮するのに役立ちます。

## [](#ユースケース)ユースケース

MuleSoft Accelerator for Healthcare でサポートされるユースケースについて説明します。

- [Patient 360](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%201%20-%20Patient%20360/)​ — このユースケースでは、事前作成済みの API と実装テンプレートを提供して EHR の重要なデータを他の最新技術やアプリケーションと統合することで、Patient 360 の作業を促進します。このソリューションでは、HL7 v2 と FHIR の両方をベースにした機能が提供されるため、組織でさまざまなユースケースをサポートし、組織のエコシステムに存在する業界標準に関係なく価値を実現できます。
- [CMS 相互運用性](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%202%20-%20CMS%20Interoperability/)​ — CMS 相互運用性と患者アクセスの最終ルールを満たすのに役立つアセットが含まれます。
- [ラボインテグレーション](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%203%20-%20Labs%20integration/)​ — 公共保健機関 (California Department of Public Health など) への届出義務のある症状を識別する検査報告を送信するのに役立つ Electronic Laboratory Reporting (ELR) to CalREDIE 実装テンプレートが含まれます。
- [予定スケジュール](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%204%20-%20Appointment%20scheduling/)​ — Cerner と Epic の両方の予定スケジュールプロセス API が含まれます。これにより、コールセンターエージェントは患者の代わりに予定をスケジュール、更新、キャンセルできます。詳細は、実装テンプレートを参照してください。
- [給付および対象資格確認](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%205%20-%20Benefits%20and%20eligibility%20verification/)​ — コールセンターエージェントやケアスタッフは、リアルタイムで給付および対象資格確認を実行できます。提供者は、Salesforce Health Cloud 内から直接、医療目的で患者の保険補償を電子的にリアルタイムで確認できます。
- [事前承認](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%206%20-%20Prior%20Authorization/)​ — 事前承認プロセスを自動化する CRD、DTR、PAS の API 仕様と実装テンプレートが含まれます。これにより、より多くの承認を即座に行うことができるようになり、結果が改善されて、患者、提供者、支払者の満足度が向上します。
- [公衆衛生管理](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%207%20-%20Population%20health%20management/)​ - 価値のある公衆衛生データを変換し、Amazon HealthLake に表示して、臨床転帰を改善できます。

### [](#ユースケースに依存しないアセット)ユースケースに依存しないアセット

ユースケースに依存しない次のアセットも利用できます。

- [FHIR R4 アセット](https://docs.mulesoft.com/jp/healthcare/2.21/fhir-r4-assets)​ — これらの FHIR ベースの API を使用してジャーニーを開始します。ユースケースに依存しないその他のアセット (リソース、ライブラリ、および API) へのリンクと、FHIR 準拠の形式でエラーメッセージを書式設定するために使用できる API ポリシーへのリンクが含まれます。
- [HL7 v2 から FHIR への変換ツール](https://docs.mulesoft.com/jp/healthcare/2.21/hl7-v2-fhir-converter)​ — この変換ツールには、HL7 v2 から FHIR への変換ですぐに使用できるテンプレートが付属します。これは、『HL7 v2 to FHIR Implementation Guide (HL7 v2 から FHIR への実装ガイド)』で提供されている指針に基づきます。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。
- [X12 から FHIR への変換ツール](https://docs.mulesoft.com/jp/healthcare/2.21/x12-fhir-converter)​ — この変換ツールには、FHIR から X12 への変換ですぐに使用できるテンプレートが付属します。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。
- [C-CDA から FHIR への変換ツール](https://docs.mulesoft.com/jp/healthcare/2.21/ccda-fhir-converter)​ — この変換ツールには、CDA から FHIR への変換ですぐに使用できるテンプレートが付属します。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。

## [](#関連情報)関連情報

- [使用開始ガイド](https://docs.mulesoft.com/jp/accelerators-home/getting-started)
- [前提条件](https://docs.mulesoft.com/jp/healthcare/2.21/prerequisites)
- [選択可能なアセット](https://docs.mulesoft.com/jp/healthcare/2.21/fhir-r4-assets)
- [リリースノート](https://docs.mulesoft.com/jp/release-notes/accelerators/healthcare/healthcare-release-notes)
- [Exchange での MuleSoft Accelerator for Healthcare](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/)