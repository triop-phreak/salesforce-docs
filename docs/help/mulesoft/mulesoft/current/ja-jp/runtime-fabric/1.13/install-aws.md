---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 42c1ddeaaf31d25367cbfc59bb97126c02149cf6c67975c09676b83a6b45722d
title: AWS での Runtime Fabric のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/install-aws.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 79d9fc62ba00eed11de8b60f6f3f024d9649226f549fb669612cbe524296acdd
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# AWS での Runtime Fabric のインストール

このトピックでは、AWS アカウントで VM/ベアメタルの Anypoint Runtime Fabric をインストールする方法について説明します。AWS EKS を使用して​[自己管理型 Kubernetes の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-self-managed)​ をインストールすることもできます。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-warning" title="Warning"></i>
</td>
<td class="content">
<div class="paragraph">
<p>Runtime Fabric をインストールする前に、​<a href="https://docs.mulesoft.com/jp/runtime-fabric/1.13/#shared-responsibility-for-on-premises-runtime-fabric" class="xref page">「VM/ベアメタルの Runtime Fabric の共有責任」</a>​を参照してください。インフラストラクチャがハードウェア、オペレーティングシステム、ネットワークの最小要件を満たしていない場合、VM/ベアメタルの Runtime Fabric は正常に動作しません。</p>
</div>
<div class="paragraph">
<p>組織の運用チーム、ネットワークチーム、セキュリティチームが関与する必要があります。​<a href="https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs" class="xref page">「Anypoint Runtime Fabric インストールの前提条件」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#始める前に)始める前に

AWS で VM/ベアメタルの Anypoint Runtime Fabric をインストールするには、次の要件を満たしていることを確認してください。

- [Runtime Manager で Runtime Fabric を作成](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm)​している。
- Anypoint Platform ユーザーアカウントに「​**Manage Runtime Fabrics (Runtime Fabric の管理)**​」権限がある。
- マシンで Terraform を実行できる。
- AWS ユーザーに EC2 インスタンス、ディスク、VPC、セキュリティグループを作成するためのアクセス権がある。
    
    詳細は、​ [「IAM ポリシーシミュレーターを使用した IAM ポリシーのテスト」](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html)​を参照してください。
- AWS アカウントに Anypoint Runtime Fabric を実行するのに必要なインフラストラクチャの十分なクォータがある。これには、追加の VPC、EC2 インスタンス、ディスク、セキュリティグループ、および他の必要なリソースを作成する容量があることも含まれます。
- 仮想マシンをプロビジョニングするのに必要な [AWS キーペア](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html)​がある。このキーペアは、SSH (Secure Shell) を介した VM へのセキュアなアクセスを有効にするのに必要です。
- AWS 固有の環境変数 (​`AWS_ACCESS_KEY_ID`​、​`AWS_SECRET_ACCESS_KEY`​、​`AWS_SESSION_TOKEN`​、​`AWS_REGION`​、​`AWS_DEFAULT_REGION`​) へのアクセス権がある。これらは、Terraform スクリプトを実行するのに必要です。これらの値がわからない場合は、AWS 管理者にお問い合わせください。
- 環境で実行されているすべてのウイルス対策エージェント (McAfee など) が無効化されている。

## [](#mule-ライセンスキーの-base64-でのエンコード)Mule ライセンスキーの Base64 でのエンコード

Runtime Fabric をインストールするには、Mule ライセンスキーが Base64 でエンコードされている必要があります。組織の Mule Enterprise ライセンスキーファイル (​`license.lic`​) を見つけ、オペレーティングシステムに応じて以下を実行します。

1. MuleSoft から提供された新しい Mule ​`.lic`​ ライセンスファイルを Base64 でエンコードします。
    
    - MacOS では、次のコマンドをターミナルで実行します。
        
        BASE64\_ENCODED\_LICENSE=$(base64 -b0 license.lic)
    - Unix では、次のコマンドを実行します。
        
        BASE64\_ENCODED\_LICENSE=$(base64 -w0 license.lic)
    - Windows では、次のいずれかを選択します。
        
        - base64 ツールが含まれる WSL または Cygwin シェルを使用し、上記の Unix コマンドを使用します。
        - Windows git (​`C:\Program Files\Git\usr\bin`​) と一緒に含まれている ​`base64.exe`​ プログラムを使用します。
        - 次の Powershell コマンドを使用します。
            
            $BASE64\_ENCODED\_LICENSE=\[convert\]::ToBase64String((Get-Content -path "license.lic" -Encoding byte))

## [](#terraform-のインストール)Terraform のインストール

MuleSoft には、必要な AWS リソースをプロビジョニングするために実行する Terraform スクリプトが用意されています。プロビジョニングスクリプトは、自分のインストールに合わせて修正できます。たとえば、ディスクの暗号化や EBS ボリュームの暗号化を有効化できます。VM/ベアメタルの Runtime Fabric は、​[「VM/ベアメタルの Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​の最小要件以上が提供されている限りサポートされます。

次のいずれかの方法で Terraform スクリプトを実行できます。

- [Terraform](https://terraform.io/)​ をダウンロードして手動でマシンにインストールする。ターミナルで ​`terraform --version`​ を実行して、インストールされた Terraform のバージョンが ​`0.12.6`​ 以降であることを確認します。
- Docker 内で Terraform を使用する。

### [](#terraform-スクリプトをダウンロードする)Terraform スクリプトをダウンロードする

1. Anypoint Platform にサインインし、\[Runtime Manager\] に移動します。
2. 左側のナビゲーションペインで、​**Runtime Fabric**​ を選択します。
3. Runtime Fabric の名前をクリックします。その状態は \[Activating (有効化中)\] になっている必要があります。
4. **\[Download files (ファイルをダウンロード)\]**​ をクリックします。
5. ダウンロードが完了したら、​`rtf-install-scripts.zip`​ ファイルを展開します。

## [](#vmベアメタルの-runtime-fabric-のコンテンツ)VM/ベアメタルの Runtime Fabric のコンテンツ

`rtf-install-scripts`​ フォルダー内には、以下が含まれる ​`aws`​ フォルダーがあります。

- `fabric.tf`​: AWS アカウントでインフラストラクチャをプロビジョニングする Terraform スクリプト。
- `network_ingress.tf`​: ネットワークイングレスに使用されるセキュリティグループルールを含む Terraform スクリプト。
- `network_egress.tf`​: ネットワークエグレスに使用されるセキュリティグループルールを含む Terraform スクリプト。
- `installer_env.sh`​: インストール中にリーダーとして機能するコントローラー VM に追加される環境変数のシェルスクリプト。
- `controller_env.sh`​: 他のコントローラー VM に追加される環境変数のシェルスクリプト。
- `worker_env.sh`​: ワーカー VM に追加される環境変数のシェルスクリプト。
- `README.md`​: インストール手順が含まれるマークダウンファイル。

## [](#fabric-tf-スクリプトの変更)`fabric.tf`​ スクリプトの変更

Terraform を実行する前に、特定の環境が反映されるように ​`fabric.tf`​ スクリプトを変更します。次の表には、必須の環境変数と省略可能な環境変数が記載されています。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>環境に応じて、以下の表に記載されていない、​<code>fabric.tf</code>​ 内で指定される環境変数を変更することが必要になる場合もあります。これは、既存の AWS リソース (既存の VPC など) を使用する必要がある場合に多くみられます。</p>
</div>
<div class="paragraph">
<p>VM/ベアメタルの Runtime Fabric では、インバウンドロードバランサーは共有モードまたは専用モードで実行されます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>[Shared Mode (共有モード)]</strong>​ では、内部ロードバランサーの CPU コア数とメモリ量を指定できます。共有モードでは、内部ロードバランサーはコントローラーノード全体に分散されます。  <strong>[Shared Mode (共有モード)]</strong>​ はデフォルトの設定です。</p>
</li>
<li>
<p><strong>[Dedicated Mode (専用モード)]</strong>​ では、すべての使用可能なリソースが内部ロードバランサー専用であることが指定されます。このため、CPU コア数およびメモリ量を選択することはできません。専用モードでは、内部ロードバランサーは専用の内部ロードバランサーノードにデプロイされます。</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>詳細は、​<a href="https://docs.mulesoft.com/jp/runtime-fabric/1.13/manage-index" class="xref page">「Runtime Fabric の管理」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

### [](#必須の環境変数)必須の環境変数

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変数</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>activation_data</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンコードされた Runtime Fabric アクティベーションデータ。このデータにアクセスするには、Runtime Manager で Runtime Fabric を表示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NzdlMzU1YTktMzAxMC00OGE0LWJlMGQtMDdxxxx</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>key_pair</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイ先の AWS リージョンのキーペアの名前。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>my-keypair</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>enable_public_ips</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インストーラーで各 VM の公開 IP アドレスを作成するかどうかを指定します。公開 IP を使用すると、ネットワークから直接 VM に ​<code>ssh</code>​ で接続できます。この値が ​<code>false</code>​ (デフォルト) に設定されている場合、各 VM はその VPC で設定されたプライベートネットワークにしかアクセスできません。​<code>false</code>​ を指定する場合、VM へのシェル/SSH アクセス権を取得する方法についてネットワーク管理者と相談していることを確認してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>controllers</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロビジョニングするコントローラー VM の数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>workers</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロビジョニングするワーカー VM の数。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mule_license</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織の Mule Enterprise ライセンスキー (​<code>license.lic</code>​) を Base64 でエンコードしたコンテンツ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
</tbody>
</table>

### [](#省略可能な環境変数)省略可能な環境変数

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">変数</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>block_aws_metadata_svc</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ホストのオペレーティングシステムで AWS メタデータサービスをブロックするブール変数。デフォルト値は ​<code>false</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>controllers</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロビジョニングするコントローラーマシンの数。デフォルト値は ​<code>3</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>5</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>disable_selinux</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ホストのオペレーティングシステムで SELinux を無効化/有効化するブール変数。デフォルト値は ​<code>true</code>​ で、SELinux を無効にします。
 <br>
 <br>
ホストオペレーティングシステムが RHEL 8 の場合、インストールに失敗するため、​<code>false</code>​ に設定しないでください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>enable_public_ips</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>公開 IP アドレスを指定する必要があるかどうかを示すブール変数。デフォルト値は ​<code>false</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>existing_subnet_ids</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS 内の既存のサブネット ID のリスト。既存のネットワークにインストールする場合に必要になります。インストーラーは、新しいサブネットを作成せずにこれらのサブネットを使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>existing_vpc_id</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>既存の AWS Virtual Private Cloud (VPC) の VPC ID。既存の VPC にインストールする場合に必要になります。インストーラーは、新しい VPC を作成せずにこの VPC を使用します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>http_proxy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンド HTTP 要求を転送する HTTP プロキシサーバーのホスト名およびポート。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1.1.1.1:80</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>installer_url</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric インストーラーパッケージの URL。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>kubernetes_api_cidr_blocks</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Kubernetes API へのアクセスを可能にする CIDR 範囲。デフォルトは空の配列 ​<code>[]</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>monitoring_proxy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SOCKS5 プロキシサーバーがメトリクスとログを Anypoint Monitoring に転送するためのホスト名とポート、および省略可能なユーザー名とパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>user:pass@1.1.1.2:800</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>mule_license</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Mule ライセンスの base64 コンテンツ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>no_proxy</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシをバイパスする必要があるホストのカンマ区切りリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1.1.1.1,no-proxy.com</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>ops_center_cidr_blocks</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オペレーションセンター UI へのアクセスを可能にする CIDR 範囲。デフォルトは空の配列 ​<code>[]</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>pod_network_cidr_block</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムポッド CIDR ブロックのサポートを提供します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>10.244.0.0/16</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>service_cidr_block</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムサービス CIDR ブロックのサポートを提供します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>10.100.0.0/16</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>service_uid</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各 Runtime Fabric サービスを実行するユーザー ID を表す整数。「planet」という名前のユーザーを作成するデフォルトの動作を上書きします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1000</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>service_gid</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各 Runtime Fabric サービスを実行するときに使用されるグループ ID を表す整数。「planet」という名前のグループを作成するデフォルトの動作を上書きします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>900</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>workers</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロビジョニングするワーカーマシンの数。デフォルト値は ​<code>3</code>​ です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>5</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>private_interface</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非公開 IP アドレスがネットワークインターフェースから検出されることを許可します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>eth0</code></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#aws-にアクセスする環境の設定)AWS にアクセスする環境の設定

Terraform スクリプトを実行するには、ターミナルで AWS API アクセスを設定する必要があります。​`AWS_ACCESS_KEY_ID`​、​`AWS_SECRET_ACCESS_KEY`​、および他の環境変数 (​`AWS_SESSION_TOKEN`​、​`AWS_REGION`​、​`AWS_DEFAULT_REGION`​ など) の値を定義します。これらは、アカウントの AWS API にアクセスするのに必要です。

これらが正しく設定されていることを確認するには、​`aws-cli`​ ツールを実行できる必要があります (マシンにインストールされている場合)。

## [](#terraform-スクリプトの実行)Terraform スクリプトの実行

AWS 環境が反映されるように ​`fabric.tf`​ を変更したら、Terraform スクリプトを実行して VM/ベアメタルの Runtime Fabric をインストールします。

内部ロードバランサーは、共有モードの場合はコントローラーノード全体に分散され、専用モードの場合は内部ロードバランサーノードにデプロイされます。

### [](#terraform-の状態ファイル)Terraform の状態ファイル

Terraform は、実行時に状態ファイルを生成して、デプロイメントの詳細を取得します。以下の例では、状態ファイルが ​`tf-data/rtf.tfstate`​ にあります。Runtime Fabric インフラストラクチャを作成するたびに、個別の状態ファイルを作成および維持する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">状態ファイルは安全な場所に保管してください。このファイルは、このデプロイメントを変更する場合 (ワーカーまたはコントローラー VM の数をスケールする場合など) に必要になります。</td></tr></tbody></table>

### [](#ネイティブ-terraform-を使用して実行する)ネイティブ Terraform を使用して実行する

1. `../rtf-install-scripts/aws/`​ ディレクトリに移動します。このディレクトリから Terraform を実行する必要があります。
2. Terraform を初期化します (これを 1 回のみ実行します)。
    
    terraform init
3. 次のスクリプトをテキストエディターをコピーします。
    
    terraform apply \\
      -var activation\_data='' \\
      -var key\_pair='' \\
      -var enable\_public\_ips='' \\
      -var controllers='3' \\
      -var workers='3' \\
      -var mule\_license='' \\
      -state=tf-data/rtf.tfstate
4. 上記の環境変数の表のデータを使用して、これを変更します。
5. ターミナルに上記の必須の AWS 固有の環境変数へのアクセス権があることを確認します。
    
    AWS 認証に関するエラーが発生した場合、変数の確認と Terraform コマンドの実行で同じターミナルウィンドウを使用していることを確認してください。
6. スクリプトを実行します。
    
    Terraform スクリプトは、インフラストラクチャをプロビジョニングして、各 VM でインストールスクリプトを実行します。インストールスクリプトが完了すると、Runtime Manager の Runtime Fabric の状況が ​**\[Active (アクティブ)\]**​ に更新されます。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップにより、クラスターを形成するすべてのサーバーに VM/ベアメタルの Runtime Fabric がインストールされます。完了するまでに 15 ～ 25 分以上かかることがあります。</td></tr></tbody></table>

### [](#docker-内での-terraform-の実行)Docker 内での Terraform の実行

1. `../rtf-install-scripts/`​ ディレクトリに移動します。このディレクトリから Terraform を実行する必要があります。​`dir`​ または ​`ls`​ コマンドを実行すると、​`aws`​ ディレクトリが他のディレクトリ (​`azure`​ や ​`manual`​ など) と共にリストされます。
2. Terraform を初期化します (これを 1 回のみ実行する必要があります)。
    
    docker run -v $(pwd):/src -w /src/aws \\
      -e AWS\_ACCESS\_KEY\_ID -e AWS\_SECRET\_ACCESS\_KEY -e AWS\_SESSION\_TOKEN \\
      hashicorp/terraform:0.12.6 init
3. 以下をテキストエディターをコピーします。
    
      -var activation\_data='' \\
      -var key\_pair='' \\
      -var enable\_public\_ips='' \\
      -var controllers='3' \\
      -var workers='3' \\
      -var mule\_license='' \\
      -state=tf-data/rtf.tfstate
4. 前記の環境変数の表のデータを使用して、この情報を変更します。
5. Terraform スクリプトを実行します。
    
    docker run -it -v $(pwd):/src -w /src/aws \\
      -e AWS\_ACCESS\_KEY\_ID -e AWS\_SECRET\_ACCESS\_KEY -e AWS\_SESSION\_TOKEN \\
      hashicorp/terraform:0.12.6 apply \\
      -var activation\_data='' \\
      -var key\_pair='' \\
      -var enable\_public\_ips='' \\
      -var controllers='3' \\
      -var workers='3' \\
      -var mule\_license='' \\
      -state=tf-data/rtf.tfstate
    
    - Terraform スクリプトは、インフラストラクチャをプロビジョニングして、各 VM でインストールスクリプトを実行します。インストールが完了すると、Runtime Manager に Runtime Fabric が ​**\[Active (アクティブ)\]**​ の状況で表示されます。
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このステップにより、クラスターを形成するすべてのサーバーに VM/ベアメタルの Runtime Fabric がインストールされます。完了するまでに 15 ～ 25 分以上かかることがあります。</td></tr></tbody></table>

## [](#インストールの進行状況の監視)インストールの進行状況の監視

インストール中に進行状況を参照するには、各 VM の出力ログを確認します。

1. 最初のコントローラー VM へのシェル (SSH セッション) を開きます。
2. 次のコマンドを使用して、​`/var/log/rtf-init.log`​ にある出力ログを確認します。
    
    tail -f /var/log/rtf-init.log

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">各 VM の同じログを確認して、その進行状況を参照できます。</td></tr></tbody></table>

インストールが正常に完了したら、インストーラーによって ​`/opt/anypoint/runtimefabric/.state/init-complete`​ ファイルが作成されます。

## [](#オペレーションセンターへのアクセス)オペレーションセンターへのアクセス

インストールが正常に完了したら、オペレーションセンターにログインして Runtime Fabric インフラストラクチャの状況を表示します。オペレーションセンターへのアクセスとオペレーションセンターのユーザー名とパスワードの決定については、​[「Anypoint Runtime Fabric でのオペレーションセンターの使用」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/using-opscenter)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デフォルトでは、Terraform スクリプトでは、オペレーションセンターポートをインターネットに公開しないように AWS セキュリティグループが設定されています。 公開 IP を使用してオペレーションセンターでクラスターを管理するには、​<code>enable_public_ips</code>​ 変数を使用して公開 IP でコントローラーノードをプロビジョニングする必要があります。セキュリティグループを調整して、 0.ポート 32009 での TCP 接続に対して 0.0.0.0 インターネットアクセスを許可する必要があります。</td></tr></tbody></table>

## [](#インストール後の設定)インストール後の設定

Anypoint Runtime Fabric にアプリケーションをデプロイする前に、次の手順を実行する必要があります。

- [Anypoint Runtime Fabric でのビジネスグループと環境の関連付け](https://docs.mulesoft.com/jp/runtime-fabric/1.13/associate-environments)
- [Anypoint Runtime Fabric でのインバウンドトラフィックの有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)
- [Anypoint Runtime Fabric でのログ転送の設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)
- [Anypoint Runtime Fabric でのアラートの設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)