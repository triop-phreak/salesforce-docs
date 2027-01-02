---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61e55cbbf757c4292e33cc5ced17d18453d112179be4a77911f5f61d64741ca9
title: 単体の Tableau Server を AWS に自己展開
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/ts_aws_single_server.md
canonical_url: https://help.tableau.com/current/server/ja-jp/ts_aws_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 242f99b448326103ae2ea43462402e00da2ce563dcdf1f7dd344229d4a387f89
description: パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。
---
[メイン コンテンツに進む](#main-content)

# 単体の Tableau Server を AWS に自己展開

## これはアーカイブされたコンテンツです

パブリック クラウドへの展開は引き続きサポートされますが、サードパーティーのパブリック クラウドへの展開に関するコンテンツは更新されなくなります。

Tableau Server の展開の最新コンテンツについては、Tableau Server ヘルプの「」「[展開](https://help.tableau.com/current/server/ja-jp/install.htm)」セクションを参照してください。

アクセスが可能な場合は、Tableau Cloud を使用することをお勧めします。詳細については、以下を参照してください。

- [Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)
- [管理者向けの Tableau Cloud トライアル版](https://help.tableau.com/current/server-linux/ja-jp/install.htm)
- [Tableau Cloud: 管理者向けのスタート](https://www.tableau.com/ja-jp/learn/get-started/online-admin)

## 概要

セキュリティ、スケーリング、性能に最も高い柔軟性を持たせることができる方法が、Tableau Server を AWS に自己展開することです。クラウド ベースのソリューションを構築することは、オンプレミスの設置に比較して多数の利点があります。たとえば、高価なハードウェアを購入して取りそろえる必要がなくなるため、クラウド上に Tableau Server ソリューションを構築するのにかかる全体のコストは、同様の環境をオンプレミスで用意するよりも普通はずっと安上がりになります。さらに、クラウドはアップタイム、信頼性、障害耐性の面でより良いパフォーマンスを提供できます。この傾向は異なる地域および可用性ゾーンにわたってソリューションを展開する際に顕著です。

Tableau Server をAWS 内のクラスタに展開する際、Amazon EC2 とともに Amazon Elastic Block Store (EBS) ボリュームを使用することが推奨されます。EBS は、Amazon EC2 インスタンスで使用するブロック レベルの永続ストレージ ボリュームを提供してくれます。Tableau Server をインストールするための容量を確保するには、最低 100 GB のボリュームを持つ EBS General Purpose (SSD) を別にアタッチする必要があります。このサイズのボリュームにより、ベースラインが秒あたりの入出力数 (IOPS) 300、最大時で 3,000 IOPS を出すパフォーマンスを実現できます。詳細については、AWS のウェブサイトにある「Windows インスタンス用ユーザーガイド」の[「汎用 SSD (gp2) ボリューム」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EBSVolumeTypes.html#EBSVolumeTypes_gp2)を参照してください。

作業負荷が大きく、パフォーマンスを確保するためにストレージ サブシステムの IOPS を可能な限りの最小数に保つ必要がある場合、EBS General Purpose (SSD) のボリュームを 1 GB あたり 3 IOPS の速度である 10,000 IOPS まで増やすか、必要な IOPS を提供できる EBS Provisioned IOPS (SSD) を使用してください。いずれのケースでも、大規模な抽出や多くのデータ処理を実行する予定である場合は、EBS に最適化されたインスタンスを使用することが推奨されます。Tableau Server のパフォーマンスの詳細については、[「Tableau Server パフォーマンスの概要」](https://help.tableau.com/current/server/ja-jp/perf.htm)を参照してください。

次の作業を実行して AWS Cloud 内に Tableau Server をインストールして設定を行います。

## ステップ 1: Virtual Private Cloud (VPC) を作成する

最初の手順では、Virtual Private Cloud (VPC) を作成して、Amazon EC2 インスタンス用の静的 MAC アドレスを提供する [Amazon Elastic Network Interface](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) を追加します。

1. AWS にサインインしてから [Amazon VPC コンソール](https://console.aws.amazon.com/vpc/) (https://console.aws.amazon.com/vpc/) に移動します。
2. リージョン選択のところで、他の AWS リソースがある地域を選択します。通常、自分の場所に最も近いリージョンを選択します。
3. **\[リソース\]** のところで **\[VPC ウィザードを開始\]** をクリックし、**\[ステップ1: VPC 設定の選択\]** 画面で **\[単一のパブリック サブネットを持つ VPC\]** をクリックしてさらに **\[選択\]** をクリックします。
4. **\[ステップ 2: 単一のパブリック サブネットを持つ VPC\]** 画面で VPC に名前を付けて、 **\[VPC を作成\]** をクリックします。その他の設定はすべてデフォルトの値で結構です。

## ステップ 2: ネットワークおよびセキュリティの設定を行う

VPC に向かうインバウンド トラフィックを許可するためには、トラフィックを 3 つの標準的なポート (HTTP、HTTPS、RDP) に制限する必要があります。詳細については、AWS のウェブサイトにある「Amazon Virtual Private Cloud ユーザーガイド」の「VPC に推奨されるネットワーク ACL ルール」を参照してください。

1. [Amazon EC2 コンソール](https://console.aws.amazon.com/ec2/) (https://console.aws.amazon.com/ec2/) に移動します。
2. リージョン選択のところで、VPC を作成した場所を選択します。
3. ナビゲーション ペインで **\[セキュリティ グループ\]** をクリックし、さらに **\[セキュリティ グループの作成\]** をクリックします。
4. **\[セキュリティ グループの作成\]** 画面の **\[セキュリティ グループの名前\]** フィールドに、セキュリティ グループの名前を入力します。
5. **\[説明\]** フィールドにセキュリティ グループの説明を入力します。
6. **\[VPC\]** フィールドで、リストから自分の VPC を選択します。
7. 各ルールについて、**\[インバウンド\]** タブ、**\[ルールの追加\]** の順にクリックし、**\[タイプ\]** リストで **\[HTTP (80)\]** を選択し、**\[参照元\]** 列で **\[自分の IP\]** を選びます。これにより、ご自身のコンピューターに向かうインバウンド トラフィックが制限されます。代わりに IP アドレス範囲をしている場合は、**\[カスタム\]** を選択して CIDR の表記で範囲を入力します。
    
    詳細については、AWS のウェブサイトにある「Windows インスタンス用 Amazon EC2 ユーザーガイド」の[「セキュリティグループへのルールの追加」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule)を参照してください。
    
    **注:** 暗号化されていないインバウンドのウェブ トラフィックを受信するためにこのポートが必要になります。
8. 各ルールについて、**\[ルールの追加\]** をクリックし、**\[タイプ\]** リストで \[**HTTPS (443)\]** を選択し、**\[参照元\]** 列で **\[自分の IP\]** を選びます。これにより、ご自身のコンピューターに向かうインバウンド トラフィックが制限されます。代わりに IP アドレス範囲をしている場合は、**\[カスタム\]** を選択して CIDR の表記で範囲を入力します。
    
    詳細については、AWS のウェブサイトにある「Windows インスタンス用 Amazon EC2 ユーザーガイド」の[「セキュリティグループへのルールの追加」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule)を参照してください。
    
    **注:** 暗号化されたインバウンドのウェブ トラフィックを受信するためにこのポートが必要になります。
9. 各ルールについて、**\[ルールの追加\]** をクリックし、**\[タイプ\]** リストで **\[RDP (3389)\]** を選択し、**\[参照元\]** 列で **\[自分の IP\]** を選びます。これにより、ご自身のコンピューターに向かうインバウンド トラフィックが制限されます。代わりに IP アドレス範囲をしている場合は、**\[カスタム\]** を選択して CIDR の表記で範囲を入力します。
    
    詳細については、AWS のウェブサイトにある「Windows インスタンス用 Amazon EC2 ユーザーガイド」の[「セキュリティグループへのルールの追加」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/using-network-security.html#adding-security-group-rule)を参照してください。
    
    **注:** EC2 インスタンスに接続するために Remote Desktop Protocol (RDP) を許可する上でこのポートが必要になります。
10. **\[作成\]** をクリックします。

## ステップ 3: Amazon EC2 インスタンスをローンチする

VPC を作成したら、その中に Amazon EC2 インスタンスをローンチできるようになります。

Windows インスタンスをローンチして接続する詳細な方法については、AWS のウェブサイトにある「Windows インスタンス用 Amazon EC2 ユーザーガイド」の[「Amazon EC2 Windows インスタンスの開始方法」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/EC2Win_GetStarted.html) を参照してください。

1. [Amazon EC2 コンソール](https://console.aws.amazon.com/ec2/) (https://console.aws.amazon.com/ec2/) に移動します。
2. リージョン選択のところで、VPC を作成した場所を選択します。
3. **\[インスタンスの作成\]** のところで **\[インスタンスのローンチ\]** をクリックします。
4. Tableau Server の [「システム要件」](https://help.tableau.com/current/server/ja-jp/ts_aws_virtual_machine_selection.htm)を満たす Amazon Machine Image (AMI) を選択します。
5. **\[ステップ 2: インスタンスの種類の選択\]** 画面で任意のインスタンスのサイズを選択します (例: m4.2xlarge)。
    
    **注:** Tableau Server が 64 ビットの仮想マシン上にある場合、物理コアが 4 つ以上必要になります。AWS の場合は 8 vCPU になります。詳細については、AWS のウェブサイトの[「Amazon EC2 インスタンスの種類」](https://aws.amazon.com/ec2/instance-types/)を参照してください。
6. **\[次: インスタンスの詳細設定\]** をクリックします。
7. **\[ステップ 3: インスタンスの詳細設定\]** 画面の **\[ネットワーク\]** リストでご自身の VPC を選択します。
8. **\[ステップ6: セキュリティ グループの構成\]** に至るまで、ウィザードの各ステップをクリックしていきます。
9. **\[ステップ6: セキュリティ グループの構成\]** 画面で **\[既存のセキュリティ グループを選択\]** をクリックし、以前に作成したセキュリティ グループを選択します。
10. **\[確認してローンチ\]** をクリックして設定を確認してから、**\[ローンチ\]** をクリックします。
11. 指示された場合は新しいキー ペアを作成し、それを .pem ファイルとしてダウンロードして安全な場所に保存しておきます。Amazon EC2 インスタンスにログインするためのパスワードを作成する際、このキー ペアが必要になります。
12. キー ペアの作成とダウンロードが完了したら、**\[インスタンスのローンチ\]** をクリックします。
13. **\[インスタンスの表示\]** をクリックして、リストからご自身のインスタンスを探します。
14. インスタンス ID をコピーします。これは次のステップで必要になります。

## ステップ 4: VPC 用に Elastic IP アドレスを作成する

Amazon EC2 インスタンスをローンチしたら、静的なパブリック IP アドレスを作成して VPC に割り当てられるようになります。

1. [Amazon VPC コンソール](https://console.aws.amazon.com/vpc/) (https://console.aws.amazon.com/vpc/) に移動します。
2. リージョン選択のところで、VPC を作成した場所を選択します。
3. ナビゲーション ペインで **\[Elastic IP\]** をクリックします。
4. **\[新しいアドレスの割り当て\]** をクリックし、さらに **\[割り当て\]** をクリックします。
5. **\[新しいアドレスのリクエストに成功しました\]** のダイアログ ボックスで、その Elastic IP アドレスをクリックします。
6. **\[アクション\]** メニューで **\[アドレスの関連付け\]** をクリックします。
7. **\[リソース タイプ\]** で **\[インスタンス\]** を選択します。
8. **\[インスタンス\]** ドロップダウン リストでご自身のインスタンスを選択し、**\[関連付け\]** をクリックします。
9. 新しいプライベート IP アドレスをコピーします。これは後で必要になります。

## ステップ 5: Amazon EC2 にログインする

AWS 上で Tableau Server を実行するためには、Amazon EC2 インスタンス、あるいは先ほど構成したインスタンスに Tableau Server をインストールする必要があります。はじめに、Tableau Server をインストールする Amazon EC2 インスタンスにログインしてください。

Microsoft Windows を実行しているコンピューターから、Remote Desktop Protocol (RDP) を使用して、Microsoft Windows を実行している Amazon EC2 インスタンスに接続します。Linux を実行しているコンピューターから接続している場合は、[rdesktop](http://www.rdesktop.org/) を使用して Microsoft Windows を実行している Amazon EC2 インスタンスに接続します。詳細については、AWS Web サイトにある「Windows インスタンス用 Amazon EC2 ユーザーガイド」の[「Windows インスタンスへの接続」](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/connecting_to_windows_instance.html)を参照してください。

1. [Amazon EC2 コンソール](https://console.aws.amazon.com/ec2/) (https://console.aws.amazon.com/ec2/) に移動します。
2. リージョン選択のところで、インスタンスをローンチした場所を選択します。
3. EC2 ダッシュボードで **\[インスタンス\]** をクリックします。
4. インスタンスの隣にあるチェックボックスを有効化し、**\[アクション\]** メニューで **\[接続\]** をクリックします。
5. **\[インスタンスに接続\]** ダイアログ ボックスで **\[Remote Desktop ファイルのダウンロード\]** をクリックし、インスタンスに接続するための構成を含む .rdp ファイルを作成します。この .rdp ファイルは、作成した Elastic IP アドレスにて指定した、VPC のパブリック IP アドレスに接続する構成になっています。
6. **\[パスワードの入手\]** をクリックし、以前に作成したキー ペア用の .pem ファイルを選択します。これにより、キー ペアの情報を元にして秘密鍵が入力されます。
7. **\[パスワードの復号化\]** をクリックします。パスワードが表示される際、パブリック DNS アドレス、ユーザー名 (Administrator など)、パスワードを控えておきます。
8. 以前にダウンロードした .rdp ファイルをダブルクリックします。
9. **\[接続\]** をクリックします。(発行者が不明であるという内容のメッセージはすべて無視して結構です)
10. 数ステップ前に控えておいたユーザー名とパスワードを入力し、**\[OK\]** をクリックします。
11. リモート接続の発行者が不明であるという内容の警告はすべて無視しても大丈夫です。**\[はい\]** をクリックして接続します。

## ステップ 6: Tableau Server をインストールする

EC2 インスタンスにログインしている状態なので、ここで Tableau Server をインストールできます。他のどのコンピューターでも、EC2 インスタンスをインストールする流れは同じです。手順については、[「インストールと構成」](https://help.tableau.com/current/server/ja-jp/install.htm)を参照してください。

Tableau Server をインストールし、Tableau Server の管理者アカウントを作成してサインインしたら、[ユーザーを追加](https://help.tableau.com/current/server/ja-jp/users_add.htm)できます。

Tableau Server クラスタを実行する場合は、追加の Tableau Server を追加の Amazon EC2 インスタンスにインストールします。詳細については、[「Tableau Server を AWS に分散環境で自己展開」](https://help.tableau.com/current/server/ja-jp/ts_aws_multiple_server.htm)を参照してください。