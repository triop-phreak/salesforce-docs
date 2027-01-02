---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2907a67549914d8b9d21939b3c50a98427c2600ef59d0cd55149a6decfc54969
title: "フローでのデータ型の定義および使用 (Flow Designer):page-support-status: eolScheduled"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/about-data-types.md
canonical_url: https://docs.mulesoft.com/jp/design-center/about-data-types
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0b7d9db714a0dbd3e119b48145251e35252eb2bcf0a89348cb7539b342dfd91d
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# フローでのデータ型の定義および使用 (Flow Designer):page-support-status: eolScheduled

フローの各カードには特定の型の入力データが必要です。また、各カードは特定の型のデータを出力します。フローを構築する場合、カードが入力として必要とするデータ型と、カードが出力として生成するデータ型を指定する必要があります。これにより、フローの各カードで必要とされるデータ型を把握できるため、作成するフローを容易に計画できます。

_データ型_​は、入力と出力に含まれるデータの形式と構造を Flow Designer に説明するものです。Flow Designer では、シンプルとカスタムの 2 つのカテゴリのデータ型がサポートされます。これらのカテゴリについての詳細は、次のトピックを参照してください。

- [Flow Designer でサポートされるシンプルデータ型](https://docs.mulesoft.com/jp/design-center/fd-supported-simple-data-types)
- [Flow Designer でのカスタムデータ型](https://docs.mulesoft.com/jp/design-center/fd-custom-data-types)

## [](#手順)手順

データ型を定義および使用する方法はいくつかありますが、チュートリアル​[「Flow Designer での最初の Mule アプリケーションの作成」](https://docs.mulesoft.com/jp/design-center/salesforce-to-twilio)​で使用されている方法をお勧めします。

1. **\[Project (プロジェクト)\]**​ ペインの見出し ​**\[Data Types (データ型)\]**​ の右にあるプラス記号をクリックします。
2. **\[New Type (新しい型)\]**​ ダイアログでデータ型を定義します。
    
    **結果:**​ ​**\[Project (プロジェクト)\]**​ ペインの ​**\[Data Types (データ型)\]**​ セクションに新しいデータ型が表示されます。
3. データ型を使用する必要があるフロー内の場所で、次の手順を実行します。
    
    - カードへの入力のデータ型を使用するには、カードを開き、カードの上部にある ​**\[Input (入力)\]**​ タブを選択して、​**\[Data type (データ型)\]**​ ドロップダウンリストからデータ型を選択します。
    - カードの出力のデータ型を使用するには、カードを開き、カードの上部にある ​**\[Output (出力)\]**​ タブを選択して、​**\[Data type (データ型)\]**​ ドロップダウンリストからデータ型を選択します。

## [](#関連情報)関連情報

[入力データへの出力データのマッピング](https://docs.mulesoft.com/jp/design-center/fd-transform)