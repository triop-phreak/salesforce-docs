---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e4ba8dc2483b46d7d9db40fdb40a2feba190192e403f5ebc2f0d67a71df4e17
title: 一貫性のないプロセス ステータスのトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/trouble_inconsistent_process_status.md
canonical_url: https://help.tableau.com/current/server/ja-jp/trouble_inconsistent_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 261eaa684c9077453ee8efcd21be02dcf2dddbcb5d81c0ff545c54170e4ab2ff
description: Troubleshoot inconsistent process status caused by network interfaces.
---
[メイン コンテンツに進む](#main-content)

# 一貫性のないプロセス ステータスのトラブルシューティング

**免責条項:** このトピックには、サードパーティー製品に関する情報が含まれています。この情報は、製品を推奨することを意図して含まれているわけではなく、お客様の便宜上記載されています。サードパーティ コンテンツが正確で最新のものであるように確認する最善の努力を払っていますが、ここに参照される情報は、サードパーティ製品の変更に伴い、予告なしに変わる場合があることにご注意ください。

Tableau Server プロセス ステータスの問題を解決するための提案に従ってください。ステータス ページに表示されるプロセス ステータスに基づいた追加のトラブルシューティングの手順については、[サーバー プロセスのトラブルシューティング](https://help.tableau.com/current/server/ja-jp/service_status_troubleshoot.htm)を参照してください。

## 問題

Tableau Server に複数のネットワーク カードが構成されている場合、\[ステータス\] ページに一貫性のない、または不正確なプロセス ステータスがレポートされることがあります。このような潜在する一貫性のなさ、および不正確さから、アラートや通知などの他の機能が信頼できなくなる場合があります。

## 環境

- Tableau Server 2021.2 以降
- 複数のネットワーク インターフェイス カード (NIC) を持つ Tableau Server コンピューター

## 解決策

この問題を解決するには、2 番目の NIC を無効にするか、次の手順に従ってコンピューター上の各 NIC にメトリクスを割り当てます。

**注:** DNS を更新したり、etc\\hosts ファイル内のローカル ルーティングを使用して優先 IP アドレスを参照したりしても、以下のステップを実行しなければこの問題は解決しません。詳細については、「[複数のネットワーク インターフェイス (NIC) 環境で "No Tableau Server user found" (Tableau Server ユーザーが見つかりません) および "DataServiceFailure" エラーが断続的に発生する](https://kb.tableau.com/articles/issue/error-no-tableau-server-user-found-and-dataservicefailure-occur-intermittently-in-multiple-network-interfaces-nics-environment?lang=ja-jp)」を参照してください。

### 各ネットワーク インターフェイスへのメトリクスの割り当て

メトリクスは、ネットワーク インターフェイスを使用する「コスト」を示す方法です。メトリクスが高いほど、使用するのが高額となります。Windows の既定では、自動メトリクスは有効になっていますが、手動で各ネットワーク インターフェイスにメトリクスを割り当て、どのネットワーク インターフェイスが優先されるかを示すことができます。メトリクス値が低いほど、インターフェイスは優先されます。

ネットワーク インターフェイスに手動でメトリクスを構成するには:

1. \[コントロール パネル\] で \[ネットワークとインターネット\] をクリックします。
2. \[ネットワークと共有センター\] をクリックします。
3. \[アダプターの設定の変更\] をクリックします。
4. ネットワーク インターフェイスを右クリックして、\[プロパティ\] をクリックします。
5. \[インターネット プロトコル バージョン 4 (TCP/IPv4)\] を選択して \[プロパティ\] をクリックします。
6. \[全般\] タブで \[詳細設定\] をクリックします。
7. \[IP 設定\] タブで \[自動メトリクス\] をクリアし、\[インターフェイス メトリクス\] ボックスに必要なメトリクスを入力します。
    
    メトリクスはインターフェイスを使用するコストを示すため、優先するインターフェイスにはコンピューター上のその他のインターフェイスより低い値を割り当てます。

その他のインターフェイスについてもプロセスを繰り返し、優先度に基づいてメトリクスを指定します。Tableau Server が使用するインターフェイスを優先インターフェイスとし、最低のメトリクス値にする必要があります。たとえば、優先ネットワーク インターフェイスにメトリクス 5 を割り当て、セカンダリ インターフェイスには値 10 を割り当てます。

**免責条項:** 外部 Web サイトへのリンクが正確かつ最新で関連性が高いものであるように確保するために極力努めていますが、Tableau では外部プロバイダーによって維持されているページの正確性または新鮮度について責任は負いかねます。コンテンツに関する質問の答えを求める場合、外部サイトにお問い合わせください。

Windows と IP ルートのメトリクス機能の使用方法の詳細については、次の Microsoft ドキュメントを参照してください。

- [https://support.microsoft.com/ja-jp/kb/299540](https://support.microsoft.com/ja-jp/kb/299540)
- [https://technet.microsoft.com/ja-jp/library/cc771274.aspx](https://technet.microsoft.com/ja-jp/library/cc771274.aspx)