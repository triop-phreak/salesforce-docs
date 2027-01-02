---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ca57eca879edd2dd249f71d21ac7af074b3351a69cb70765d7a44a5f56061c8
title: プロジェクトの API 仕様の更新
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/sync-update-api-spec.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/sync-update-api-spec
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b59a243897dbee7a8bc82ab59cd6edc85bd25414005c97016faaeff40ee9e2b
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# プロジェクトの API 仕様の更新

API 仕様を連動関係としてインポートする場合、Studio プロジェクトで API 仕様のバージョンを更新できます。

API 仕様を更新する手順は、次のとおりです。

1. \[Package Explorer\] ビューで、更新する API 仕様が含まれる Mule プロジェクトを右クリックします。
2. **\[API Specs (API 仕様)\]**​ > 対象の API の名前 > ​**\[Update Version (バージョンを更新)\]**​ を選択します。
    
    仕様を更新したら、新しいバージョンに基づいてフローを再生成するかどうかを尋ねられます。
    
    更新した API のフローを手動で生成するには、API 仕様を更新した Mule プロジェクトを右クリックし、​**\[API Specs (API 仕様)\]**​ > 対象の API の名前 > ​**\[Generate Flows (フローを生成)\]**​ を選択します。

また、API 仕様プロジェクト管理ビューから Exchange にリンクされたプロジェクトの API 仕様を管理できます。これを行うには、上部のタスクバーにある ​**\[Manage Mule Project APIs (Mule プロジェクト API を管理)\]**​ アイコン (​![2%](/mulesoft/current/ja-jp/studio/7.x/_images/manage-project-api-icon.png)​) をクリックします。

![update api version](/mulesoft/current/ja-jp/studio/7.x/_images/update-api-version.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>青のドットは、API 仕様の新しいバージョンを利用できることを示します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><strong>[Update version (バージョンを更新)]</strong>​ をクリックすると、API 仕様の新しいバージョンに基づいてフローが再生成されます。</td></tr></tbody></table>