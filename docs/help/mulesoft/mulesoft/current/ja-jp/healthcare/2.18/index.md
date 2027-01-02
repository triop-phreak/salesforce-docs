---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b989be82894997516f64ce3fa3460f72d9e1485ac4aa6e116108a8e98afd68a1
title: MuleSoft Accelerator for Healthcare
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.18/index.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.18/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 302b0215de11068f190a5e984a66db74cadefd78f7f2d8616a78015c46795dfd
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.18"
latest: false
---
# MuleSoft Accelerator for Healthcare

MuleSoft Accelerator for Healthcare には、デジタルトランスフォーメーションジャーニーを加速する基本アセットを含む支払者組織、提供者組織、およびライフサイエンス組織が装備されています。IT チームは、事前作成済みの API、コネクタ、実装テンプレート、リファレンスアーキテクチャを使用して、それらを最初から作成するのではなくイノベーションにより多くの時間をかけることができます。

ライフサイエンスに関連するソリューションの場合、​[MuleSoft Accelerator for Life Sciences](https://docs.mulesoft.com/life-sciences/latest/)​ は、製薬会社、医療機器会社、医薬品開発業務受託機関 (CRO) がデジタル操作を統合し、商品の市場投入までの期間を短縮するのに役立ちます。

## [](#ユースケース)ユースケース

MuleSoft Accelerator for Healthcare でサポートされるユースケースについて説明します。

- [患者の完全な把握](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%201%20-%20Patient%20360/)​ — EHR から取得した患者の人口統計や臨床データを Salesforce Health Cloud に表示するための 2 つのオプション (HL7 v2 と FHIR R4) が含まれます。アセットはさまざまなユースケースで使用できます。また、API を介して一般的な EHR (Epic や Cerner など) と統合するためのリファレンス実装がユーザーに提供されます。
- [CMS 相互運用性](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%202%20-%20CMS%20Interoperability/)​ — [CMS 相互運用性と患者アクセスの最終ルール](https://www.cms.gov/Regulations-and-Guidance/Guidance/Interoperability/index)​を満たすための API 開発の取り組みを加速するアセットが含まれます。
- [研究所統合](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%203%20-%20Labs%20integration/)​ — 公衆衛生機関 (カリフォルニア公衆衛生局など) への届出義務のある状態を識別する検査結果の送信を加速するアセットが含まれます。
- [予定のスケジュール](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%204%20-%20Appointment%20scheduling/)​ — Salesforce Health Cloud、モバイルアプリケーション、患者ポータルなどの患者エンゲージメントプラットフォームから API を介して EHR で予定をスケジュール、更新、キャンセルできるようにするアセットが含まれます。
- [給付および対象資格の検証](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%205%20-%20Benefits%20and%20eligibility%20verification/)​ — 給付と対象資格のリアルタイム検証を実行するアセットが含まれます。これにより、組織は患者の治療の保険保障を Salesforce Health Cloud 内から電子的に直接検証できます。
- [Prior Authorization (事前認証)](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%206%20-%20Prior%20Authorization/)​ — ヘルスケア提供者と支払者間の API ベースの事前認証を有効にして管理負担の軽減と患者の転帰の向上を実現する CRD、DTR、および PAS API の開発を加速するためのアセットが含まれます。
- [公衆衛生管理](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.18/pages/Use%20case%207%20-%20Population%20health%20management/)​ - 価値のある患者情報を変換し、Amazon HealthLake や Salesforce Data Cloud などのプラットフォームに取り込んで、公衆衛生イニシアチブを強化するためのアセットが含まれます。

### [](#ユースケースに依存しないアセット)ユースケースに依存しないアセット

ユースケースに依存しない次のアセットも利用できます。

- [FHIR R4 アセット](https://docs.mulesoft.com/jp/healthcare/2.18/fhir-r4-assets)​ — これらの FHIR ベースの API を使用してジャーニーを開始します。ユースケースに依存しないその他のアセット (リソース、ライブラリ、および API) へのリンクと、FHIR 準拠の形式でエラーメッセージを書式設定するために使用できる API ポリシーへのリンクが含まれます。
- [HL7 v2 から FHIR への変換ツール](https://docs.mulesoft.com/jp/healthcare/2.18/hl7-v2-fhir-converter)​ — この変換ツールには、HL7 v2 から FHIR への変換ですぐに使用できるテンプレートが付属します。これは、『HL7 v2 to FHIR Implementation Guide (HL7 v2 から FHIR への実装ガイド)』で提供されている指針に基づきます。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。
- [X12 から FHIR への変換ツール](https://docs.mulesoft.com/jp/healthcare/2.18/x12-fhir-converter)​ — この変換ツールには、FHIR から X12 への変換ですぐに使用できるテンプレートが付属します。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。
- [C-CDA から FHIR への変換ツール](https://docs.mulesoft.com/jp/healthcare/2.18/ccda-fhir-converter)​ — この変換ツールには、CDA から FHIR への変換ですぐに使用できるテンプレートが付属します。このテンプレートは、特定の変換要件を満たすように拡張または変更できます。

## [](#関連情報)関連情報

- [使用開始ガイド](https://docs.mulesoft.com/jp/accelerators-home/getting-started)
- [前提条件](https://docs.mulesoft.com/jp/healthcare/2.18/prerequisites)
- [選択可能なアセット](https://docs.mulesoft.com/jp/healthcare/2.18/fhir-r4-assets)
- [リリースノート](https://docs.mulesoft.com/jp/healthcare/2.18/release-notes)
- [Exchange での MuleSoft Accelerator for Healthcare](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/)