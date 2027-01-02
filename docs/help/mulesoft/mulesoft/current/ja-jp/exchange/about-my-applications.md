---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da3d0d3ac627131a92ea66b32f72602e766729ec647ccbf957b74d978eda8e0d
title: My Applications (マイアプリケーション)
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/about-my-applications.md
canonical_url: https://docs.mulesoft.com/jp/exchange/about-my-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ff2d82473cde4c215953d2ba097978bf3f7a2b005c815bc2217b29190684d3bf
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# My Applications (マイアプリケーション)

アセットの Exchange 詳細ビューの ​**\[My Applications (マイアプリケーション)\]**​ 領域には、API または API グループとのコントラクトを保持するアプリケーションがリストされます。

![ex2 my applications](/mulesoft/current/ja-jp/exchange/_images/ex2-my-applications.png)

各クライアントアプリケーションには、クライアント ID、クライアントシークレット、説明、URL、リダイレクト URI、許可種別、および使用状況ダッシュボードがあります。

使用状況の情報により、検証期間を設定できます。指定しない場合、範囲は過去 8 日間になります。使用状況には、API への合計要求数、平均レイテンシー、およびエラー率がリストされるほか、合計要求数、HTTP 状況コード別の要求数、およびエラー率のグラフが表示されます。

**\[My Applications (マイアプリケーション)\]**​ 内のアプリケーションは、Anypoint Platform の API Manager を使用して登録されます。

クライアントアプリケーションを既存の API または API グループに登録するには、まずクライアントアプリケーションでアクセス権を要求する必要があります。要求が API または API グループオーナーにより承認されると、クライアントアプリケーションと API または API グループ間のコントラクトが作成され、クライアントアプリケーションが登録されます。

API または API グループにリンクするアプリケーションがない場合、​**\[Request Access (アクセス権の要求)\]**​ メニューでアプリケーションを作成できます。これで、​**\[Request Access (アクセス権の要求)\]**​ をクリックして、アプリケーションと API または API グループを接続できます。API および API グループによっては、サービスレベル契約 (SLA) を選択する必要があったり、契約条件に同意する必要があったりします。

API クライアント ID 適用ポリシーによって保護されている API および API グループでは、クライアントアプリケーションはクライアント ID とクライアントシークレット (省略可能) を提供する必要があります。クライアントアプリケーションが登録されると、クライアント ID とクライアントシークレットのログイン情報が自動的に作成されます。

API オーナーは、API Manager を使用して、API および API グループインスタンス用にこれまで作成されたすべての API コントラクトを表示できます。API コンシューマーは、Exchange の ​**\[My Applications (私のアプリケーション)\]**​ ページを使用して、API インスタンスまたは API グループインスタンスとそのコンシューマーのクライアントアプリケーション間で作成されたコントラクトを表示できます。

## [](#関連情報)関連情報

- [アクセス権の要求](https://docs.mulesoft.com/jp/exchange/to-request-access)