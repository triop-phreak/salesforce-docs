---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ded095315417367be3fc83fb145e8b45e324926a90f810314c8287bd508a9c86
title: 単体の Tableau Server を Alibaba Cloud に自己展開
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_alibaba_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_alibaba_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d99b7f6675c1b3c6826704f6ffbe49085a4a012844fcb572817395897fa61b8
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# 単体の Tableau Server を Alibaba Cloud に自己展開

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Alibaba Cloud Elastic Compute Service (ECS) インスタンスに Tableau Server をインストールして実行できます。次のタスクを実行し、ECS インスタンスに Tableau Server をインストールして構成します。

## ステップ 1: VPC を設定する

ECS インスタンスを起動し、Tableau Server をインストールする仮想プライベート クラウド (VPC) を作成します。また、仮想スイッチ (VSwitch) も作成します。これにより、ECS インスタンス間の通信が促進されます。

1. [Alibaba Cloud Console](https://account.alibabacloud.com/login/login.htm) (https://account.alibabacloud.com/login/login.htm) にサインインします。
2. Alibaba Cloud ダッシュボードの **\[Networking (ネットワーキング)\]** で **\[Virtual Private Cloud (仮想プライベート クラウド)\]** をクリックします。
3. 地域のドロップダウン リストから、リソースを作成する地域を選択します。
4. **\[VPC\]** コンソールで **\[Create VPC (VPC の作成)\]** をクリックします。
5. **\[Create VPC (VPC の作成)\]** ページで、次を指定します。
    
    1. **Name (名前):** VPC の名前 (最大 128 文字) を入力します。
    2. **IPv4 CIDR Block (IPv4 CIDR ブロック):** プライベート IPv4 CIDR の範囲を選択します。
        
        **注:** IPv4 CIDR ブロックは、VPC の作成後に変更できません。
    3. **Description (説明):** VPC の説明 (最大 256 文字) を入力します。
6. \[VSwitch\] で以下を指定します。
    
    1. **Name (名前):** 仮想スイッチ (VSwitch) の名前 (最大 128 文字) を入力します。
    2. **Zone (ゾーン):** 利用可能ゾーンを選択します。
    3. **IPv4 CIDR Block (IPv4 CIDR ブロック):** プライベート IPV4 CIDR の範囲を選択します。
    4. **Description (説明):** VSwitch の説明 (最大 256 文字) を入力します。
7. 完了したら、選択内容を確認してから **\[OK\]** をクリックします。

## ステップ 2: セキュリティ グループを作成する

ECS インスタンスで使用するセキュリティ グループを作成します。セキュリティ グループは、インターネットから ECS インスタンスへのアクセスを許可または拒否する仮想ファイアウォールです。

1. Alibaba Cloud ダッシュボードの **\[Products & Services (製品とサービス)\]** で **\[Elastic Compute Service\]** をクリックします。
2. **\[Elastic Compute Service\]** ページの \[Network & Security (ネットワークとセキュリティ)\] で **\[Security Groups (セキュリティ グループ)\]** をクリックします。
3. \[Security Groups (セキュリティ グループ)\] ページで、\[Create Security Group (セキュリティ グループの作成)\] をクリックします。
4. **\[Create Security Group (セキュリティ グループの作成)\]** ページで、次を指定します。
    
    1. **Template (テンプレート):** \[Web Server Linux (Web サーバー Linux)\] を選択します。
    2. **Security Group Name (セキュリティ グループ名):** セキュリティ グループ名 (最大 128 文字) を入力します。
    3. **Description (説明):** セキュリティ グループの説明 (最大 256 文字) を入力します。
    4. **Network Type (ネットワークのタイプ):** \[VPC\] を選択します。
    5. **VPC:** 以前に作成した VPC を選択します。
    6. **Tag (タグ):** キー/値のペアを入力してセキュリティ グループをタグ付けし、後で簡単に検索/フィルターできるようにします。
5. **\[OK\]** をクリックし、\[Notes (注)\] ダイアログ ボックスで \[Create Rules Now (今すぐルールを作成)\] をクリックします。
6. \[Ingress (入力)\] タブに一覧表示されているポートごとに、\[Modify (変更)\] をクリックします。その後、\[Authorization Objects (認可オブジェクト)\] フィールドで IP アドレス範囲を変更してお使いのネットワークに対応させ、そのネットワークからのトラフィックのみを許可して ECS インスタンスに接続します。

## ステップ 3: ECS インスタンスを設定する

Tableau Server をインストールする ECS インスタンスを作成します。

1. Alibaba Cloud ダッシュボードの **\[Products & Services (製品とサービス)\]** で **\[Elastic Compute Service\]** をクリックします。
2. **\[Elastic Compute Service\]** ページで、**\[Instances (インスタンス)\]** をクリックします。
3. **\[Instances (インスタンス)\]** ページで \[Create Instance (インスタンスの作成)\] をクリックします。
4. \[Elastic Compute Service (ECS)\] ページで、\[Custom (カスタム)\] をクリックします。
5. \[Billing Method (課金方法)\] で \[Subscription (サブスクリプション)\] をクリックします。
6. \[Region (地域)\] で VPC を作成した地域と利用可能ゾーンを選択します。
7. \[Instance Type (インスタンスのタイプ)\] で \[Current Generation (最新世代)\]、\[X86-Architecture\]、次にインスタンス リストで \[ecs.g5.4xlarge\] を選択します。
    
    **注:** 一部のインスタンスのタイプはすべての地域で使用できない場合があります。
8. \[Image (イメージ)\] で \[Public Image (パブリック イメージ)\] を選択し、オペレーティング システムのリストで **\[Ubuntu 16.04 64bit (Ubuntu 16.04 64 ビット)\]** などサポートされている Linux ディストリビューションのいずれかを選択します。
9. \[Storage (ストレージ)\] の \[System Disk (システム ディスク)\] で \[SSD Cloud Disk (SSD クラウド ディスク)\] を選択し、サイズを 50 GiB に設定します。
10. \[Data Disk (データ ディスク)\] で \[Add Disk (ディスクの追加)\] をクリックし、\[SSD Cloud Disk (SSD クラウド ディスク)\] を選択してからサイズを 100 GiB に設定します。
11. \[Duration (期間)\] でインスタンスをレンタルする時間の長さを選択し、\[Next: Networking (次へ: ネットワーキング)\] をクリックします。
12. \[Network (ネットワーク)\] で以前作成した VPC および VSwitch を選択します。
13. \[Security Group (セキュリティ グループ)\] で、以前作成したセキュリティ グループを選択します。
14. \[Next: System Configurations (次へ: システム構成)\] をクリックし、ログイン パスワード (Alibaba Cloud コンソール経由で接続するためのもの)、インスタンス名を指定します。
15. \[Next: Grouping (次へ: グループ化)\] をクリックし、任意のタグまたは展開セットを指定してから \[Next: Preview (次へ: プレビュー)\] をクリックします。
16. 選択内容を確認し、\[Terms of Service (サービスの条件)\] を確認してから **\[Create Order (注文の作成)\]** をクリックします。

## ステップ 4: ECS インスタンスに接続する

ECS インスタンスを作成したら、それに接続して Tableau Server をインストールする準備を行います。ECS インスタンスへの接続方法の詳細については、Alibaba Web サイトで[「Connect to instances」](https://www.alibabacloud.com/help/doc-detail/71529.htm)を参照してください。

1. Alibaba Cloud ダッシュボードの **\[Products & Services (製品とサービス)\]** で **\[Elastic Compute Service\]** をクリックします。
2. **\[Elastic Compute Service\]** ページで、**\[Instances (インスタンス)\]** をクリックします。
3. インスタンスのリストでインスタンスを選択し、**\[Connect (接続)\]** をクリックします。
4. 要求されたら、VNC のパスワードを入力します。
5. Linux のログイン名とパスワードを入力し、\[Enter\] を押します。

## ステップ 5: Tableau Server を ECS インスタンスにインストールする

Tableau Server を ECS インスタンスにインストールすることは、その他のサーバーでのインストールと似ています。

1. 以下のいずれかを実行し、Tableau Server のインストール プログラムを VM にコピーします。
    
    - **インストーラーを直接ダウンロードする**。VM にログインした状態でブラウザーを開き、[Tableau Server ダウンロード ページ](http://www.tableau.com/ja-jp/products/server/download/linux)を参照し、64 ビット バージョンの Tableau Server をダウンロードします。たとえば、コマンド プロンプトで、Ubuntu 16.04 LTS を実行中の VM に Tableau Server バージョン 10.5.1 をダウンロードするには、以下を入力します。
        
        `wget https://downloads.tableau.com/tssoftware/tableau-server-10-5-1_amd64.deb`
    - **インストーラーを VM にコピーする**。Tableau Server インストーラーのコピーがすでに PC にある場合は、それを VM にコピーします。インストーラーを置く必要がある VM にフォルダーを作成します。コンピューターから Tableau Server インストーラー ファイル (たとえば TableauServer-64bit-10.5.exe) をインスタンスにアップロードします。
2. VM で Tableau Server インストーラーを実行し、サーバーのインストール プロセスを開始します。インストール プロセスは、他のサーバーでの場合と同じように行われます。詳細については、[Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)を参照してください。

## ステップ 6: リモート ブラウザーから Tableau Server にアクセスする

Tableau Server をインストールした Alibaba Cloud ECS インスタンスにユーザーがアクセスできることを確認します。

1. Elastic Compute Services コンソールで **\[Instances (インスタンス)\]** をクリックし、リストからインスタンスを選択して外部 IP アドレスを見つけます。
2. 別のコンピューター (インスタンスではない) で、ブラウザーを開きます。
3. ブラウザーにインスタンスでインストールした Tableau Server の外部 IP アドレスを入力します。たとえば、`http://13.64.47.61` のように使用します。
4. インストール プロセスの最後に作成した管理者ユーザーの認証資格情報を使用してサインインします。サインインすると、Tableau Server の \[コンテンツ\] ページが表示されます。

## ステップ 7: データを ECS インスタンス上の Tableau Server にパブリッシュする

ECS インスタンス上で Tableau Server を設定すると、組織のユーザーはサーバーにワークブックとデータ ソースをパブリッシュできます。プロセスは Tableau Server をオンプレミスでインストールした場合と同じ方法ですが、ユーザーが ECS インスタンス上で実行中のサーバーにサインインする必要がある点が異なります。

ユーザーにパブリッシュを許可する前に、Tableau Server で各ユーザーがパブリッシャー サイト ロール付きで作成されていることと、パブリッシャー パーミッションを持っていることを確認してください。詳細については、[Tableau Server へのユーザーの追加](https://help.tableau.com/current/server-linux/ja-jp/users_add.htm)を参照してください。

ワークブックとデータ ソースを Tableau Server にパブリッシュするには、ユーザーは割り当てられた認証資格情報で、クラウド サーバー IP アドレスを使用するサーバーにサインインする必要があります。詳細については、[「Tableau Server へのワークブックのパブリッシュ方法」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm)を参照してください。

## ステップ 8: Tableau Server ライセンスを管理する

ECS インスタンスを Alibaba Cloud コンソールを使用してシャットダウンする場合、またはインスタンス自体よりシャットダウンする場合は、Tableau Server ライセンスを管理する必要はありません。ECS コンソールを使用して[インスタンスを停止](https://www.alibabacloud.com/help/doc-detail/25441.htm)しても、インスタンスは引き続き課金されます。

インスタンスを削除すると、外部ストレージを含め、すべてのリソースの割り当てが解除されます。インスタンスは必要なくなると削除できます。インスタンスをシャットダウンして削除する前に、必ず Tableau Server のライセンス認証を解除してください。

インスタンスを削除する前に、次の手順を実行します。

1. インスタンスにサインインします。
2. Tableau Server のバックアップを作成してから `.tsbak` ファイルを [Alibaba Cloud Object Storage Service](https://www.alibabacloud.com/help/doc-detail/31817.htm) など別の場所にコピーします。インスタンスを利用できなくなったとしても、ここにはアクセス可能です。詳細については、[Tableau Server の完全なバックアップと復元を実行します](https://help.tableau.com/current/server-linux/ja-jp/backup_restore.htm)を参照してください。
3. [tsm licenses deactivate](https://help.tableau.com/current/server-linux/ja-jp/cli_licenses_tsm.htm#TSMDeactivate) コマンドを使用して、Tableau Server プロダクト キーのライセンス認証を解除します。これで、VM をシャットダウンして削除できます。