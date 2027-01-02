---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab3627ac3d4bab16a4cb4eb2226885a36a7908d23288bf5991733f5cdf42ef35
title: 監視の削除
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-delete-monitor.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-delete-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e85b174857d4f08fd2e0d34af5b8dd6c3c98e5fdc7f8ec13ac393d20400d5aa
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# 監視の削除

不要な監視は簡単に削除できますが、保持していてもコストはかかりません。

## [](#始める前に)始める前に

\[Access Management (アクセス管理)\] で、自分のユーザー ID に次の権限セットがあることを確認します。

- **\[Exchange\] > \[Exchange Administrator (Exchange 管理者)\]**

[「権限を管理する」](https://docs.mulesoft.com/jp/access-management/managing-permissions)​を参照してください。

## [](#監視の削除)監視の削除

ホームページまたはその詳細ページから監視を削除します。

ホームページから監視を削除する手順は、次のとおりです。

1. 削除するテストにマウスポインターを置きます。
2. **\[Delete (削除)\]**​ (​![afm ui trash button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-trash-button.png)​) をクリックします。
3. **\[Delete Monitor (監視を削除)\]**​ ダイアログで、​**\[Delete (削除)\]**​ をクリックします。

その詳細ページから監視を削除する手順は、次のとおりです。

1. 削除する監視を選択します。
2. 監視をクリックします。
3. **\[More (その他)\]**​ (​![afm ui more button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-more-button.png)​) > ​**\[Delete Monitor (監視を削除)\]**​ をクリックします。
4. **\[Delete Monitor (監視を削除)\]**​ ダイアログで、​**\[Delete (削除)\]**​ をクリックします。
    
    監視とそのスケジュールが削除されます。スケジュールにプロビジョニングされているワーカーも削除され、それらがコンシュームしていたリソースは他のワーカーが使用できるようになります。