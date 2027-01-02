---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 694b9e783282bf61980c3dafc7e1249592aecd263632be16d3e38b24f4803342
title: 外部組織アクセス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/access-management/external-organization-access.md
canonical_url: https://docs.mulesoft.com/jp/access-management/external-organization-access
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 14ac9a2a8b5ca8d8649a5c8a46db30ba24aa0184d7b5098c2dcd7d250021f167
description: MuleSoft Documentation Site
products:
  - アクセス管理
latest: true
---
# 外部組織アクセス

外部アクセス機能により、別の組織が Anypoint Platform でコラボレーションできます。たとえば、組織は Anypoint Exchange の API 仕様、コネクタ、その他のアセットを公開せずに相互に共有できます。

管理者は、アクセス管理で信頼済み組織のリストを維持することで、ユーザーがコラボレーションできる組織を制御します。このリストへのエントリの追加は、他の組織とそのユーザーを信頼し、自分の組織のユーザーが他の組織に権限を付与したり、他の組織から権限を付与されたりできることを意味します。

権限を付与するには、両方の組織が同じコントロールプレーンに存在していて、組織間に信頼が確立されている必要があります。組織 A のユーザーが組織 B のユーザーと共有するには、組織 A で組織 B が信頼済み組織としてリストに追加され、組織 B でも同様に組織 A がリストに追加されている必要があります。 組織 A か組織 B のいずれかが他方を削除すると、すべての共有権限が無効になります。

組織間で共有される権限は、組織レベルで付与されます。たとえば、組織 A が組織 B にアセットの参照権限を付与すると、組織 B のすべてのユーザーにその権限が付与されます。 組織 A は、組織 B のユーザー、サブ組織、内部レイアウトに関する情報を受け取りません。

## [](#新しい信頼済み組織の追加)新しい信頼済み組織の追加

外部アクセス設定に新しい組織を追加すると、信頼関係の半分が確立されます。他の組織の設定に自分の組織が追加された後に、両方の組織が相互に権限を共有できるようになります。

設定に組織を追加するには、その Anypoint ​[ドメイン](https://docs.mulesoft.com/jp/access-management/organization#manage-root-organization-settings)​を把握している必要があります。ドメインは、Anypoint Platform 組織を一意に識別する、人間が読み取り可能な名前です。他の組織の管理者にドメインは何かを尋ね、引き換えにその組織がリストに自分のドメインを追加できるように、自分のドメインをその組織と共有する準備をします。 \[Access Management (アクセス管理)\] の ​**\[External Access (外部アクセス)\]**​ ページで、自分の組織の一意のドメイン名を参照できます。

外部組織を信頼済み組織のリストに追加する手順は、次のとおりです。

1. **\[Access Management (アクセス管理)\]**​ ホームページから、​**\[External Access (外部アクセス)\]**​ タブをクリックします。
2. **\[External Access (外部アクセス)\]**​ ページで、​**\[Add organization (組織を追加)\]**​ をクリックします。
3. 権限を共有する組織の一意のドメイン名を入力します。
4. **\[Add (追加)\]**​ をクリックします。

## [](#信頼済み組織の削除)信頼済み組織の削除

外部アクセス設定から信頼済み組織を削除すると、両方の組織は共有されている既存のすべての権限を失います。さらに、信頼関係が再確立されるまで、新しい権限を付与することはできません。

信頼済み組織のリストから信頼済み組織を削除する手順は、次のとおりです。

1. **\[Access Management (アクセス管理)\]**​ ホームページから、​**\[External Access (外部アクセス)\]**​ タブをクリックします。
2. **\[External Access (外部アクセス)\]**​ ページで、削除する組織の名前の横にある ​**\[…\]**​ を選択します。
3. **\[Remove organization (組織を削除)\]**​ をクリックします。
4. **\[Yes, remove (はい、削除します)\]**​ をクリックします。