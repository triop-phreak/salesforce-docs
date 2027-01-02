---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 359f889bccff114655980296df50eb5154ca85adac1a297ef62c53773c12b72d
title: スケジュールの削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-delete-schedule.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-delete-schedule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b79dd5a74f834e10c3de334268b9515f03cdb814973fccf0b9dec85f9f892eb8
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# スケジュールの削除

次のいずれかの理由でスケジュールを削除することがあります。

- 公開 API のエンドポイントのテストが完了し、別の公開 API のエクスポートをテストするためにリソースを解放する。
- 非公開 API のエンドポイントのテストを完了する。
- 複数のスケジュールで同じテストが実行されていて、いずれかのスケジュールを必要なくなった。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>スケジュールを削除することを確認します。削除を確認する機会はありません。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#始める前に)始める前に

- スケジュールを削除するには、\[Access Management (アクセス管理)\] で、次の権限セットが必要です。
    
    - **\[Exchange\] > \[Exchange Administrator (Exchange 管理者)\]**
- 非公開の場所を削除するには、\[Access Management (アクセス管理)\] で、次の権限セットが必要です。
    
    - **\[Runtime Manager\] > \[Delete Applications (アプリケーションの削除)\]**

組織の Anypoint Platform 管理者が権限を付与します。​[「権限を管理する」](https://docs.mulesoft.com/jp/access-management/managing-permissions)​を参照してください。

## [](#スケジュールの削除)スケジュールの削除

Anypoint の機能監視には、スケジュールを削除するための方法が 2 つあります。

監視の ​**\[Schedules (スケジュール)\]**​ テーブルからスケジュールを削除する手順は、次のとおりです。

1. 削除するスケジュールを含む監視を選択します。
2. テーブル内で該当するスケジュールを探し、​**\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) > ​**\[Delete Schedule (スケジュールを削除)\]**​ をクリックします。

特定の場所を使用するスケジュールのテーブルからスケジュールを削除する手順は、次のとおりです。

1. ホームページで ​**\[Locations Manager (ロケーションマネージャー)\]**​ を開き、場所のリストを表示します。
2. スケジュールを削除する場所を選択します。
3. テーブル内で該当するスケジュールを探し、​**\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) > ​**\[Delete Schedule (スケジュールを削除)\]**​ をクリックします。
    
    - 削除したスケジュールが特定のテストを実行していた唯一のスケジュールであった場合、そのテストのワーカーは存在しなくなります。
    - そのスケジュールが非公開の場所を使用していた唯一のスケジュールであった場合、その非公開の場所を削除できます。

## [](#関連情報)関連情報

- [スケジュールの追加](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-add-schedule)
- [権限の管理](https://docs.mulesoft.com/jp/access-management/managing-permissions)