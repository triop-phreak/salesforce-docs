---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 72d9045379db4c9b20153a78d224f3d3733468b333158e59f0f32bb3c2ab484b
title: Azure での Runtime Fabric のインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/install-azure.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-azure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a58b4f02d0e9b5d7f02ae5b09d2ce69e3ad47abff7cfcc82c2a05db64264eac7
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Azure での Runtime Fabric のインストール

このトピックでは、Azure アカウントで VM/ベアメタルの Anypoint Runtime Fabric をインストールする方法について説明します。Amazon Elastic Kubernetes Service (Amazon EKS)、Azure Kubernetes Service (AKS)、または Google Kubernetes Engine (GKE) を使用して​[自己管理型 Kubernetes の Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-self-managed)​ をインストールすることもできます。

## [](#始める前に)始める前に

Azure で VM/ベアメタルの Anypoint Runtime Fabric をインストールするには、次の要件を満たしていることを確認してください。

- [Runtime Manager で Runtime Fabric を作成](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm)​している。
- [「VM/ベアメタルの Runtime Fabric の共有責任」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/#shared-responsibility-for-on-premises-runtime-fabric)​ドキュメントを確認済みである。インフラストラクチャがハードウェア、オペレーティングシステム、ネットワークの最小要件を満たしていない場合、Runtime Fabric は正常に動作できません。
- 組織の運用チーム、ネットワークチーム、セキュリティチームが参加している。​[「Anypoint Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​を参照してください。
- Anypoint ユーザーアカウントに「​**Manage Runtime Fabrics (Runtime Fabric の管理)**​」権限がある。
- Azure ユーザーに VM、ディスク、仮想ネットワーク、ネットワークセキュリティグループを作成するためのアクセス権がある。
- Azure アカウントにインフラストラクチャをプロビジョニングする十分なクォータがある。
- VM の公開 IP を使用することが組織で許可されていない場合、既存の仮想ネットワークを使用することが必要になる場合もあります。 既存の仮想ネットワークを参照するように Azure Resource Manager テンプレートを変更します。
- 環境で実行されているすべてのウイルス対策エージェント (McAfee など) が無効化されている。
- Azure ベアメタル上では Runtime Fabric は論理ボリュームマネージャー (LVM) を使用する RHEL のインスタンスのみをサポートします。Azure ベアメタル上の LVM を使用しない RHEL インスタンスはサポートされません。

## [](#runtime-fabric-のインストール)Runtime Fabric のインストール

インストールパッケージの一部として提供される Azure Resource Manager テンプレートは参照のみを目的とするものであり、これを、本番以外または本番の Runtime Fabric インストールでそのまま使用しないでください。このテンプレートを確認し、ニーズを満たすようにカスタマイズする必要があります。VM/ベアメタルの Runtime Fabric は、​[「Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​の最小要件以上が提供されている限りサポートされます。

助言が必要な場合は、MuleSoft 担当者までお問い合わせください。

VM/ベアメタルの Runtime Fabric をインストールする前に、Runtime Manager から Azure Resource Manager テンプレートをダウンロードします。

1. Anypoint Platform から \[Runtime Manager\] に移動します。
2. **\[Runtime Fabric\]**​ を選択します。
3. 作成した Runtime Fabric をクリックします。その状態は \[​`Activating`​ (有効化中)\] になっている必要があります。
4. **\[Download files (ファイルをダウンロード)\]**​ リンクをクリックします。
5. ファイルがダウンロードされたら、​`rtf-install-scripts.zip`​ ファイルを展開します。
    
    `rtf-install-scripts\azure`​ ディレクトリには、以下のインストールファイルが含まれます。
    
    - `ARM-template-dev.template`​: 開発設定に必要なインフラストラクチャを記述するサンプル Azure Resource Manager テンプレート。
    - `ARM-template-prod.template`​: 本番設定に必要なインフラストラクチャを記述するサンプル Azure Resource Manager テンプレート。
    - `generate-templates.sh`​: Mule Enterprise ライセンスダイジェストと初期化スクリプトを Azure Resource Manager テンプレートに挿入するために使用されるシェルスクリプト。このスクリプトは、Azure にデプロイするときに使用する JSON テンプレートを出力します。
        
        提供されたサンプルテンプレートをコピーして、対象のトポロジーとインフラストラクチャ要件に基づいて変更します。

## [](#mule-ライセンスキーの-base64-でのエンコード)Mule ライセンスキーの Base64 でのエンコード

`generate-templates.sh`​ スクリプトを実行して、Azure Resource Manager テンプレートに Mule Enterprise ライセンスキーを追加します。 これらのテンプレートは、必要なインフラストラクチャをプロビジョニングするために使用されます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Windows の場合、シェルターミナルエミュレーター (cygwin など) や Unix ベースのコンピューターが必要です。</td></tr></tbody></table>

1. 組織の Mule Enterprise ライセンスキーファイル (​`license.lic`​) を見つけ、必要に応じて Unix 環境に転送します。
2. ターミナル・シェルを開き、​`azure`​ サブディレクトリに移動します。
3. 以下をテキストエディターをコピーします。
    
    RTF\_MULE\_LICENSE='' \\
    ./generate-templates.sh
4. ターミナルを使用して、Mule Enterprise ライセンスキーを base64 にエンコードし、コンテンツを ​`RTF_MULE_LICENSE`​ の値としてテキストエディターに貼り付けます。
    
    base64 -w0 license.lic # Linux
    
    base64 -b0 license.lic # OSX / MacOS
5. テキストエディターからコマンドをコピーし、​`azure`​ ディレクトリを参照するターミナルで実行します。
6. `azure`​ ディレクトリの ​`ARM-template-dev.json`​ および ​`ARM-template-prod.json`​ ファイルの生成された出力を確認します。

## [](#arm-テンプレートをデプロイする)ARM テンプレートをデプロイする

生成された ARM テンプレートを実行して、Azure アカウントでインフラストラクチャをプロビジョニングします。次の手順では、Azure Portal を介してテンプレートを実行する方法について説明します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">VM をプロビジョニングするには、PEM ファイルとして非公開キーと公開キーが必要です。これは、SSH (Secure Shell) を介した VM へのセキュアなアクセスを有効にするのに必要です。</td></tr></tbody></table>

1. [Azure Portal](https://portal.azure.com)​ にログインします。
2. **\[リソースの作成\]**​ に移動します。
3. \[​**Marketplace を検索**​\] 検索バーから「​**テンプレートのデプロイ**​」と入力します。
4. ウィンドウの下部で ​**\[作成\]**​ をクリックします。
5. **\[エディターで独自のテンプレートをビルド\]**​ を選択します。
6. エディターの上部のバーで、​**\[ファイルの読み込み\]**​ をクリックし、​`azure`​ ディレクトリから目的の Azure Resource Manager を選択します。JSON ファイルを選択する必要があります。
7. エディターにファイルのコンテンツが表示されたら、​**\[保存\]**​ をクリックします。
8. サブスクリプションの選択内容、リソースグループ、および環境のリージョンを確認します。通常、個別のリソースグループを作成する必要があります。
9. **\[設定\]**​ で、以下を入力します。
    
    <table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. Azure 設定</caption>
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
<p><code>Public Key</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>公開キーの文字列が含まれます。これにより、関連付けられている非公開キーを使用して各 VM に SSH で接続できます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>ssh rsa …​</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Anypoint Activation Data</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンコードされた Runtime Fabric アクティベーションデータを指定します。このデータにアクセスするには、Runtime Manager で Runtime Fabric を表示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NzdlMzU1YTktMzAxMC00OGE0LWJlMGQtMDdxxxx</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>SSH User Name</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各 VM への SSH 接続を確立するときに使用するユーザー名を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>rtf-user</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Controller Instance Type</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コントローラー VM ごとにプロビジョニングする Azure マシン種別を指定します。デフォルトは 2 コア、8 GB メモリです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Standard_D2s_v3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Worker Instance Type</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ワーカー VM ごとにプロビジョニングする Azure マシン種別を指定します。デフォルトは 2 コア、16 GB メモリです。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Standard_E2s_v3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Virtual Network CIDR</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仮想ネットワークに指定するアドレス範囲を指定します。必要に応じて、ネットワークスペシャリストにお問い合わせください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>172.31.0.0/16</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Virtual Network Subnet</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>仮想ネットワーク内で使用するサブネットのアドレス範囲を指定します。必要に応じて、システム管理者にお問い合わせください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>172.31.3.0/28</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Installer IP Address</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>インストーラー VM として機能するコントローラー VM を割り当てる IP アドレスを指定します。これは、指定されたサブネット範囲内の使用可能なアドレスである必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>172.31.3.4</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Availability Set Update Domains</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択された Azure リージョンでサポートされる更新ドメインの数を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Availability Set Fault Domains</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>選択された Azure リージョンでサポートされる障害ドメインの数を指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>3</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Pod Network CIDR</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッドネットワークに使用するカスタム CIDR ブロックを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>10.244.0.0/16</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>Service CIDR</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サービスネットワークに使用するカスタム CIDR ブロックを指定します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>10.100.0.0/16</code></p>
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
</tbody>
</table>
    
    VM/ベアメタルの Runtime Fabric では、インバウンドロードバランサーは共有モードまたは専用モードで実行されます。
    
    - **\[Shared Mode (共有モード)\]**​ では、内部ロードバランサーの CPU コア数とメモリ量を指定できます。共有モードでは、内部ロードバランサーはコントローラーノード全体に分散されます。 **\[Shared Mode (共有モード)\]**​ はデフォルトの設定です。
    - **\[Dedicated Mode (専用モード)\]**​ では、すべての使用可能なリソースが内部ロードバランサー専用であることが指定されます。このため、CPU コア数およびメモリ量を選択することはできません。専用モードでは、内部ロードバランサーは専用の内部ロードバランサーノードにデプロイされます。
        
        詳細は、​[「Runtime Fabric の管理」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/manage-index)​を参照してください。
10. ページの下部で ​**\[使用条件\]**​ を確認して選択し、​**\[購入\]**​ をクリックします。
    
    クラスターを形成するすべてのサーバーに VM/ベアメタルの Runtime Fabric がインストールされます。このプロセスは完了するまでに時間がかかります。完了すると、Runtime Manager に表示される Runtime Fabric の状況が \[​`Active`​ (アクティブ)\] に代わります。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="ulist">
<ul>
<li>
<p>デフォルトでは、ARM テンプレートは各 VM の公開 IP アドレスを定義するように設定されています。必要に応じて、テンプレートを変更して ​<code>publicIPAddresses</code>​ を削除します。</p>
</li>
<li>
<p>内部ロードバランサーは、共有モードの場合はコントローラーノード全体に分散され、専用モードの場合は内部ロードバランサーノードにデプロイされます。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

## [](#インストールの進行状況の監視)インストールの進行状況の監視

Azure プロビジョニングプロセスを実行するには、次の手順に従います。

1. Azure Portal の左側のナビゲーションバーで、​**\[リソース グループ\]**​ をクリックします。
2. Runtime Fabric インフラストラクチャをプロビジョニングするために使用するリソースグループを選択します。
3. **\[デプロイ\]**​ の ​**\[概要\]**​ ペインで、下のリンクをクリックします。このリンクは、​`1 Deploying`​ のように表示されます。
4. デプロイメント名 ​**\[Microsoft.Template\]**​ をクリックします。

インフラストラクチャとその状況のリストが表示されます。​**\[更新\]**​ ボタンをクリックして、ペインと状況を更新します。

インストール中に進行状況を参照するには、各 VM の出力ログを確認します。

1. VM へのシェル (SSH セッション) を開きます。
2. `/var/log/rtf-init.log`​ にある出力ログを確認します。
    
    tail -f /var/log/rtf-init.log

各 VM の同じログを確認して、その進行状況を参照できます。

インストールが正常に完了したら、​`/opt/anypoint/runtimefabric/.state/init-complete`​ ファイルが作成されます。

## [](#一般的なエラー)一般的なエラー

Azure アカウントで設定されているポリシーや定義されているクォータによっては、プロビジョニングプロセスでエラーが発生することがあります。ARM テンプレートは、組織で設定されているポリシーに合わせて変更できます。 必要に応じて、ネットワーク管理者にお問い合わせください。

- **最大コアクォータの超過:**​ Azure サポートにチケットを登録して、デプロイメントリージョンのクォータを増やします。十分なクォータがあると思われる場合、増加しているクォータで正しいリージョンが選択されていることを確認します。または、アカウントに固有になるようにリソースグループ名を変更します。
- **ネットワークポリシー違反:**​ デフォルトでは、Azure リソーステンプレートで定義されるネットワークセキュリティグループは、サブネットレベルおよび各 VM の NIC で関連付けられます。会社のポリシーによっては、テンプレートを調整して関連付けを削除することが必要になる場合もあります。

## [](#オペレーションセンターへのアクセス)オペレーションセンターへのアクセス

インストールが正常に完了したら、オペレーションセンターにログインして Runtime Fabric インフラストラクチャの状況を表示します。オペレーションセンターへのアクセスとオペレーションセンターのユーザー名とパスワードの決定については、​[「Anypoint Runtime Fabric でのオペレーションセンターの使用」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/using-opscenter)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デフォルトでは、Resource Manager スクリプトでは、オペレーションセンターポートをインターネットに公開しないように Azure ネットワークセキュリティグループが設定されています。公開 IP を使用してオペレーションセンターでクラスターを管理するには、公開 IP でコントローラーノードをプロビジョニングする必要があります。ポート 32009 での TCP 接続に対して 0.0.0.0 インターネットアクセスを許可するようにネットワークセキュリティグループを更新します。</td></tr></tbody></table>

## [](#インストール後の設定)インストール後の設定

Anypoint Runtime Fabric にアプリケーションをデプロイする前に、次の手順を実行する必要があります。

- [Anypoint Runtime Fabric でのビジネスグループと環境の関連付け](https://docs.mulesoft.com/jp/runtime-fabric/1.13/associate-environments)
- [Anypoint Runtime Fabric でのインバウンドトラフィックの有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)
- [Anypoint Runtime Fabric でのログ転送の設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)
- [Anypoint Runtime Fabric でのアラートの設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)