---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e82668349a294b56a2b23e2a83e9fff26a01dd725e421b656daf8ae761c3c262
title: コンプライアンス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/blueprint/bp_compliance.md
canonical_url: https://help.tableau.com/current/blueprint/ja-jp/bp_compliance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56109670f55264c9f530c2c3b9e041260518ac51eaba2c5fa7de2ae21e631f91
description: Blueprint guidance on defining and auditing compliance with internal policies and external regulations.
---
[メイン コンテンツに進む](#main-content)

# コンプライアンス

> [!TIP]
> 
> このコンテンツは、Tableau Blueprint の一部です。Tableau Blueprint は、組織がデータの活用方法を拡大および改善して、影響力を強化できるよう支援する成熟したフレームワークです。使用を開始する前に、まず[評価](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment)を受けてください。

コンプライアンスでは、ユーザーが社内のポリシーや手順、そして該当する場合は外部規制にどの程度従っているかを評価します。以下に、策定すべき (またはすでに導入されている可能性がある) ポリシーの例を挙げます。

1. ユーザー名とパスワードで、サービスアカウントまたは個人アカウントが使われているか? (毎週)
2. 埋め込みパスワードは、データアクセスのパーミッションを昇格しているか? (毎週)
3. Tableau のデータソースやダッシュボードのレベルで行レベルのセキュリティを導入する場合、ユーザーパーミッションで適切な措置が取られているか? たとえば、変更/ダウンロードを誰が行え誰が行えないか、行レベルのセキュリティをデータベースレベルにプッシュすることはできるか?
4. ビジュアルスタイルガイドは順守されているか? (色、ブランディング、ビジュアライゼーションの種類など)