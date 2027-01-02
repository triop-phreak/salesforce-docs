---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f918e038b20b52672295c71557d297a5bd9a3f2daf506cdf4f0bcca03b0bdac2
title: プライベート接続
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/ja-jp/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4592ace1cc666a38e0839e19e68b9e5a36d3669f7945a11b60c1f8f78e39392
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# プライベート接続

プライベート接続は AWS PrivateLink を使用して、ネットワーク環境と Tableau Cloud の間に安全でプライベートな専用接続を提供します。トラフィックを完全にプライベート アドレス空間経由でルーティングすることにより、データがパブリック インターネットを通過することはありません。このネットワーク分離により、GDPR、HIPAA、CCPA などの厳格なセキュリティ ポリシーやコンプライアンス規制に適合することができます。

## アウトバウンド プライベート接続

アウトバウンド プライベート接続を使用すると、クラウドでホストされているデータ プロバイダーに Tableau Cloud から安全に接続できます。データ トラフィックがプライベート ネットワーク内に制限され、Tableau Bridge などの他のツールが不要になることで、アーキテクチャを簡素化できます。接続が確立されると、Creator は標準のデータベース接続とまったく同じように、専用の接続アドレスを使用するだけで済みます。

詳細については、[「アウトバウンド プライベート接続」](https://help.tableau.com/current/online/ja-jp/private_connect_setup_overview.htm)を参照してください。

## インバウンド プライベート接続

インバウンド プライベート接続を使用すると、組織のネットワークから Tableau Cloud に送られるトラフィックを保護できます。Web ブラウザー アクセス、Tableau Desktop パブリッシュ、Tableau Bridge 接続、API 呼び出しなどの、プライベート接続を介した標準の操作をサポートします。これにより、分析データ、ユーザー セッション、ログイン ページをパブリックの Web から完全に分離できます。

詳細については、[「インバウンド プライベート接続」](https://help.tableau.com/current/online/ja-jp/private_connect_inbound.htm)を参照してください。

## このセクションの他の記事