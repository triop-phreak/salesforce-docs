---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 968d3e3d757c3b299103143c8dbd45a9afd2f3ccb79975ad2689f7e7cc19f8bd
title: Exchange にパブリッシュされたアセットのソースプロジェクトの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/design-center/design-view-source-from-exchange.md
canonical_url: https://docs.mulesoft.com/jp/design-center/design-view-source-from-exchange
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 26fa5362a5b56214ee7a3cba065157f54f67dd0607a55b24bf2156e86e1c61ca
description: MuleSoft Documentation Site
products:
  - Design Center
latest: true
---
# Exchange にパブリッシュされたアセットのソースプロジェクトの表示

アセットを Anypoint Exchange にパブリッシュした後、API Designer でソースファイルを表示できます。Exchange によって、ソースファイルが含まれる API Designer プロジェクトへの直接リンクが提供されます。

ZIP ファイル、または API Designer 外のその他のリソースを使用してプロジェクトを Exchange にパブリッシュした場合、表示できるのはそのプロジェクトのコンテンツのみです。ファイルを編集するには、ファイルのコンテンツに基づいて新しいプロジェクトを作成します。プロジェクトを Exchange にパブリッシュした後に API Designer から削除した場合、参照のみモードでのみ表示できます。

## [](#手順)手順

1. API 仕様またはフラグメントを Anypoint Exchange で開きます。
2. 表示する仕様またはフラグメントのバージョンの横にある ​**︙**​ ドロップダウンメニューをクリックします。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Exchange にパブリッシュされた仕様またはフラグメントの以前にパブリッシュされたバージョンは表示のみ可能です。編集はできません。</p>
</div>
</td>
</tr>
</tbody></table>
    
    または、アセットツールバーで ​**︙**​ をクリックして ​**\[View code (コードを表示)\]**​ を選択し、仕様またはフラグメントの最新バージョンを表示できます。
3. **\[View code in API Designer (API Designer でコードを表示)\]**​ を選択します。
    
    API Designer で仕様またはフラグメントが含まれるプロジェクトが参照のみビューで開きます。
4. プロジェクトでファイルを編集するには、​**\[Edit spec (仕様を編集)\]**​ をクリックします。
    
    このオプションは、プロジェクトに対する編集権限があり、プロジェクトが API Designer に存在する場合のみ使用できます。
    
    プロジェクトを Exchange にパブリッシュした後で編集すると、API Designer に新しいバージョンの編集を続行するか Exchange にパブリッシュしたバージョンを表示するかを選択できるオプションが表示されます。

## [](#関連情報)関連情報

- [API 仕様のパブリッシュ](https://docs.mulesoft.com/jp/design-center/design-publish)