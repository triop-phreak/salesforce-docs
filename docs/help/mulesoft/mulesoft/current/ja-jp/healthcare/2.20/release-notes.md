---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2eedf09a671500bebb2503b66d5c3c19fdbdae3278a1f300da381618fd2b155a
title: "リリースノート:hls-version: 2.20"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.20/release-notes.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.20/release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f04bcb93b25bda6dbf30569707ecf5c269e56c464d529d2a228cd7d79df23e03
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.20"
latest: false
---
# リリースノート:hls-version: 2.20

## [](#2-20)2.20

**2023/08/23**

このリリースでは、 [Patient 360 ユースケース](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%201%20-%20Patient%20360/)​で提供されるソリューションを拡張し、顧客が MuleSoft Direct for Health Cloud を使用して Salesforce から検出およびデプロイできるようにします。次の更新が含まれています。

- Patient Summary - EMR Integration (患者の概要 - EMR インテグレーション) | [アプリケーション](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-hc-fhir-r4-sync-prc-api-impl)​
- Event-based ingestion into Health Cloud (Health Cloud へのイベントベースの取り込み) | [アプリケーション](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-hl7v2-events-mgmt-listener-impl)​
- FHIR R4 RAML ライブラリと仕様が強化され、新しいバージョンの AMF パーサーを利用して業界標準との整合性が向上。

## [](#2-19)2.19

**2023/05/30**

このリリースには、 [Patient 360 ユースケース](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%201%20-%20Patient%20360/)​と [FHIR API アセットおよびコンバーター](https://anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/2.19/pages/dkv-pq7/FHIR%20API%20assets%20and%20converters%20\(HL7%20v2%2C%20CDA%20and%20X12\)/)​の次の機能強化が含まれます。

- アセットのライブラリが拡張され、組織で臨床システムから Salesforce Health Cloud により簡単に重要な情報を取り込むことができるようになりました。これにより、ユーザーはサポートされている HL7 v2 イベントに含まれる情報を Salesforce コンソールでネイティブに表示できます。
    
    - ADTA02、ADTA03、ADTA04、ADTA05、SIUS12、SIUS13、SIUS14、SIUS15 のサポートが追加されました。
    - ADTA01、ADTA08、ADTA28、ORUR01 イベントをサポートする既存のアセットが拡張されました。
- マッピングの改善とコードの最適化で Health Cloud システム API を更新することで、Salesforce Health Cloud ユーザーが使用できるデータが強化されました。
- FHIR JSON-to-RAML 自動ジェネレーターが拡張され、HL7 ベースリソースを使用しておよび実装ガイド (Carin Blue Button (Carin の青いボタン) や USCDI など) を使用して、すべてのバージョンでより詳細に仕様を生成できるようになりました。
- C-CDA-to-FHIR コンバーターが拡張され、サポートされている CDA ドキュメントセクションの臨床メモを処理するための追加のマッピングがサポートされるようになりました。

## [](#v2-18)v2.18

2022 年 12 月 13 日

このリリースでは、 [公衆衛生管理](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%207%20-%20Population%20health%20management/)​で提供されるソリューションを拡張します。これにより、組織は EHR システムの価値のある公衆衛生データを Amazon HealthLake や Salesforce Customer Data Platform に表示して、臨床転帰を改善できます。

- FHIR Bulk Export System API (FHIR 一括エクスポートシステム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhir-bulk-export-sys-api-spec)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhir-bulk-export-sys-api)​
- Population Health Management Process API (公衆衛生管理プロセス API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-population-health-mgmt-prc-api/)​
- Salesforce CDP System API (Salesforce CDP システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-salesforce-cdp-sys-api-spec)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-salesforce-cdp-sys-api)​
- Azure Web Engagement System API (Azure Web エンゲージメントシステム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-engagements-sys-api-spec)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-azure-patient-engmt-sys-api)​
- Patient Segmentation Process API (患者セグメンテーションプロセス API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-patient-segmentation-prc-api/)​

## [](#v2-17)v2.17

2022 年 10 月 20 日

このリリースでは、 [公衆衛生管理](https://www.anypoint.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-healthcare/minor/{hls-version}/pages/Use%20case%207%20-%20Population%20health%20management/)​のソリューションを提供します。これにより、組織は価値のある公衆衛生データを変換し、Amazon HealthLake に表示して、臨床転帰を改善できます。

このリリースの一環として、HL7 v2、C-CDA および X12 形式を FHIR R4 に変換するために使用されていた既存のアセットが拡張され、欠陥が修正されて Amazon HealthLake で使用できるようになりました。

## [](#v2-16)v2.16

2022 年 7 月 26 日

このリリースでは、​[FHIR への C-CDA メッセージの変換](https://docs.mulesoft.com/jp/healthcare/2.20/ccda-fhir-converter)​のユースケースの追加の CDA ドキュメント種別へのサポートを提供します。

## [](#v2-15)v2.15

2022 年 6 月 23 日

このリリースでは、​[HL7 FHIR JSON 形式の FHIR R4 リソースを RAML 仕様に変換](https://docs.mulesoft.com/jp/healthcare/2.20/fhir-r4-assets)​したり、​[C-CDA メッセージを FHIR に変換](https://docs.mulesoft.com/jp/healthcare/2.20/ccda-fhir-converter)​したりする参照実装をヘルスケア組織に提供します。

- FHIR RAML auto-generator (FHIR RAML 自動ジェネレーター) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhirjson-to-raml-sys-api-spec/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhirjson-to-raml-sys-api/)​
- C-CDA to FHIR System API (C-CDA to FHIR システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-ccda-to-fhir-sys-api-spec/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-ccda-to-fhir-sys-api/)​

## [](#v2-14-1)v2.14.1

2022 年 5 月 26 日

このマイナーリリースには、FHIR リソース検証を実行するアセットの連動関係へのアップグレードが含まれます。

- Health Cloud Administration System API (Health Cloud 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-administration-sys-api/)​
- Health Cloud Clinical System API (Health Cloud 臨床システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-clinical-sys-api/)​
- Health Cloud Diagnostics System API (Health Cloud 診断システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-diagnostics-sys-api/)​
- Health Cloud Medications System API (Health Cloud 薬剤システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-medications-sys-api/)​
- Health Cloud Financial System API (Health Cloud 財務システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-financial-sys-api/)​
- Cerner Administration System API (Cerner 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-administration-sys-api/)​
- Cerner Clinical System API (Cerner 臨床システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-clinical-sys-api/)​
- Cerner Diagnostics System API (Cerner 診断システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-diagnostics-sys-api/)​
- Cerner Medications System API (Cerner 薬剤システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-medications-sys-api/)​
- Cerner Workflow System API (Cerner ワークフローシステム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-workflow-sys-api/)​
- Cerner Financial System API (Cerner 財務システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-financial-sys-api/)​
- Epic Administration System API (Epic 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-administration-sys-api/)​
- Epic Clinical System API (Epic 臨床システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-clinical-sys-api/)​
- Epic Diagnostics System API (Epic 診断システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-diagnostics-sys-api/)​
- Epic Medications System API (Epic 薬剤システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-medications-sys-api/)​
- Epic Financial System API (Epic 財務システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-financial-sys-api/)​
- Benefits Verification Process API (給付確認プロセス API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-benefits-verification-prc-api/)​
- Benefits Eligibility Verification System API (給付対象資格確認システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-availity-financial-sys-api/)​
- CRD Clinical Decision Support System API (CRD 臨床決定サポートシステム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cds-services-sys-api/)​
- DTR System API (DTR システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-davinci-dtr-sys-api/)​
- Prior Authorization System API (事前承認システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-prior-authorization-sys-api)​
- HL7 V2 to FHIR System API (HL7 V2 to FHIR システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-hl7v2-to-fhir-sys-api/)
- X12 to FHIR System API (X12 to FHIR システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhir-to-x12-sys-api/)​

## [](#v2-14)v2.14

2022 年 4 月 19 日

このリリースでは、​[X12 メッセージを FHIR に変換](https://docs.mulesoft.com/jp/healthcare/2.20/x12-fhir-converter)​する参照実装をヘルスケア組織に提供します。

- X12 to FHIR System API (X12 to FHIR システム API) の [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhir-r4-to-x12-sys-api-spec/)​と [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-fhir-to-x12-sys-api/)​。

## [](#v2-13)v2.13

2022 年 1 月 18 日

このリリースでは、事前承認プロセスを自動化する CRD、DTR、PAS の API 仕様と実装テンプレートが含まれる事前承認のエンドツーエンドソリューションを提供します。これにより、より多くの承認を即座に行うことができます。

- CRD Clinical Decision Support System API (CRD 臨床決定サポートシステム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/hls-cds-services-sys-api-spec/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cds-services-sys-api/)​
- DTR System API (DTR システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-davinci-dtr-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-davinci-dtr-sys-api/)​
- Prior Authorization System API (事前承認システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-prior-authorization-api)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-prior-authorization-sys-api)​

## [](#v2-12-1)v2.12.1

2021 年 12 月 9 日

このマイナーリリースには、アセットへのアップグレードが含まれます。これにより、アセットが EMR に依存しなくなり、ユーザーはシステムオブレコードとして任意の EMR を選択できるようになります。

- Patient Sync Process API (患者同期プロセス API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/patient-sync-prc-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-patient-sync-prc-api/)​

## [](#v2-12)v2.12

2021 年 11 月 9 日

このリリースでは、事前承認をサポートするエンドツーエンドソリューションを提供します。これにより、事前承認プロセスが自動化され、より多くの承認を即座に行うことができます。次のアセットを使用できます。

- Prior Authorization System API (事前承認システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-prior-authorization-api)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-prior-authorization-sys-api)​
- Aidbox Administration System API (Aidbox 管理システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-administration-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-aidbox-us-core-administration-sys-api/)​

## [](#v2-11)v2.11

2021 年 9 月 14 日

このリリースでは、Health Cloud、Epic、Cerner を参照バックエンドシステムとして使用して給付および対象資格確認を行うエンドツーエンドソリューションを提供します。

- Benefits Verification Process API (給付確認プロセス API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/benefits-verification-prc-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-benefits-verification-prc-api/)​
- Cerner Financial System API (Cerner 財務システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-financial-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-financial-sys-api/)​
- Epic Financial System API (Epic 財務システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-financial-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-financial-sys-api/)​
- Benefits Eligibility Verification System API (給付対象資格確認システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/availity-fhir-r4-financial-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-availity-financial-sys-api/)​
- Health Cloud Financial System API (Health Cloud 財務システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-financial-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-financial-sys-api/)​
- Health Cloud Benefits Verification Lightning Web Component (Health Cloud 給付確認 Lightning Web コンポーネント) | [ソース](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-benefits-verification-lwc-src/)​

## [](#v2-10)v2.10

2021 年 7 月 28 日

2.10 リリースの焦点は、患者同期機能のアセットを提供することです。

- Patient sync Lightning Web Component (患者同期 Lightning Web コンポーネント) | [ソース](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-patient-sync-lwc-src/)​
- Patient Sync Process API (患者同期プロセス API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/patient-sync-prc-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-patient-sync-prc-api/)​

このリリースでは、次のアセットも拡張および改善されています。

- FHIR R4 Location Library (FHIR R4 ロケーションライブラリ) | [API 仕様フラグメント](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-library/)​
- FHIR R4 Procedure Library (FHIR R4 リソースライブラリ) | [API 仕様フラグメント](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-library/)​
- FHIR R4 Administration API | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-administration-api/)​
- FHIR R4 Clinical API (FHIR R4 臨床 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-clinical-api/)​
- Epic FHIR R4 Administration API (Epic FHIR R4 管理 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-administration-api/)​
- Epic FHIR R4 Clinical API (Epic FHIR R4 臨床 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-clinical-api/)​
- Epic FHIR R4 Medications API (Epic FHIR R4 薬剤 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-medications-api/)​
- Cerner FHIR R4 Administration API (Cerner FHIR R4 管理 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-administration-api/)​
- Cerner Administration System API (Cerner 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-administration-sys-api/)​
- Health Cloud Clinical System API (Health Cloud 臨床システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-clinical-sys-api/)​
- Health Cloud Diagnostics System API (Health Cloud 診断システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-diagnostics-sys-api/)​
- Health Cloud Medications System API (Health Cloud 薬剤システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-medications-sys-api/)​
- Health Cloud Administration System API (Health Cloud 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-administration-sys-api/)​

既存の Epic システム API では、XML 形式をサポートするために次のアセットが変更されています。

- Epic Clinical System API (Epic 臨床システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-clinical-sys-api/)​
- Epic Diagnostics System API (Epic 診断システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-diagnostics-sys-api/)​
- Epic Medications System API (Epic 薬剤システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-medications-sys-api/)​
- Epic Administration System API (Epic 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-administration-sys-api/)​

既存の Cerner システム API では、更新された API 仕様をサポートするために次のアセットが変更されています。

- Cerner Administration System API (Cerner 管理システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-administration-sys-api/)​
- Cerner Clinical System API (Cerner 臨床システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-clinical-sys-api/)​
- Cerner Medications System API (Cerner 薬剤システム API) | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-medications-sys-api/)​

## [](#v2-9)v2.9

2021 年 6 月 22 日

このリリースでは、 [こちら](https://www.hl7.org/fhir/workflow-module.html)​で説明されている予定のスケジュールのユースケースの API 仕様と実装テンプレートを提供します。

- Appointment Scheduling Process API (予定スケジュールプロセス API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-appointment-scheduling-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-appointment-scheduling-prc-api/)​
- Cerner Workflow System API (Cerner ワークフローシステム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-workflow-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-workflow-sys-api/)​
- Epic Workflow System API (Epic ワークフローシステム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-workflow-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-workflow-sys-api/)​

また、Patient 360 の次の Cerner アセットも含まれます。

- Cerner Administration System API (Cerner 管理システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-administration-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-administration-sys-api/)​
- Cerner Clinical System API (Cerner 臨床システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-clinical-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-clinical-sys-api/)​
- Cerner Diagnostics System API (Cerner 診断システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-diagnostics-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-diagnostics-sys-api/)​
- Cerner Medications System API (Cerner 薬剤システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/cerner-fhir-r4-medications-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-cerner-us-core-medications-sys-api/)​

このリリースでは、次のアセットも拡張および改善されています。

- Epic Administration System API (Epic 管理システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-administration-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-administration-sys-api/)​
- Epic Clinical System API (Epic 臨床システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-clinical-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-clinical-sys-api/)​
- Epic Diagnostics System API (Epic 診断システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-diagnostics-api)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-diagnostics-sys-api/)​
- Epic Medications System API (Epic 薬剤システム API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/epic-fhir-r4-medications-api/)​ | [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-medications-sys-api/)​
- FHIR R4 Administration API | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-administration-api/)​
- FHIR R4 Clinical API (FHIR R4 臨床 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-clinical-api/)​
- FHIR R4 Diagnostics API (FHIR R4 診断 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnostics-api/)​
- FHIR R4 Medications API (FHIR R4 薬剤 API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medications-api/)​
- FHIR R4 Workflow API (FHIR R4 ワークフロー API) | [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-workflow-api/)​
- [HL7 V2 ADT Process API (HL7 V2 ADT プロセス API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-adt-api/)
- [HL7 V2 ORU Process API (HL7 V2 ORU プロセス API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-oru-api/)

## [](#v2-8)v2.8

2021 年 5 月 18 日

このリリースには、以下が含まれます。

- Patient 360 の次の Health Cloud および Epic API に追加された実装テンプレート。
    
    - [Epic Clinical System API (Epic 臨床システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-clinical-sys-api/)
    - [Epic Diagnostics System API (Epic 診断システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-diagnostics-sys-api/)
    - [Epic Medications System API (Epic 薬剤システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-medications-sys-api/)
    - [Health Cloud Clinical System API (Health Cloud 臨床システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-clinical-sys-api/)
    - [Health Cloud Diagnostics System API (Health Cloud 診断システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-diagnostics-sys-api/)
    - [Health Cloud Medications System API (Health Cloud 薬剤システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-medications-sys-api/)
- 次のテンプレートに対して行われた機能強化と改善。
    
    - [Epic Administration System API (Epic 管理システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-administration-sys-api/)
    - [Health Cloud Administration System API (Health Cloud 管理システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-administration-sys-api/)
- Health Cloud データモデルの Spring 2021 リリースをサポートするために、次のテンプレートが更新されました。
    
    - [HL7 V2 ADT Process API (HL7 V2 ADT プロセス API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-adt-api/)
    - [HL7 V2 ORU Process API (HL7 V2 ORU プロセス API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-oru-api/)
- その他の更新および改善
    
    - [HL7 V2 to FHIR System API (HL7 V2 to FHIR システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-hl7v2-to-fhir-sys-api/)
    - [FHIR R4 Capability Statement API (FHIR R4 機能ステートメント API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-api/)

## [](#v2-7)v2.7

2021 年 4 月 6 日

このリリースには、以下が含まれます。

- Patient 360 の管理 API の実装テンプレート:
- [Health Cloud Administration System API (Health Cloud 管理システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-administration-sys-api/)​ - Health Cloud データモデルの Spring 2021 リリースをサポートします。
- [EPIC Administration System API (EPIC 管理システム API)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-epic-us-core-administration-sys-api/)​ - 現在は、患者リソースをサポートします。その他のリソースは、次のリリースでサポートされます。
- [SMART on FHIR with Okta (Okta の SMART on FHIR)](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-okta-smartfhir/)​ の参照実装。

## [](#v2-6)v2.6

2021 年 3 月 2 日

このリリースには、以下が含まれます。

- Health Cloud データモデルの Spring 2021 リリースをサポートするための Patient 360 の API 仕様。
- [HL7 v2 to FHIR コンバーター](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-hl7v2-to-fhir-sys-api/)​の ORU メッセージ種別のサポートが追加されました。

## [](#v2-5)v2.5

2021 年 2 月 5 日

このリリースでは、 [『HL7 v2 to FHIR Implementation Guide (HL7 v2 to FHIR 実装ガイド)』](https://build.fhir.org/ig/HL7/v2-to-fhir/)​で提供される [ガイドライン](https://build.fhir.org/ig/HL7/v2-to-fhir/mapping_guidelines.html)​を使用して異なるシステムを統合するために、HL7 v2 メッセージを FHIR に変換する参照実装をヘルスケア組織に提供します。

- HL7 v2 to FHIR System API (HL7 v2 to FHIR システム API) の [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-convert-api/)​と [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-hl7v2-to-fhir-sys-api/)​。

## [](#v2-4)v2.4

2020 年 11 月 24 日

リリース 2.4 の焦点は、 [CMS 相互運用性と患者アクセスの最終ルール](https://www.cms.gov/Regulations-and-Guidance/Guidance/Interoperability/index)​の API 仕様と実装テンプレートを提供することです。このリリースには、次のアセットが含まれます。

- [『US Core Implementation Guide (US Core 実装ガイド)』](https://www.hl7.org/fhir/us/core/)​に準拠した Patient Access Clinical Data API (患者アクセス臨床データ API) の [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-patient-access-clinical-exp-api/)​と [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-sfdc-us-core-patientaccessclinicaldata-exp-api/)​。
- [『CARIN Implementation Guide for Blue Button (青いボタンの CARIN 実装ガイド)』](https://build.fhir.org/ig/HL7/carin-bb/index.html)​に準拠した Patient Access Claims and Encounter Data API (患者アクセス請求および受診データ API) の [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-patient-access-claims-encounter-exp-api/)​と [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-carin-patientclaimsencounterdata-exp-api/)​。
- 軽微なバグ修正。

## [](#v2-3)v2.3

2020 年 10 月 22 日

リリース 2.3 の焦点は、 [CMS 相互運用性と患者アクセスの最終ルール](https://www.cms.gov/Regulations-and-Guidance/Guidance/Interoperability/index)​の API 仕様と実装テンプレートを提供することです。このリリースには、次のアセットが含まれます。

- [『DaVinci PDEX US Drug Formulary Implementation Guide (DaVinci PDEX US Drug Formulary 実装ガイド)』](http://build.fhir.org/ig/HL7/davinci-pdex-formulary/index.html)​に準拠した処方 API の [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-pdex-formulary-api/)​と [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-pdex-formulary-exp-api/)​。
- [『DaVinci PDEX Plan Net Implementation Guide (Davinci pdex Plan Net 実装ガイド)』](https://build.fhir.org/ig/HL7/davinci-pdex-plan-net/index.html)​に準拠した提供者ディレクトリ API の [API 仕様](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-plannet-providerdirectory-api/)​と [実装テンプレート](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-plannet-providerdirectory-exp-api/)​。
- 軽微なバグ修正。

## [](#v2-2)v2.2

2020 年 9 月 18 日

リリース 2.2 の焦点は、CalREDIE への電子研究所報告の実装テンプレートを提供することです。このリリースには、次のアセットが含まれます。

- CalREDIE への届出義務のある症状の [電子研究所報告](https://anypoint.mulesoft.com/exchange/org.mule.examples/hc-accelerator-lblims-calredie-process-bapi/)​の実装テンプレート。
- [FHIR 準拠の OperationOutcome 応答](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-error-policy/)​を返す API ポリシー。
- 軽微なバグ修正。

## [](#v2-1-1)v2.1.1

2020 年 8 月 21 日

リリース 2.1.1 の焦点は、実装テンプレートのマッピングと外観の変更を提供することです。このリリースには、次の修正が含まれます。

- 患者リソースの追加項目 (配送先住所、請求先住所、電話番号、性別など) のマッピング。
- 軽微なバグ修正。

## [](#v2-1)v2.1

2020 年 7 月 31 日

リリース 1.1 の焦点は、145 個のすべての [FHIR リソース](https://www.hl7.org/fhir/resourcelist.html)​の API 仕様と RAML ライブラリアセットを提供することです。これらのアセットは、ヘルスケア提供者および支払者が CMS 相互運用性ルールに準拠するのに役立ちます。

- 新規: 次の FHIR モジュールのリソースの API 仕様。
    
    - Foundation (基礎)
    - FHIR Exchange
    - 用語
    - Conformance (適合性)
    - Security and Privacy
    - Implementation Support
    - 管理
    - Clinical (臨床)
    - 診断
    - Medications (薬剤)
    - ワークフロー
    - Financial

## [](#関連情報)関連情報

- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.20/)