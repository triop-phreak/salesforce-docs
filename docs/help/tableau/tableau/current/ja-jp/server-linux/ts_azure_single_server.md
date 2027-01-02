---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28b81127fbfb9a1cbcbd2d20d56771f7182eb940255c3696d8adaa057d999719
title: 単体の Tableau Server を Microsoft Azure に自己展開
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/ts_azure_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/ts_azure_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f92c53d54057c0e8dec44c371091fe68a5e0ba897a31193f09f0626d8dd54f47
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# 単体の Tableau Server を Microsoft Azure に自己展開

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「[展開](https://help.tableau.com/current/server-linux/ja-jp/install.htm)」「」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

Microsoft Azure 仮想マシン (VM) には、Tableau Server をインストールして実行できます。Tableau Server は、Tableau で作成されたコンテンツを共有、分配、および連携するオンライン ソリューションです。

Microsoft Azure 仮想マシン (VM) に Tableau Server をインストールして実行するには、次のタスクを実行します。

## ステップ 1: Azure VM を設定する

Tableau Server をインストールする Microsoft Azure 仮想マシン (VM) を作成します。

1. [Microsoft Azure ポータル](https://portal.azure.com/) (https://portal.azure.com) にサインインします。
2. Microsoft Azure ダッシュボードで、**\[リソースの作成\]** をクリックします。
3. **\[Azure Marketplace\]** で **\[Compute\]** を選択し、**\[新規\]** ブレードで **\[すべて表示\]** をクリックします。
4. **\[Compute\]** ブレードで、サポートされている Linux ディストリビューションのいずれかを選択します。たとえば **\[Ubuntu Server\]** の **\[Ubuntu Server\]** ブレードで **\[Ubuntu Server 18.04 LTS\]** または **\[Ubuntu Server 20.04 LTS\]** を選択します。
5. **\[Ubuntu Server \]** ブレードで情報を確認します。**\[展開モデルの選択\]** ドロップダウン リストで **\[Resource Manager\]** を選択し、**\[作成\]** をクリックします。
6. **\[仮想マシンの作成\]** - **\[基本\]** ブレードで、以下の情報を指定します。
    
    1. **名前**: インスタンスの名前を入力します。これは半角 15 文字以内である必要があります。
    2. **VM ディスクの種類:** SSD を選択します。
    3. **ユーザー名:** ユーザー名を入力します。リモート デスクトップ プロトコル (RDP) を使用して VM にログインする際はこのユーザー名を使用します。
    4. **SSH 公開キー | パスワード:** SSH 公開鍵またはパスワードを入力します。VM にログインする際はこの SSH 公開鍵またはパスワードを使用します。
    5. **サブスクリプション:** この VM を関連付ける Azure サブスクリプションです。
    6. **リソース グループ:** **\[新規作成\]** を選択し、この VM のリソースをホストする新規リソース グループの名前を入力します。
    7. **場所:** 新規リソース グループの場所です。
7. **\[基本\]** ブレードの下にある **\[OK\]** をクリックします。
8. **\[仮想マシンの作成\]** - **\[サイズの選択\]** ブレードで、**\[すべて表示\]** をクリックして使用可能な仮想マシンのサイズをすべて表示します。
9. Tableau Server の[システム要件](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_virtual_machine_selection.htm)を満たす VM を選択します。たとえば **\[DS13\_V2\]** サイズを選択し、**\[選択\]** をクリックします。
10. **\[仮想マシンの作成\]** - **\[設定\]** ブレードで、**\[Storage\]** にある **\[マネージド ディスクを使用\]** を **\[はい\]** に設定します。
11. **\[仮想マシンの作成\]** - **\[設定\]** ブレードで、**\[ネットワーク\]** にある **\[ネットワーク セキュリティ グループ (ファイアウォール)\]** をクリックします。
12. 次に、特定のタイプの内部トラフィックが VM に到達することを許可する受信規則を作成します。**\[ネットワーク セキュリティ グループの作成\]** ブレードで、**\[受信規則の追加\]** をクリックします。
13. **\[受信セキュリティ規則の追加\]** ブレードの **\[サービス\]** ドロップダウン リスト ボックスで、**\[HTTP\]** を選択します。
14. **\[優先度\]** ボックスで、規則の優先度 (たとえば 100) を指定します。この数字が小さいほど、先に処理されます。たとえば、優先度 100 の規則は優先度 110 の規則の前に処理されます。
15. **\[名前\]** ボックスに受信規則の名前 (たとえば "HTTP Port-80") を入力し、**\[OK\]** をクリックします。
16. ステップ 11 ～ 14 を繰り返し、HTTPS サービス用に 2 番目の規則を優先度 101 で作成します。
17. 完了した後、**\[ネットワーク セキュリティ グループの作成\]** ダイアログには SSH、HTTP、および HTTPS アクセスを許可する 3 つのルールが含まれているはずです。**\[OK\]** をクリックします。
18. **\[仮想マシンの作成\]** - **\[設定\]** ブレード内の設定を確認し、必要に応じて変更を行った後、**\[OK\]** をクリックします。
19. **\[仮想マシンの作成\]** - **\[作成\]** ブレードで、**\[概要\]** にある設定を確認して **\[作成\]**.をクリックします。
    
    VM の展開プロセスが完了して VM が実行されたら、Azure ダッシュボードでこの VM のタイルをクリックします。
20. **\[設定\]** にある **\[ディスク\]** をクリックします。
    
    **注:** この VM は 1 台だけのディスクでプロビジョニングされています。2 番目のディスクを追加し、そのディスクに Tableau Server をインストールすることをお勧めします。
21. **\[ディスク\]** ブレードで、**\[データ ディスク\]** の下にある **\[データ ディスクの追加\]** をクリックします。**\[名前\]** 列にある **\[使用可能なマネージド ディスクがありません。\]** ドロップダウン リストで、**\[ディスクの作成\]** をクリックします。
22. **\[マネージド ディスクの作成\]** ブレードで、**\[名前\]** フィールドにディスクの名前を入力します。
23. **\[サイズ (GiB)\]** フィールドを **\[128\]**、**\[512\]**、または **\[1024\]** に設定し、**\[作成\]** をクリックします。
    
    **注:** **\[サイズ\]** フィールドでは任意の数を指定できますが、Azure でプロビジョンされるストレージのサイズは、Premium Storage ディスク サイズ用のオプションであるこれら 3 つの値のいずれかに繰り上げられます。少なくとも、許容できる最低限の IOPS 量とスループットが提供される **512** GiB を選択することをお勧めします。
24. **\[ホスト キャッシュ\]** 列で、**\[なし\]** を選択して **\[保存\]** をクリックします。

## ステップ 2: Azure VM に接続する

Linux を実行している PC から、Secure Shell (SSH) を使用して、Linux を実行している Azure VM に接続します。Microsoft Windows を実行しているコンピューターから接続している場合は、[PuTTY](http://www.putty.org/) などの SSH クライアント、または [xrdp](http://www.xrdp.org/) などのデスクトップ プロトコル (RDP) クライアントをインストールして、Linux を実行している Azure VM に接続する必要があります。詳細については、Microsoft Azure Web サイトの[「リモートデスクトップを使った Azure への Linux VM のインストールと設定」](https://docs.microsoft.com/ja-jp/azure/virtual-machines/linux/use-remote-desktop)を参照してください。

## ステップ 3: Azure VM に 2 番目のディスクを追加する

追加したデータ ディスクを Linux で認識されるように構成する必要があります。[単体の Tableau Server を Microsoft Azure に自己展開](#Step4)で、Tableau Serverをこのディスクにインストールします。

1. Linux が実行されている Azure VM で、コマンド プロンプトを開きます。
2. 接続されているディスクをすべて表示します。`sudo fdisk -ls` と入力します。
3. パーティションを作成します。`sudo fdisk /dev/sdc` と入力します。
4. fdisk プロンプトで、`n` と入力して `Enter` を押します。
5. 新しいプライマリ パーティションを作成するには、`p` と入力して `Enter` を押します。
6. パーティション番号を指定するには、数字を入力します。指定しない場合は、`Enter` を押して規定値を受け入れます。
7. パーティションの最初のセクターを指定するには、数字を入力します。指定しない場合は、`Enter` を押して規定値 (ディスクの最初の空きセクター) を受け入れます。
8. パーティションの最後のセクターを指定するには、数字を入力します。指定しない場合は、`Enter` を押してディスク全体をパーティションにします。
9. 変更内容をディスクに保存するには、`w` と入力します。
10. ディスクをフォーマットするには、`sudo mkfs.ext4 /dev/sdc` と入力します。
11. ディスク用のディレクトリを作成するには、`sudo mkdir /data` と入力します。
12. すべてのドライブとその UUID をリスト表示するには、`sudo ls -l /dev/disk/by-uuid` と入力します。
    
    追加したディスクの UUID をメモしておいてください。これはステップ 12 で必要になります。
13. ディスクを永続的にマウントするには、fstab ファイルを編集します。`sudo nano /etc/fstab` と入力します。
14. fstab ファイルの末尾に次の行を追加します。
    
    `UUID=_<uuid of the disk you're adding>_ /data ext4 defaults 0 1`
    
    説明:
    
    `/data` は、上のステップ 11 で作成したマウント ポイントです。
    
    `defaults` により、`rw`, `suid`、`dev`、`exec`、`auto`、`nouser`、および `async` のオプションは規定値に設定されます。詳細については、[Linux ファイルシステムのマウント オプション](http://man7.org/linux/man-pages/man8/mount.8.html#FILESYSTEM-INDEPENDENT_MOUNT_OPTIONS)を参照してください。
    
    `0` により、デバイス / パーティションのバックアップ (コマンド ダンプ) が無効にされます。
    
    `2` により、fsck がブート時にこのデータ ボリュームをチェックする前にルート ボリュームのエラー チェックを行うことが指定されます。
15. このファイルを保存して終了するため、`ESC`、`CTRL + X`、`Y`、および `Enter` の順に押します。
16. VM を再起動します。

## ステップ 4: Tableau Server を Azure VM にインストールする

Microsoft Azure 仮想マシン (VM) への Tableau Server のインストールは、その他のサーバーへのインストールと似ています。

**注:**

- ローカル認証または Active Directory 認証を選択できます。ただし、Active Directory 認証を選択する場合は Azure で Active Directory を設定する必要があります。詳細については、Microsoft Azure ドキュメントの[「Azure 仮想ネットワークにレプリカ Active Directory ドメイン コントローラーをインストールする (英語)」](https://azure.microsoft.com/en-us/documentation/articles/virtual-networks-install-replica-active-directory-domain-controller/)を参照してください。
- 実行ユーザーはサーバー インスタンスでローカル ユーザーである必要があります。

1. 以下のいずれかの方法により、VM に追加したデータ ディスクに Tableau Server インストール プログラムをコピーします。
    
    - 以下のいずれかの方法により、VM に追加したデータ ディスクに Tableau Server インストール プログラムをコピーします。
        
        - **インストーラーを直接ダウンロードする**。VM にログインした状態でブラウザーを開き、[Tableau Server ダウンロード ページ](http://www.tableau.com/ja-jp/products/server/download)を参照し、64 ビット バージョンの Tableau Server をダウンロードします。
        - **インストーラーを VM にコピーする。**PC にTableau Server インストーラーのコピーがすでにある場合は、それを VM に追加したディスクにコピーします。インストーラーを置く必要がある VM にフォルダーを作成します。PC から Tableau Server インストーラー ファイル (たとえば TableauServer-64bit-10.5.exe) を VM にアップロードします。
            
            **注:** [単体の Tableau Server を Microsoft Azure に自己展開](#Step3)で追加したディスクの /data ディレクトリに、Tableau Serverをインストールします。
    - **インストーラーを VM にコピーする。**Tableau Server インストーラーのコピーがすでに PC にある場合は、それを VM にコピーします。インストーラーを置く必要がある VM にフォルダーを作成します。PC から Tableau Server インストーラー ファイル (たとえば TableauServer-64bit-10.5.exe) を VM にアップロードします。
2. VM で Tableau Server インストーラーを実行し、サーバーのインストール プロセスを開始します。インストール プロセスは、他のサーバーでの場合と同じように行われます。詳細については、[Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)を参照してください。

## ステップ 5: リモート ブラウザーから Azure VM にアクセスする

Tableau Server をインストールした Azure 仮想マシン (VM) にユーザーがアクセスできることを確認します。

1. Microsoft Azure ポータルで、VM の **\[概要\]** ページに移動します。VM に関連付けられたパブリック IP アドレスをメモします。
2. (オプション) VM のパブリック ホスト名を指定するには、パブリック IP アドレスをクリックします。
3. 別の PC (VM ではない) で、ブラウザーを開きます。
4. ブラウザーで、VM をインストールした Tableau Server の IP アドレスまたは DNS 名を入力します。
    
    例:
    
    `http://13.64.47.61` または `http://tableauonazure.westus.cloudapp.azure.com`
5. インスタンスに接続できない場合は、[Microsoft Azure での Tableau Server のトラブルシューティング](https://help.tableau.com/current/server-linux/ja-jp/ts_azure_troubleshooting.htm)を参照します。

## ステップ 6: データを Azure VM 上の Tableau Server にパブリッシュする

Microsoft Azure 仮想マシン (VM) で Tableau Server が設定された後、組織内のユーザーは VM 上の Tableau Server にワークブックやデータ ソースをパブリッシュすることができます。このプロセスは Tableau Server がオンプレミスでインストールされた場合と同じように機能しますが、ユーザーは VM 上で実行されているサーバーにサインインする必要があります。

ユーザーにパブリッシュを許可する前に、Tableau Server で各ユーザーがパブリッシャー サイト ロール付きで作成されていることと、パブリッシャー パーミッションを持っていることを確認してください。詳細については、[Tableau Server へのユーザーの追加](https://help.tableau.com/current/server-linux/ja-jp/users_add.htm)を参照してください。

ユーザーがワークブックやデータ ソースを Tableau Server にパブリッシュするには、VM 用に作成された IP アドレス (またはオプションの DNS ホスト名) (たとえば、`http://13.64.47.61` または `http://tableauonazure.westus.cloudapp.azure.com`)、および割り当てられたユーザー名とパスワードを使用してサーバーにサインインする必要があります。詳細については、Tableau ドキュメントで[「Tableau Server にワークブックをパブリッシュする方法」](https://help.tableau.com/current/pro/desktop/ja-jp/help.htm)を参照してください。

## ステップ 7: Microsoft Azure VM のシャットダウンまたは削除時に Tableau Server ライセンスを管理する

Microsoft Azure 仮想マシン (VM) が静的 MAC アドレスまたは静的 VM ID を使用していることを確認します。Microsoft Azure VM が静的 MAC アドレスまたは静的 VM ID を使用していない場合は、インスタンスを停止する前に Tableau Server ライセンス認証を解除する必要があります。そうしないと、Microsoft Azure VM をシャットダウンしたときに Tableau Server がライセンスなしの状態になる可能性があり、その場合は VM の再起動時にライセンスを再認証する必要があります。また、Azure ポータルを使用して VM を停止した場合、ストレージを除くリソースは割り当て解除され、その課金が停止されます。ただし、オペレーティング システムをシャットダウンすることによって VM を停止した場合、リソースは Azure によって割り当て解除されず、引き続き課金が行われます。

VM を削除すると、外部ストレージを含め、すべてのリソースの割り当てが解除されます。VM は必要なくなると削除できます。VM をシャットダウンして削除する前に、必ず Tableau Server のライセンス認証を解除してください。

VM を削除する前に、次のようにします。

1. VM にサインインします。
2. Tableau Server のバックアップを作成し、`.tsbak` ファイルを、VM が使用できなくなった後もアクセスできる別の場所にコピーします。詳細については、[Tableau Server の完全なバックアップと復元を実行します](https://help.tableau.com/current/server-linux/ja-jp/backup_restore.htm)を参照してください。
3. [tsm licenses deactivate](https://help.tableau.com/current/server-linux/ja-jp/cli_licenses_tsm.htm#TSMDeactivate) コマンドを使用して、Tableau Server プロダクト キーのライセンス認証を解除します。これで、VM をシャットダウンして削除できます。