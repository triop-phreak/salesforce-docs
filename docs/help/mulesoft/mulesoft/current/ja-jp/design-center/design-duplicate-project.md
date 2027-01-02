---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f991d0e085a862660376a06601a5e2461f1630bbe53457914ac17f605068979
title: プロジェクトの複製
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-duplicate-project.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-duplicate-project
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bc9ec772fccfd69aeb8cbf467814e51bda4224279c745f16ce29e300be042c5e
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# プロジェクトの複製

API Designer でプロジェクトを複製できます。特定のプロジェクトのベースとなるプロジェクトを失うことなくそのプロジェクトに大幅な変更を加える必要がある場合は、プロジェクトを複製することをお勧めします。

元のプロジェクトにリストされている連動関係は、複製プロジェクトに保持されます。

## [](#開始する前に)開始する前に

- モッキングサービスが有効でないことを確認する。
- プロジェクトが参照のみモードでないことを確認する。

## [](#手順)手順

1. プロジェクトを開きます。
2. エディターの右上隅にある歯車アイコンをクリックします。
3. **\[Duplicate (複製)\]**​ を選択します。
4. 複製オブジェクトに名前を付け、​**\[Duplicate (複製)\]**​ をクリックします。

## [](#結果)結果

API Designer で、新しいブラウザータブが開き、新しいプロジェクトが表示されます。元のプロジェクトがテキストエディター内にある場合、複製プロジェクトはテキストエディターで開かれます。元のプロジェクトがビジュアルエディター内にある場合、複製プロジェクトはビジュアルエディターで開かれます。

元のプロジェクトがサブ分岐にあった場合、複製プロジェクトは同じサブ分岐に置かれます。

複製プロジェクトは Design Center のプロジェクトリストに含まれます。