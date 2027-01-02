---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 14bda0d6f598c5868661ebdae1cda5d4730df93c3ac4dc9424da9d2226f35813
title: AWS の前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/prereq-aws-terraform.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-aws-terraform
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a23210cd3d98b2a4ef830b541fbdc4161a7b7d9754e88a4dc02b83d6ee4b49aa
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# AWS の前提条件

Amazon Web Services (AWS) を使用する場合は、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) を AWS にインストールするのに必要なリソースを作成する必要があります。Anypoint Platform PCE は、AWS の本番環境で 4 ノード設定と 7 ノード設定をサポートします。

ベアメタルサーバーでインストールを開始する場合には、この情報は不要です。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">以下の作業は、インフラストラクチャチームか、または AWS のシステム管理者レベルの知識を持つ人が実行する必要があります。必要に応じて、MuleSoft の担当者に連絡して支援を求めてください。</td></tr></tbody></table>

## [](#aws-アカウントの権限とリソース)AWS アカウントの権限とリソース

AWS に Anypoint Platform PCE をインストールするためのアカウントの権限とリソースは次のとおりです。

- AWS アカウントは、​`EC2FullAccess`​ 権限と ​`S3FullAccess`​ 権限が付与された AWS キーを持っている必要があります。
- AWS 環境を作成すると、以下のリソースが作成されます。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 1. AWS で作成されるリソース</caption>
<colgroup>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">AWS リソース</th>
<th class="tableblock halign-left valign-top">必要な数 (4 ノード)</th>
<th class="tableblock halign-left valign-top">必要な数 (7 ノード)</th>
<th class="tableblock halign-left valign-top">Anypoint Monitoring (省略可能)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">m5.8xlarge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">m5.2xlarge</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルートディスク (500 IOPS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EBS ボリューム (1500 IOPS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">14</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">EBS ボリューム (3000 IOPS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">14</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Amazon ELB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">t2.medium</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">0</p></td>
</tr>
</tbody>
</table>

## [](#aws-プロビジョナーを実行する)AWS プロビジョナーを実行する

MuleSoft は、AWS アカウント用のリソースをプロビジョニングするための Docker イメージを提供しています。また、「カスタムプロビジョニングスクリプト」のセクションで説明されているように、プロビジョニングされたインスタンス上で追加のカスタムシェルスクリプトを実行することもできます。

1. インターネットにアクセスできるいずれかの VPC 上の AWS アカウントで、最初のインスタンス (t2.small) を作成します。
    
    このインスタンスは、クラスターを実際にプロビジョニングします。デフォルトで Docker がインストールされている AMI を使用するか、または AWS を作成した後で Docker を手動でインストールする必要があります。
    
    Docker がインストールされていてインターネットにアクセスできる他のマシンからプロビジョナーをリモート実行することもできます。
2. Private Cloud Provisioner (PCP) の Docker イメージを次の URL からダウンロードします。
    
    `[https://anypoint-anywhere.s3.amazonaws.com/pcp/private-cloud-provisioner-3.1.14.tar.gz?Signature=jB4UiQgzsSSE3iyaPWYNJ67dCyM%3D&AWSAccessKeyId=AKIAI6LBJNQFR2V3CQWQ&Expires=1801445392](https://anypoint-anywhere.s3.amazonaws.com/pcp/private-cloud-provisioner-3.1.14.tar.gz?Signature=jB4UiQgzsSSE3iyaPWYNJ67dCyM%3D&AWSAccessKeyId=AKIAI6LBJNQFR2V3CQWQ&Expires=1801445392)`
3. プロビジョナーの Docker イメージを SCP でインスタンスにコピーします。
    
    scp -i <guest>.pem ~/Downloads/private-cloud-provisioner-3.1.14.tar.gz ec2-user@W.X.Y.Z:/home/ec2-user
4. SSH でインスタンスにログインします。
    
    ssh -i 'anypoint.pem' ec2-user@W.X.Y.Z
5. 以下の値を使用して、環境の詳細情報を定義した変数ファイル (pce.env) を作成します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 2. 必須の環境変数</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Name (名前)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_ACCESS_KEY_ID</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Terraform が AWS アカウントにアクセスするための AWS アクセス ID を指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_SECRET_ACCESS_KEY</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Terraform が AWS アカウントにアクセスするための AWS アクセスキーを指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_SESSION_TOKEN</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">一時的な AWS セッショントークンがあれば指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_KEY_NAME</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS SSH キーを指定します。​<code>.pem</code>​ 拡張子は省略してください。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_REGION</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Terraform がクラスターを作成する AWS リージョンを指定します (例: <code>us-east-2</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_ssh_user=&lt;​SSH_USER​&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSH ユーザーを指定します (例: <code>ec2-user</code> ​<code>centos</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_trusted_cidrs_list</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境からアクセスできる信頼済み CIDR のリスト。​<code>[0.0.0.0/0]</code>​ を使用して、インターネットに対してクラスターを開きます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TELEKUBE_CLUSTER_NAME</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターの名前と対応する AWS リソースを指定します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TELEKUBE_NODE_PROFILES</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>node</code>​ に設定する必要があります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TELEKUBE_NODE_PROFILE_COUNT​_node</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスター内のノードの名前を指定します。可能な値は ​<code>4</code>​ と ​<code>7</code>​ です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TELEKUBE_NODE_PROFILE_INSTANCE_TYPE​_node</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>m5.2xlarge</code>​ でなければなりません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TELEKUBE_NODE_PROFILE_COUNT​_node_amv</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスター内の AMV アドオンのノードの数を指定します。AMV アドオンをインストールするように予定している場合は、​<code>3</code>​ である必要があります。それ以外の場合は省略します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TELEKUBE_NODE_PROFILE_INSTANCE_TYPE​_node_amv</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">AMV アドオンをインストールするように予定している場合は、​<code>m5.8xlarge</code>​ である必要があります。それ以外の場合は省略します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_high_performance_disks</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">本番環境では ​<code>true</code>​ に設定する必要があります。</p></td>
</tr>
</tbody>
</table>
    
    以下の省略可能な環境変数も定義できます。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 3. 省略可能な環境変数</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Name (名前)</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_ami_name</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスで使用する AMI 名を指定します。AMI ID ​<strong>ではなく</strong>​ AMI 名を使用してください。  <strong>追加のボリュームが AMI によりプロビジョニングされないようにします</strong>​。この変数を設定しないと、プロビジョナーはデフォルトの AMI として ​<code>RHEL-8.3.0_HVM-20201031-x86_64-0-Hourly2-GP2</code>​ を使用します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_monitoring=&lt;true or false&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true であれば CloudWatch で基本インスタンスアラームを作成します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_use_bastion=&lt;true or false&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true であれば、パブリックサブネットに (ASG を使用して) 小さいインスタンスをジャンプボックスとして作成し、公開 IP アドレスを関連付けて、プライベートサブネットでクラスターインスタンスを起動します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_internal=&lt;true or false&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">true の場合、クラスターインスタンスはプライベートサブネットで起動し、公開 IP は関連付けられません。また、プロビジョニングされたロードバランサーは内部専用となります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_VPC_ID​=&lt;​VPC_ID​&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すでにインターネットゲートウェイが接続されている既存の VPC を指定します。この場合でも、サブネットは既存の VPC 内でプロビジョニングされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">AWS_VPC_CIDR​=&lt;​VPC_CIDR​&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロビジョニングする新しい VPC 用に希望する CIDR を渡せるようにします。(この場合は ​AWS_VPC_ID​ は渡さないでください。)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_aws_selected_subnets_ids=&lt;​SUBNETS_IDS​&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インスタンスが起動されるサブネットの ID のリストを渡せるようにします。自身のサブネットを再利用する場合は、ルートテーブル、NAT ゲートウェイ、およびインターネットゲートウェイをセットアップする必要があります (例: <code>["subnet-0a17317984065f98f", "subnet-0600b4befb27c7949", "subnet-02103e0c935eff75a"]</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_subnets=&lt;​PRIVATE_SUBNETS_CIDR​s&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロビジョニングする新しいサブネット用に希望する CIDR ブロックを任意で渡せるようにします。リージョンのアベイラビリティゾーン数と、クラスター用に選択したノード数の間における最小の数値を正確に渡す必要があります (例: <code>'["10.1.0.0/24", "10.1.1.0/24", "10.1.2.0/24"]'</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_public_subnets=&lt;​PUBLIC_SUBNETS_CIDR​s&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロビジョニングする新しいサブネット用に希望する CIDR ブロックを任意で渡せるようにします。リージョンのアベイラビリティゾーン数と、クラスター用に選択したノード数の間における最小の数値を正確に渡す必要があります (例: <code>'["10.1.3.0/24", "10.1.4.0/24", "10.1.5.0/24"]'</code>​)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TF_VAR​_role_tag_value=&lt;​AWS_TAG_VALUE_FOR_ROLE_LABEL​&gt;</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての AWS リソースに適用される role タグ値を指定できるようにします。</p></td>
</tr>
</tbody>
</table>
6. プロビジョナーの Docker イメージをローカル Docker レジストリに読み込みます。
    
    docker load -i private-cloud-provisioner-4.0.13.tar.gz
7. ドライランテストを実行します。
    
    docker run --rm --env-file pce.env artifacts.msap.io/mulesoft/core-paas-private-cloud-provisioner:v4.0.13 dry-run
8. プロビジョナーを実行します。
    
    docker run --rm --env-file pce.env artifacts.msap.io/mulesoft/core-paas-private-cloud-provisioner:v4.0.13 cluster-provision
    
    プロビジョナーが正常に実行されると、環境に関する情報 (IP アドレス、ロードバランサーの DNS 名など) が表示されます。
9. インスタンスに /var/lib/bootstrap\_complete フォルダーが作成されていることをチェックして、プロビジョニングスクリプトが正常に実行されたことを確認します。

## [](#カスタムプロビジョニングスクリプト-省略可能)カスタムプロビジョニングスクリプト (省略可能)

PCE プロビジョナースクリプトの実行前または実行後に (あるいはその両方で) プロビジョニングされたインスタンス上でカスタムシェルスクリプトを実行できます。プロビジョナーの前に実行する場合は ​`pre-user-data`​ フォルダー、後に実行する場合は ​`post-user-data`​ フォルダーに、名前に .sh 拡張子の付いたシェルスクリプトを配置してください。Docker の実行コマンドで、次のようにボリュームをマウントします。

docker run --rm -v $(pwd)/pre-user-data:/usr/local/bin/provisioner/terraform/external/pre-user-data -v $(pwd)/post-user-data:/usr/local/bin/provisioner/terraform/external/post-user-data --env-file pce.env artifacts.msap.io/mulesoft/core-paas-private-cloud-provisioner:v4.0.13 cluster-provision

## [](#インストール前にポート-61009-を開く)インストール前にポート 61009 を開く

GUI ベースのインストーラーを使用して Anypoint Platform PCE をインストールする場合は、インストーラーの実行前にこのポートを有効化する必要があります。インストーラーを実行する前に、AWS Web コンソールを使用して、クラスターのセキュリティグループでこのポートを開いてください。

## [](#リソースの破棄)リソースの破棄

プロビジョナーを使用して作成したすべてのリソースを、次の例のように ​`cluster-deprovision`​ コマンドを実行して破棄できます。環境ファイル内の ​`TELEKUBE_CLUSTER_NAME`​ 環境変数に、破棄する対象クラスターの正しい値が含まれていることを確認します。

docker run --rm --env-file pce.env artifacts.msap.io/mulesoft/core-paas-private-cloud-provisioner:v4.0.13 cluster-deprovision

## [](#トラブルシューティング)トラブルシューティング

AWS リソースの作成時に問題が発生した場合は、以下の情報を確認してください。

- 403 Forbidden (403 閲覧禁止)

キーのポリシーによっていずれかの EC2 または S3 リソースへのアクセスが拒否されていないか確認します。AWS CLI で、キーを指定して次の基本コマンドが実行できることを確認してください。

aws sts get-caller-identity

- Limit exceeded (制限を超えました)

AWS アカウントで作成できるリソース量に制限が設定されている可能性があります。使用していないリソースをいくつか削除するか、または AWS に上限値を増やすように依頼してください。

- AMI not found (AMI が見つかりません)

環境変数で AMI ID ではなく AMI 名を指定していることを確認してください。

## [](#関連情報)関連情報

- [ハードウェア前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)
- [ソフトウェアの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software)
- [ネットワークの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network)
- [NFS サーバーの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)
- [インストール前の検証](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-gravity-check)
- [Terraform のインストール](https://www.terraform.io/intro/getting-started/install.html)
- [AWS Cloud 上の Linux Bastion ホスト: クイックスタートリファレンスデプロイ](https://docs.aws.amazon.com/quickstart/latest/linux-bastion/welcome.html)