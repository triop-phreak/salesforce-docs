---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c52b58b958f3cfdee1003ddb7cd3e5a768f3c6f365dc5e5732f5e5f18d93d2d
title: プールの構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a6843834b71661a610c03c9af6a7192f7dbe2d8ab412a761f02e7e362bca02c
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# プールの構成

このトピックでは、サイト管理者が Bridge クライアントのプールを構成および管理する方法について説明します。プールを使用すると、サイト全体のクライアントが、プライベート ネットワーク データに接続するデータ ソースまたは仮想接続のデータの鮮度に関するタスクを負荷分散できます。

プールの目的は、アクセスがプライベート ネットワーク内のドメインに限定されているプール内の利用可能なクライアントにデータの鮮度に関するタスクを分散 (または負荷分散) することです。プールをドメインにマッピングして、プライベート ネットワーク内の保護されたドメインへのアクセスを制限することにより、特定のデータを最新の状態に保ち、セキュリティを維持することにプールを特化させることができます。プールはルーティング ルールを介してドメインに割り当てられます。これにより、プールを専用に割り当てて特定のデータを最新の状態に保ったり、プライベート ネットワーク内の保護されたドメインへのアクセスを制限することでセキュリティを維持したりすることができます。

Tableau Cloud は、プール内の利用可能なクライアントにタスクをランダムに分散します。クライアントの接続が動作の途中で切断された場合、進行中のタスクは失敗します。ただし、ライブ クエリは手動による介入を必要とせず、プール内の別のクライアントですぐに再試行されます。

データの鮮度に関するタスクを実行するプール内のクライアントはランダムに選択されますが、何らかの理由でクライアントがタスクを実行できなくなった場合、タスクは自動的にそのプール内の別の利用可能なクライアントに再ルーティングされ、処理されます。このクライアントのプールをサポートまたは管理するために、サイト管理者またはユーザーが他の介入を行う必要はありません。

プールは、1 つまたは複数のプライベート ネットワーク上のデータに接続するデータ ソースまたは仮想接続を最新の状態に保つために最適化されます。プールのサポートは、Bridge (レガシー) スケジュールを使用するデータ ソースには拡張されません。

一般に、プールは次のような状況に対して最適化されます。

- **Bridge が重要なサービスとして使用されている。**クライアントが使用不可になっても、組織の環境でライブ クエリのサポートとスケジュールされた更新のサポートを使用する必要がある場合。
- **クライアントが最大容量である。**既存のサイトへのトラフィックが現在のクライアントの容量を超過している場合。
- **Tableau Cloud が管理するファイルベースのデータ ソースのスケジュールがある。**Bridge クライアント バージョン 2021.4.3 以降、Bridge プールでファイルベースのデータ ソースの Bridge 更新スケジュールが有効になりました。
- **複数のプライベート ネットワークでデータを最新の状態に保つ。**
- **仮想接続。**(データ管理 が必要) プライベート ネットワーク データに接続された仮想接続のデータを更新するには、Bridge が必要です。仮想接続の詳細については、[仮想接続とデータ ポリシーについて](https://help.tableau.com/current/online/ja-jp/dm_vconn_overview.htm)を参照してください。

### プールを構成する前に

サイトのクライアント プールを構成する前に、次の点を確認します。

- クライアントがインストールされ、実行されている必要がある。ソフトウェアとハードウェアの詳細については、「[Bridge の展開計画](https://help.tableau.com/current/online/ja-jp/to_bridge_scale.htm#system)」を参照してください。
- クライアントはサービスとして実行するように構成されている。詳細については、[アプリケーション モード対サービス モード](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm#mode)を参照してください。
- クライアントで認証されているユーザーは Tableau Cloud サイト管理者です。Bridge の展開の詳細については、[Bridge の展開計画](https://help.tableau.com/current/online/ja-jp/to_bridge_scale.htm)を参照してください。
- 仮想接続を最新の状態に保つには、プール内のすべてのクライアントが Bridge 2021.4 (またはそれ以降) を実行していることを確認する。
- ファイルベースのデータ ソースの負荷を分散するには、次のことを確認してください。
    - プール内のすべてのクライアントが Bridge 2021.4.3 (またはそれ以降) を実行しています。
    - ファイル データへの参照には、サーバー名またはホスト名を含む完全な UNC パスを使用する必要があります。詳細については、「[Bridge クライアントについて](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm)」を参照してください。
    - ファイルベースのデータ ソースは抽出のみです。

#### ユーザー ロールに関する注意点

プールされたクライアントを構成および保守できるのは、サイト管理者、またはサイト管理者ロールあるいはサイト管理者 Creator ロールを持つユーザーのみです。クライアントに対して認証されたユーザーのタイプに関係なく、サイト管理者のみが新しいプールを追加したり、プールにクライアントを追加したり、プールからクライアントを削除したり、プール内のクライアントを監視したりできます。

#### 更新ジョブに関する注意事項

\[ジョブ\] ページには、完了したジョブ、進行中のジョブ、保留中のジョブ、キャンセルされたジョブ、Bridge 更新スケジュールを使用する一時停止中のすべての Bridge 更新ジョブが表示されます。これには、ファイルベースおよび非ファイルベースのデータ ソースの更新が含まれます。詳細については、「[Bridge の更新ジョブについて](https://help.tableau.com/current/online/ja-jp/server_backgrounder_job_management.htm#bridge)」を参照してください。Bridge アクティビティを監視するさまざまな方法については、「[データの鮮度に関連するタスクの監視](https://help.tableau.com/current/online/ja-jp/to_bridge_manage.htm#monitor)」を参照してください。

### ステップ 1: クライアントがサイトに接続できることを確認する

Bridge がサイトと連携するためには、クライアントをサイトで認証できるようにする必要があります。

1. サイト管理者の認証資格情報を使用して Tableau Cloud にサインインし、\[設定\] ページに移動します。
2. **\[認証\]** タブをクリックし、\[接続済みクライアント\] の見出しの下で **\[クライアントにこの Tableau Cloud サイトへの自動接続を許可する\]** チェック ボックスが選択されていることを確認します。このチェック ボックスの詳細については、[接続されているクライアントからサイトにアクセス](https://help.tableau.com/current/online/ja-jp/to_connected_clients.htm)を参照してください。
    
    **注:** この接続されたクライアントのオプションが有効になっている場合、Tableau 認証で多要素認証をサポートできる必要があります。接続されたクライアントがサイトで無効になっている場合、Bridge では、Tableau のユーザー名とパスワードの認証のみがサポートされます。

### ステップ 2: プールを構成する

プール (Bridge クライアント 2021.4 以降が必要) は、ライブ クエリをルーティングし、更新ジョブを適切なプライベート ネットワークに抽出するのに役立ちます。プールを使用して、複数のプライベート ネットワークに分散されたデータにアクセスし、ファイルベースのデータ ソースの抽出更新を有効にしたり、仮想接続のデータの鮮度に関するタスクをサポートしたりします。

1. \[Bridge\] タブの \[Pooling (プール)\] で、\[新しいプールを追加\] ボタンをクリックします。
2. ダイアログ ボックスで、\[プール\] テキスト ボックスに新しいプール名を入力し、\[保存\] をクリックします。

パブリッシュ プロセスの一環として、少なくとも 1 つのプールを構成すると、Tableau Cloud は、特定のデータ ソースまたは仮想接続を Bridge およびクライアント プールに自動的に関連付けます。

### ステップ 3: プールのルーティング ルールを設定する

ルーティング ルールは、プライベート ネットワークのドメイン (または IP アドレス) と、必要に応じて 1 つ以上のプロジェクトに対して、ライブ クエリと抽出更新をどのプールが処理すべきかを Tableau Cloud に指示します。これらのルールは、Tableau Cloud のサイトの **\[設定\] > \[ルーティング ルール\]** で管理します。設定手順の詳細については、[「ルーティング ルールの管理」](https://help.tableau.com/current/online/ja-jp/routing_rules.htm)を参照してください。

組織内のプールとルーティング ルールの合計数は 100 を超えることはできません。

#### ルーティング基準

ルーティングの決定は、ホスト名または IP アドレス、およびルーティング ルールを使用する場合はデータ ソースまたは仮想接続を含むプロジェクトに基づいて厳密に行われます。接続文字列や個々の接続パラメーターは評価されず、ルーティングに使用されません。

#### ルール タイプ

- **\[許可\]**: 一致するプライベート ネットワークのトラフィックを、指定された名前付きプールにマッピングします。
- **\[ブロック\]**: 指定されたドメインへの Bridge 接続をサイト全体でブロックします。\[ブロック\] ルールにはプールが割り当てられず、サイト全体に適用されます (特定のプロジェクトのみでドメインをブロックすることはできません)。

#### プール間で共有されるドメイン

プロジェクトのスコープがない場合、ドメインは 1 つのプールにのみマッピングされます。ルーティング ルールを使用すると、各ルールで重複なくプロジェクトのセットがドメインと関連付けられている限り、同じドメインを複数のプールで共有できます。

例: 同じドメインを異なるプールにルーティングする

複数のプロジェクトで、専用クライアント リソースを使用して、同じ参照元のホストにアクセスする必要がある場合:

- ルール 1: ホスト `database.myco.lan` + プロジェクト A → プール A にルーティング
- ルール 2: ホスト `database.myco.lan` + プロジェクト B → プール B にルーティング

各ルールは、このホスト ドメインを別々のプロジェクトに関連付けています。これにより、両方のプールは競合することなくこのドメインを共有できます。

#### ドメインと IP の仕様の管理

ルーティング ルールを設定するときは、データ ソース接続または仮想接続で使用されるサーバー名または IP アドレスを指定します。

- **正確なドメイン名**: FQDN または PQDN のいずれかになります (例: mssql.myco.lan、fitness-challenge)。ポート番号は許可されていません。
- **ワイルドカード**: サブドメインを対象にするには、先頭にワイルドカードを使用して、その直後にピリオドを使用します (例: \*.myco.lan)。
- **正確な IPv4 アドレス**: IPv4 の文字列アドレス (例: 192.168.0.50)。IPv6 アドレスはサポートされていません。
- **サブネット範囲**: CIDR 表記を使用して IP 範囲を定義します (例: 10.0.0.0/16)。

注: ルーティング ルールでは `*.tableau.com` を使用しないでください。ドメイン `*.online.tableau.com` は、アウトバウンド接続のプロキシ フィルタリングに使用されます。

#### ルーティング ルールの構文とガイドライン

Bridge トラフィックをルーティングまたは制限する、ドメインとプロジェクトを指定するときは、次のルールを使用します。

- プールとルーティング ルールの合計数は 100 を超えることはできません。
- ドメインとプロジェクトの組み合わせは、すべて一意である必要があります。重複した組み合わせは保存できません。
- 指定されたドメインまたは IP は、割り当てられたプール内のすべての Bridge クライアントからアクセスできる必要があります。
- プロジェクト ベースのルーティングでは、パブリッシュされたデータ ソースまたは仮想接続を含むプロジェクトが評価の対象となり、そのプロジェクトを使用するワークブックやフローは評価の対象となりません。Web で作成されたコンテンツは、ドメインでのみ評価されます。
- \[許可\] ルールを作成するには、事前に少なくとも 1 つの名前付きプールが存在している必要があります。\[既定のプール\] も後方互換性のために使用できますが、名前付きプールが推奨されます。
- オプションで先頭にワイルドカード (\*) を付けるとすべてのサブドメインが含まれます。直後にピリオドを付ける必要があります (`*.myco.com`)。
- ポート番号は含めないでください。正確なドメイン名は FQDN または PQDN のいずれかになります。
- ドメインのエントリには、英数字 (`A–Z, a–z, 0–9`) と一般的な記号 (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`) を使用できます。

**注:** ルーティング ルールでは `*.tableau.com` を使用しないでください。ドメイン `*.online.tableau.com` は、アウトバウンド接続のプロキシ フィルタリングに使用されます。

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;">
                    <col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">シナリオ</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">説明</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">例</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">厳密なドメイン名</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FQDN または PQDN のいずれかになります。ポート番号は許可されていません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><code>myco.com</code>
                                </p>
                                <p><code>

marketing.myco.com</code>
                                </p>
                                <p><code>oracle.myco.com</code>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ドメイン名の範囲</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">オプションで先頭にワイルドカード (*) を付けて、すべてのサブドメインを含めます。* の直後にピリオドを付ける必要があります。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">正確な IPv4 アドレス</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">IPv4 リテラルを使用します (省略形は許可されていません)。IPv6 アドレスは許可されていません。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;">
                                <p><code>255.255.0.1</code>
                                </p>
                                <p><code>


192.168.0.0</code>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">IPv4 アドレスの範囲</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIDR 表記のサブネット マスクを使用して、IPv4 アドレスの範囲を含めます。</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ブロック ルール</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">サイト全体で拒否されます。一致するホストへの Bridge 接続をプールに関係なくサイト全体でブロックします。プールの割り当ては行われません。</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (ブロック)</td>
                        </tr>
                    </tbody>
                </table>

#### ルーティング ルールの例

**例 1: データベースのデータ**

Bridge で、次の操作を行うとします。

- `data.lan` および `sqlserver.myco.lan.` にあるデータに対してデータの更新タスクを実行します。
- `oracle.myco.lan` にあるデータに対しては、データの更新タスクを実行しないようにします。

Bridge がこのシナリオをサポートできるようにするには、サイトの **\[設定\] > \[ルーティング ルール\]** で次のルールを設定します。

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ドメイン</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">ルール タイプ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">プール</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">プロジェクト</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">結果</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">許可</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">プール A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">すべて</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>data.lan</code> のデータを更新します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">許可</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">プール B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">すべて</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>sqlserver.myco.lan</code> のデータを更新します。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ブロック</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(なし - サイト全体)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">すべて</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>*.myco.lan</code> (<code> oracle.myco.lan</code> を含む) に対してデータの更新タスクをサイト全体でブロックしますが、<code>sqlserver.myco.lan</code> は明示的な許可ルールによってブロックが解除されたままになります。</td></tr></tbody></table>

**例 2: ファイルのデータ**

ファイル データ (`\\fileserv.myco.lan\Shared\employees.csv`) があるとします。このファイル共有への Bridge アクセスを有効にするには、次のいずれかのドメイン パターンを使用して、ターゲットのプールに割り当てられた \[許可\] ルールを作成します。

- オプション 1: `*.lan`
- オプション 2: `*.myco.lan`
- オプション 3: `fileserv.myco.lan`

注: ホスト マシンで共有フォルダーへのネットワーク アクセスが許可されている必要があり、参照にはフル UNC パスを使用する必要があり、ファイル ベースのデータ ソースでは抽出更新のみをサポートしている必要があります。

### ステップ 4: クライアントをプールに追加する

以下の手順に従って、まだプールに割り当てられていないクライアントを割り当てます。

**注:** すべてのデータの鮮度に関するタスクをサポートするには、プール内のクライアントが Bridge 2021.4 (またはそれ以降) を実行していることを確認します。

1. \[Bridge\] タブの **\[割り当てられていないクライアント\]** テーブルで、プールに割り当てるクライアントに移動し、\[割り当て\] をクリックします。
2. \[プール\] ドロップダウン メニューで、クライアントに関連付けるプールを選択します。
3. プールに割り当てる未割当の各クライアントに対して、ステップ 2 を繰り返します。

## プールのトラブルシューティング

**以下のいずれかのエラーが発生すると、Bridge の更新ジョブは失敗します。**

以下のエラーは、\[ジョブ\] ページと \[抽出以外のバックグラウンド タスク\] 管理ビューで確認できます。

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    この問題は、既定のプールに特有のもので、次のいずれかの理由で発生する場合があります。 
    
    - データ ソースのサーバー アドレスまたは IP アドレスが有効なルーティング ルールと一致しない場合。その結果、クライアントが割り当てられていない可能性がある既定のプールに更新ジョブがルーティングされてしまいます。データ ソースのドメインとプロジェクトに対して \[許可\] ルーティング ルールが存在し、そのルールが有効なプールを指定していることを確認してください。
    - 既定のプールにクライアントがない場合。この問題を解決するには、少なくとも 1 つの Bridge 2020.2 (またはそれ以降) のクライアントを既定のプールに追加します。詳細については、[ステップ 4: クライアントをプールに追加する](#step4)を参照してください。
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    この問題は、名前が付いているプールにクライアントがない場合に発生する可能性があります。この問題を解決するには、少なくとも 1 つの Bridge 2021.4 (またはそれ以降) のクライアントを名前が付いているプールに追加します。詳細については、「[ステップ 4: クライアントをプールに追加する](#step4)」を参照してください。
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    この問題は、プール内に少なくとも 1 つの Bridge 2020.2 (またはそれ以降) のクライアントがないときに、更新ジョブを実行しようとした場合に発生する可能性があります。この問題を解決するには、少なくとも 1 つの Bridge 2020.2 (またはそれ以降) のクライアントをプールに追加します。詳細については、[ステップ 3: プールのルーティング ルールを設定する](#step3)を参照してください。
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    この問題は、データの鮮度に関連するタスクを実行するときに、プール内のクライアントが使用できない場合に発生する可能性があります。詳細については、上記の[プールの構成](#status)セクションを参照してください。
- クライアントで発生する "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" または "errorMessage: Maximum concurrency reached"
    
    この問題は、特定の時間に実行されている更新ジョブの数がクライアントのプールの容量を超えた場合に発生する可能性があります。この問題を解決するには、次のいずれかを実行できます。 
    
    - プールにクライアントを追加します。詳細については、[ステップ 4: クライアントをプールに追加する](#step4)を参照してください。
    - 各クライアントの**接続プール**設定で、プールのサイズを大きくします。詳細については、[Bridge クライアントの設定の変更](https://help.tableau.com/current/online/ja-jp/to_sync_change_computer_site.htm#poolcapacity)を参照してください。
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Tableau 2021.4 以降、この問題は、データの鮮度に関するタスクを実行するためにプール内のクライアントを Bridge 2021.4 (またはそれ以降) にアップグレードする必要がある場合に発生する可能性があります。クライアントのアップグレードに関する詳細については、[Bridge のインストール](https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm#upgrade-bridge)を参照してください。
- **ルーティング ルールの重複エラーまたはプロジェクトが一致しないエラー**
    
    クエリがルーティングに失敗するか、エラーが発生した場合:
    
    - **重複ルール**: まったく同じドメインとプロジェクトを組み合わせた重複ルールが存在しないことを確認します。
    - **プロジェクトの一致**: データ ソースまたは仮想接続がルールで指定されたプロジェクト内にあることを確認します。コンテンツが別のプロジェクトに移動された場合は、それに応じてルールを更新してください。
    
    トラブルシューティングのガイダンスの詳細については、[「ルーティング ルールの管理」](https://help.tableau.com/current/online/ja-jp/routing_rules.htm)を参照してください。

**Bridge クライアントがサインアウト中です**

この問題は、同じ Windows サービス アカウントで多数のクライアントを展開する場合に発生する可能性があります。1 つの Windows サービス アカウントで実行されているクライアントが 10 個を超えている場合、アカウントのセキュリティ対策によってクライアントがログアウトされる可能性があります。詳細については、「[Windows サービス アカウント](https://help.tableau.com/current/online/ja-jp/to_bridge_scale.htm#windows)」を参照してください。

**その他の潜在的なプーリングに関する問題**

プーリングに関連する問題を診断する場合は、Bridge クライアントのマシン上で、クライアントの次のログ ファイルを確認することを検討してください。_tabbridgeclijob\_<process\_id>_、_jprotocolserver\_<process\_id>_、_stdout\_jprotocolserver\_<process\_id>_詳細については、[Bridge クライアントの設定の変更](https://help.tableau.com/current/online/ja-jp/to_sync_change_computer_site.htm#log-config)を参照してください。

**新しいプールを追加するとエラー「内部システムエラーが発生しました」が発生する**

プールとルーティング ルールの合計数が 100 の制限を超える場合に発生します。