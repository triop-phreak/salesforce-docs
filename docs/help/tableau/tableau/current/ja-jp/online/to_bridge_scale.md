---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aad4af4e816d9a3dc1ecebee63dafdbbcadb72cd5a0ddc17a7cbdc2ec475544b
title: Bridge の展開計画
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26b808be98a290683c2bb1d75af1cfb50425f5608d0cb0e0b42392228372bbc0
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Bridge の展開計画

サイト管理者として Tableau Bridge を初めて設定する場合やアップグレードする場合、組織に合わせて Bridge を最適化する上で、一連の推奨事項、ベスト プラクティス、従うべき計画タスクがあります。

Bridge の概要については、[Bridge を使用してデータを最新に保つ](https://help.tableau.com/current/online/ja-jp/qs_refresh_local_data.htm)を参照してください。

Bridge を展開する前に、Bridge のさまざまなコンポーネント、それらのコンポーネントが連係するしくみ、それらのコンポーネントが Bridge の展開に与える影響について、サイト管理者として次の情報を確認して理解します。

### Bridge ソフトウェア

Bridge は追加費用なしで提供されるスタンドアロン ソフトウェアであり、Tableau Cloud と組み合わせて使用します。Bridge は、プライベート ネットワークのデータと Tableau Cloud が接続できるようにするために、ファイアウォールの背後にインストールするシン クライアントです。

最新のセキュリティと最新機能の更新プログラムを利用するには、[ダウンロード](https://www.tableau.com/ja-jp/support/releases/bridge) ページから常に最新バージョンの Bridge クライアントをインストールするようにしてください。詳細については、[Bridge のインストール](https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm)に関するトピックを参照してください。

通常、複数のクライアントやクライアントのプールの設定と管理を組織内で担います。

- クライアントは一度に 1 つのサイトのみに登録できます。
- サイトに登録できるクライアント数に制限はありません。

### データベース ドライバー

プライベート ネットワークのデータと Tableau Cloud が接続できるようにするには、Bridge がデータベースと通信するためのドライバーが必要となります。一部のドライバー ソフトウェアはクライアントと共にインストールされます。その他のドライバー ソフトウェアは、別途ダウンロードしてインストールする必要があります。詳細については、「Bridge のインストール」トピックの「[Bridge のインストール](https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm#database-drivers)」セクションを参照してください。

### プールの収容力

既定では、Bridge 更新スケジュールで更新された抽出接続を使用するデータ更新タスク、ライブ クエリ、データ ソースまたは仮想接続などは、プール内の使用可能なリソースの間で分配され、負荷が分散されています。Tableau Cloud は、各ジョブをプール内の接続済みクライアントの 1 つに送信します。ジョブを実行するクライアントは選択できません。**\[切断済み\]** と表示されているクライアントはジョブを受信しません。

  
| データの更新タスク | プールのサポート | 同時実行能力 |
| --- | --- | --- |
| ライブクエリ | あり | クライアントあたり 16 のライブ クエリ |
| 接続の抽出 - Bridge 更新スケジュール (パブリッシュされたデータ ソース) | あり | クライアントごとに 10 接続の更新 ([構成可能](https://help.tableau.com/current/online/ja-jp/to_sync_change_computer_site.htm#poolcapacity)) |
| 抽出接続 - Bridge レガシー スケジュール | なし |  クライアントごとに 1 接続の更新 |

注 (ライブ クエリの並列処理について):

- ライブ クエリの容量はクライアントあたり 16 件が既定の設定ですが、お客様が変更できる設定ではありません。
- クライアントがこの制限に達すると、受信した追加のリクエストはその特定のクライアントのキューで待機します。リクエストが拒否されることはなく、別のクライアントに再割り当てされたり移動したりすることもありません。
- Tableau Cloud では、クライアントは現在の負荷に関係なく、プール内の接続済みクライアントの中から選択されます。
- ご利用の導入環境には、サイトごとの個別の制限も同時に適用されます。

Bridge はスケール アップとスケール アウトをできるように設計されています。Bridge の展開を設計する際は、次の点を考慮してください。

- スペックの高いマシンで小さなクライアントのプールを実行している場合、各クライアントをスケールアップして、スケジュールされた更新ジョブをより多く並行して実行できます。
- スペックの低いマシンで大きなクライアントのプールを実行している場合、各クライアントが並行して実行できる更新ジョブの数は減りますが、各クライアントはプール全体に高いスループットと収容力を提供できます。

Tableau サイトの容量の詳細については、[「同時ジョブの容量」](https://help.tableau.com/current/online/ja-jp/to_site_capacity.htm#concurrent-jobs-capacity)を参照してください。

### データ アクセスと認証

データ ソースまたは仮想接続が参照元データへ接続するには、多くの場合認証が必要です。認証が必要な場合、パブリッシャーまたは所有者はデータベースの認証資格情報を取得する方法を設定できます。

データ ソースの場合

データ ソースに対して設定できる認証の選択肢は、プロンプト ユーザー または 埋め込みパスワード です。

データ ソースがユーザーに対してプロンプトを表示するように設定すると、データベースの認証資格情報は接続の際に保存されません。つまり、データ ソース (またはデータ ソースを使用するワークブック) を開くユーザーは、データにアクセスするために自分のデータベースの認証資格情報を入力する必要があります。データ ソースに埋め込みパスワードを設定すると、データベースの認証資格情報は接続の際に保存され、誰でもデータ ソース (またはデータ ソースを使用するワークブック) にアクセスできます。詳細については、「[パブリッシュされたデータにアクセスするための認証資格情報を設定する](https://help.tableau.com/current/pro/desktop/ja-jp/publishing_sharing_authentication.htm)」を参照してください。

**仮想接続の場合**

データベースの認証資格情報は、仮想接続の接続とともに保存され、仮想接続にアクセスするすべてのユーザーによって使用されます。

### コンテンツ管理

ほとんどの場合、サイト管理者が Bridge クライアントを所有し、管理しています。コンテンツ所有者はデータ ソースまたは仮想接続を自分で管理していて、データベースの認証資格情報や更新スケジュールのパブリッシュから更新に至るタスクを担っています。

### タイムアウト制限

Tableau Cloud (Bridge ではなく) では、15 分のタイムアウト制限が適用されています。この制限は、ライブ クエリと埋め込みデータ ソース (EDS) の抽出更新のリクエストごとに適用され、Bridge クライアントのキューでの待機時間も含まれます。セッションには複数の個別のリクエストが含まれる場合があるため、ユーザー セッションは全体としてより長く実行されることがあります。この 15 分の制限は、パブリッシュされたデータ ソース (PDS) の抽出更新には適用されません。PDS の抽出更新は 24 時間の既定のタイムアウト (クライアントによって設定変更可能) に従います。

15 分の制限に達した場合:

- インターフェイスにタイムアウト エラーが表示されます。
- Tableau Cloud は応答を待機するのをやめます。ただし、参照元データベースで実行中のクエリのキャンセルや停止は行われません。
- クエリはデータベース上で実行され続け、完了するまで Bridge クライアントの容量を消費します。
- クエリが最終的に返されたとき、遅れて返された結果は破棄されます。

詳細については、[Bridge クライアントの設定の変更](https://help.tableau.com/current/online/ja-jp/to_sync_change_computer_site.htm#timeout)を参照してください。

### ハードウェア推奨事項

次の表は、Bridge を実行する仮想環境のハードウェアに関するガイドラインを示しています。このガイドラインは、各クライアントを並列して実行するために必要な同時更新数に基づいています。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">クライアントごとに並列して実行する更新数</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td>
                        </tr>
                    </tbody>
                </table>

**ディスク空き容量に関する考慮事項**

必要な空き容量は、Bridge クライアントで並列に作成されるデータ抽出 (.hyper ファイル) の合計サイズによって決まります。このプロセスは、Tableau Desktop で抽出を作成する場合と似ています。このプロセスでは、抽出ファイルを一時的にディスクに保存する必要があります。

ディスク容量を計画するには、同時に更新すると予想されるデータ ソースの最大サイズを計算してください。システム ドライブに、少なくとも一時ファイルを収容できるだけの量の空き領域とバッファーがあることを確認します。

Windows 上の Tableau Bridge では、ディスク容量を計画する際に、一時ディスクの使用量を考慮することが重要です。以下の「[Windows のディスク容量の計画](#disk-windows)」セクションを参照してください。

**仮想環境**

Tableau のすべての製品は、適切な動作環境の Windows オペレーティング システムと最低限のハードウェア要件を満たして構成されている限り、仮想化された環境でも動作します。

- Amazon EC2
- Citrix 環境 (非ストリーミング)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- Vmware

## Linux での導入

Linux で Bridge を使用するには、カスタマイズされた Docker イメージを作成し、RPM パッケージをインストールして、コンテナ イメージ内から Bridge を実行する必要があります。Bridge on Linux プロジェクトは Red Hat と Amazon Linux に対応しています。詳細については、[Bridge for Linux をコンテナ用にインストールする](https://help.tableau.com/current/online/ja-jp/to_bridge_linux_install.htm)を参照してください。

## **Windows での導入**

Tableau では、Bridge クライアントをファイアウォールの内側にあるコンピューターにインストールすることを推奨します。Bridge クライアントはコンピューターごとに 1 つのみ実行し、\[サービス\] モードで設定します。同じマシンで複数のクライアントを実行してはいけません。これには、別の Windows ユーザー アカウントからのサインインや、異なる Tableau Cloud アカウントの使用が含まれます。これを行うと、クライアントが不安定になり、予期しないサービスの終了が引き起こされます。

**注:** 複数のクライアントが異なる Windows ユーザー アカウントで実行されている場合、Tableau Cloud ではマシン名に数字が追加されて (MYPC\_1 など) それぞれが個別のクライアントとしてリストされ、両方が \[接続済み\] として表示される場合があります。これが発生した場合は、**\[サービス モード\]** の導入環境との競合を回避するため、すべてのセカンダリ ユーザーのアカウントをサインアウトして Bridge を閉じてください。

- Microsoft Windows 10 以降、64-bit
- Windows Server 2016、Windows Server 2019、Windows Server 2022
    
    **注:** Windows Server 2025 はまだサポートされていません。詳細については、製品ナレッジ記事「[Tableau Server は Windows Server 2025 と互換性がありません](https://help.salesforce.com/s/articleView?id=004811287&type=1)」を参照してください。
- CPU は SSE4.2 および POPCNT 命令セットをサポートする必要があります

詳細については、「[Windows クライアントの要件](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm#reqs)」を参照してください。[Windows クライアントの要件](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm#reqs)

### Windows のディスク容量の計画

Tableau Bridge を Windows に展開する際のディスク容量の計画で最初に考慮すべきことは、Tableau Bridge アプリケーションがインストールされている場所に関係なく、システム ドライブ (通常は C:) に十分な空き領域を確保することです。

- 既定の動作: 選択したインストール ドライブにすべてのファイルを移動する Tableau Server とは異なり、Tableau Bridge クライアントはそれを実行しているユーザーの既定の Windows プロファイル設定を使用します。
- 利用場所: 抽出更新に必要な大量のディスク領域は、一時 (TEMP/TMP) ファイルと マイ Tableau Bridge リポジトリ フォルダーによって消費されています。
- システム ドライブの依存関係: Windows 管理者がユーザーの既定のプロファイル設定を明示的に変更しない限り、Bridge クライアントが別のドライブ (D: など) にインストールされていても、TEMP ディレクトリとユーザー プロファイルはシステム ドライブ (C: など) に存在します。

システム ドライブ (C:) に、抽出の作成中に生成された一時ファイルを処理するのに十分な空きディスク領域があることを必ず確認するようにしてください。ここが TEMP/TMP フォルダーの既定の場所となるためです。

### Windows で必要なアカウント

Bridge の展開に必要なアカウントには、Windows サービス アカウントと Tableau Cloud アカウントの 2 種類があります。

**Windows サービス アカウント**

Bridge クライアントは、アプリケーション モードとサービス モードの 2 つのモードのいずれかで動作します。サービス モードでクライアントを実行するには、ユーザーとしてログオンする権限がある Windows サービス アカウントが必要です。サービス モードでは、専用のログオン ユーザーでなくてもクライアントを継続的に実行できます。サービス モードが推奨されるのは、1) プライベート ネットワークのデータへライブ接続するデータ ソースまたは仮想接続と、2) クライアントの負荷分散 (プール) をサポートするためです。各モードの詳細については、「[Bridge クライアントについて](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm)」を参照してください。

**注:** 1 つの Windows サービス アカウントで実行するクライアント数は、10 個以下にすることをお勧めします。

**Tableau Cloud アカウント**

Tableau Cloud によるクライアントの認証は、クライアントにサインインしてクライアントを管理しているユーザーで行います。そのため、プールへのクライアントの追加や削除のような特定の管理タスクを実行するには、クライアントと Tableau Cloud サイトの両方で、Tableau Cloud サイト管理者のアカウントが必要です。

Bridge を管理するには、次のいずれかのサイト ロールが必要です。

- サイト管理者 Creator
- サイト管理者 Explorer

管理者のサイト ロールではない Creator と Explorer は、データ ソースをパブリッシュし、データを更新し、Bridge を使用してライブ接続と抽出接続を Tableau Cloud とプライベート ネットワークのデータとの間に設定することができます。仮想接続をパブリッシュし、Bridge でデータを最新の状態に保つためには、Creator または Explorer のロールと Data Management が必要です。

#### 容量のスケジュール設定

Bridge クライアントは簡単に接続と切断ができるため、スクリプトを活用して、予想されるデータの鮮度のワークロードに先立って、Bridge の容量 (クライアント マシンの実行数) のスケジュールを設定できます。

たとえば、Bridge クライアントが AWS の仮想マシンで実行されている場合、次の AWS リソースを使用してスケジュール設定を開始できます。 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [AWS Instance Scheduler を使用してインスタンスを停止および開始する方法を教えてください。](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Lambda を使用して、Amazon EC2 インスタンスを一定の間隔で停止および起動するにはどうすればよいですか?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Windows での新しい Bridge の導入

Bridge を導入するには、次の手順を実行します。

1. 各マシンに対して、Windows サービス アカウントを使用してログオンし、最新のクライアントをインストールします。
2. インストール後、Tableau Cloud サイト管理者の認証資格情報を使用してクライアントにサインインし、クライアントが[サービス モードで実行](https://help.tableau.com/current/online/ja-jp/to_bridge_client.htm) されていること (デフォルトではオン) を確認します。
3. ブラウザーを開き、サイト管理者の認証資格情報を使用して Tableau Cloud にサインインし、ブリッジ設定ページに移動して次のことを確認します。
    
    1. [インストールしたクライアントが、サイトに正しく接続されている。](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [クライアントはクライアント プールの一部である。](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. \[Bridge 接続データ ソース\] 管理ビューを使用して Bridge ライブ クエリを[監視](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks)し、Tableau Cloud の \[ジョブ\] ページからジョブを更新します。

## 既存の Bridge 展開のアップグレード

以前のリリースと同様に、このリリースで改善されたエンタープライズの機能は、既存の Bridge 展開を補完するように設計されています。他の展開と同様に、以下の手順をお勧めします。

**注:** 

- デフォルト プールのサイトは、特定のプライベート ネットワークにアクセスするようには構成できません。このプールへのアクセス範囲を縮小し、より高度なスケジューリング機能を有効にするには、新しいプールを作成して特定のドメインにマップすることをお勧めします。詳細については、[ステップ 2: プールを構成する](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step2)を参照してください。
- Bridge プールは特定のドメインにマッピングされてデータを更新するため、複数のドメインへの接続を含む抽出データ ソースは、次のいずれかの方法で更新することを強くお勧めします。
    
    - 接続が同じドメインになるように、参照元データの場所を統合する
    - ライブ クエリを使用するように各接続のタイプを変更する
    - 各接続をデータ ソースに変換する
    - ドメイン間でトラフィックをルーティングするには、プロジェクト スコープのルーティング ルールを設定します。詳細については、[「ルーティング ルールの管理」](https://help.tableau.com/current/online/ja-jp/routing_rules.htm)を参照してください。
- 1) Mac で Tableau Desktop を使用し、2) Windows ネットワーク ファイル共有からファイルベースのデータ ソースをパブリッシュし、3) Bridge 更新スケジュールを設定すると、その更新は失敗します。このファイル ベースのデータ ソースが組織のビジネスに不可欠なリソースである場合は、代わりに Bridge レガシー スケジュールを設定することを検討してください。詳細については、「[Bridge レガシー スケジュールの設定](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm#Set)」を参照してください。
- すでに Bridge レガシー スケジュールで構成され、特定のクライアントに関連付けられている既存のデータ ソースは、ファイルベースのすべてのデータ ソースを含め、引き続き期待どおりに実行されます。**重要:** バージョン 2025.2 では、Bridge レガシー スケジュールのサポートが削除される予定です。移行を円滑に進めるために、Bridge 更新スケジュールを使用することをお勧めします。詳細については、「[Bridge レガシー スケジュールからオンライン更新スケジュールへの移行](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm#migrate)」を参照してください。

### アップグレードのステップ

1. 新しいクライアントを追加します。
2. 新しいプールを作成し、プールにドメインをマッピングし、バージョン クライアントをプールに割り当てます。
    
    [ステップ 2: プールを構成する](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step2)、 [ステップ 3: プールのルーティング ルールを設定する](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step3)、および [ステップ 4: クライアントをプールに追加する](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step4)に記載の手順に従ってください。
3. Bridge のレガシー スケジュールがある場合は、データ ソース所有者に (レガシー) スケジュールを変換するよう依頼します。[「Bridge レガシー スケジュールから Bridge 更新 スケジュールへの移行」](https://help.tableau.com/current/online/ja-jp/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules)を参照してください。
    
    > [!IMPORTANT]
    > 
    > **重要:** データ ソースの所有者は、日常業務への影響が最も少ない抽出データ ソースから、更新スケジュールの変換プロセスを開始することを推奨します。これは、Bridge レガシー スケジュールを Bridge 更新 スケジュールに変換すると、既存の更新スケジュールが直ちに削除されるためです。
4. 既存のクライアントをアップグレードします。詳細については、[Bridge のインストール](https://help.tableau.com/current/online/ja-jp/to_bridge_install.htm#upgrade)を参照してください。
5. 既存のクライアントをプールに追加します。

アップグレード後、アップグレードしたクライアントが Window サービスとして実行していることを確認し、それらのクライアントをプールに追加します。詳細については、[ステップ 4: クライアントをプールに追加する](https://help.tableau.com/current/online/ja-jp/to_enable_bridge_live_connections.htm#step4)を参照してください。

## このセクションの他の記事