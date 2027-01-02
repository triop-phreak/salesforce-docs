---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 13a634665cdf56d8e03e51b86651438840637d1e38016de5691e4cef5d1a80e5
title: 接続モードでユーザー名とパスワードを使用した登録と実行
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-conn-reg-run-up.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-conn-reg-run-up
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 54ca18f839f88ce32672df86296affa8f83961f0b15744e5a545b0fffea5072c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# 接続モードでユーザー名とパスワードを使用した登録と実行

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#linux"><img src="https://docs.mulesoft.com/jp/gateway/1.8/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#container"><img src="https://docs.mulesoft.com/jp/gateway/1.8/_images/install-container-logo.png" alt="25%" width="25%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#kubernetes"><img src="https://docs.mulesoft.com/jp/gateway/1.8/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#openshift"><img src="https://docs.mulesoft.com/jp/gateway/1.8/_images/install-openshift-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#linux">Linux</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#container">コンテナ</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#kubernetes">Kubernetes</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#openshift">OpenShift</a></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#prereqs)始める前に

Flex Gateway を登録する前に、以下のタスクを完了する必要があります。

- [Flex Gateway のインストール](https://docs.mulesoft.com/jp/gateway/1.8/flex-install)
- Anypoint Platform 管理者に Runtime Manager での​_「Manage Servers (サーバーの管理)」_​権限と​_「Read Servers (サーバーの参照)」_​権限を要求します。
- Anypoint Platform インスタンスから以下の情報を収集します。
    
    - Flex Gateway を実行する組織の​**組織 ID**
        
        組織 ID の見つけ方については、​[「組織 ID を見つける」](https://docs.mulesoft.com/jp/access-management/organization#find-your-organization-id)​を参照してください。
    - Flex Gateway を実行する環境の​**環境 ID**
        
        環境 ID の見つけ方については、​[「API Manager の外観」](https://docs.mulesoft.com/jp/api-manager/latest/latest-overview-concept#what-api-manager-looks-like)​を参照してください。
    - Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーの​**ユーザー名**​と​**パスワード**

## [](#linux)ユーザー名とパスワードを使用した Linux サービスとしての登録と実行

Flex Gateway は、以下の Long Term Support (LTS) バージョンの Linux で動作します。

- Amazon Linux 2023
- CentOS 8
- Debian (Bullseye, Bookworm)
- Red Hat Enterprise Linux (9)
- IBM Power (ppc64le) の Red Hat Enterprise Linux (9)
- SUSE Linux Enterprise (SLES 15 SP3)
- IBM Power (ppc64le) の SUSE Linux Enterprise (SLES 15 SP3)
- Ubuntu (Focal, Jammy)

Anypoint Platform で Flex Gateway を登録するには、登録コマンドに続いて開始コマンドを入力する必要があります。各コマンドには、Anypoint Platform インスタンスに特有の情報が含まれ、​**実行前に更新する必要**​があります。必要な情報の見つけ方については、始める前に​[\[Before You Begin\]](<#Before You Begin>)​を参照してください。

- `--username`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのユーザー名
- `--password`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのパスワード
- `--environment`​ = Flex Gateway を実行する Anypoint Platform の環境の環境 ID
- `--organization`​ = Anypoint Platform の組織 ID
- `--split`​ (省略可能) = 登録情報を複数のファイルに分割するかどうかを決定するフラグ。デフォルト値は ​`false`​ です。
    
    `split`​ が ​`true`​ に設定されている場合、登録情報は ​`registration.yaml`​ と ​`certificate.yaml`​ の 2 つのファイルに分割されます。​`false`​ の場合、すべての登録情報は 1 つの ​`registration.yaml`​ ファイルに含まれます。
- `--output-directory`​ (省略可能) = 登録情報を出力するディレクトリ
- `my-gateway`​ = ゲートウェイクラスターに割り当てる名前

### [](#flex-gateway-を登録する)Flex Gateway を登録する

コマンドオプションについて収集したデータを使用して、Flex Gateway インスタンスを登録します。

```ssh
flexctl registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/usr/local/share/mulesoft/flex-gateway/conf.d \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

### [](#開始コマンド)開始コマンド

次のコマンドで Flex Gateway を開始します。

```ssh
sudo systemctl start flex-gateway
```

Flex Gateway サービスが正常に実行されていることを確認します。

```ssh
systemctl list-units flex-gateway*
```

`flex-gateway.service`​ の状況が ​`[active (アクティブ)]`​ である場合、Flex Gateway は正常に実行されています。

```text
  UNIT                              LOAD   ACTIVE SUB     DESCRIPTION
  flex-gateway.service              loaded active running Application
```

UI で新しいゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの現在の状況が ​**\[Connected (接続済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">30 日経過すると、停止または削除されたゲートウェイが Runtime Manager UI から削除されます。それまでは、実行または接続されていなくても UI にゲートウェイが引き続きリストされます。</td></tr></tbody></table>

## [](#container)ユーザー名とパスワードを使用したコンテナでの登録と実行

Flex Gateway は、次のいずれかのコンテナで使用するために登録して実行できます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#docker"><img src="https://docs.mulesoft.com/jp/gateway/1.8/_images/install-docker-logo.png" alt="15%" width="15%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#podman"><img src="https://docs.mulesoft.com/jp/gateway/1.8/_images/install-podman-logo.png" alt="12%" width="12%"></a></span></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#docker">Docker</a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#podman">Podman</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#docker)ユーザー名とパスワードを使用した Docker コンテナでの登録と実行

Anypoint Platform で Flex Gateway を登録するには、登録コマンドに続いて開始コマンドを入力する必要があります。各コマンドには、Anypoint Platform インスタンスに特有の情報が含まれ、​**実行前に更新する必要**​があります。必要な情報の見つけ方については、始める前に​[\[Before You Begin\]](<#Before You Begin>)​を参照してください。

#### [](#登録データの収集)登録データの収集

Flex Gateway インスタンスを登録する前に、次の登録コマンドオプションの情報を収集します。

- `--username`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのユーザー名
- `--password`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのパスワード
- `--environment`​ = Flex Gateway を実行する Anypoint Platform の環境の環境 ID
- `--organization`​ = Anypoint Platform の組織 ID
- `--split`​ (省略可能) = 登録情報を複数のファイルに分割するかどうかを決定するフラグ。デフォルト値は ​`false`​ です。
    
    `split`​ が ​`true`​ に設定されている場合、登録情報は ​`registration.yaml`​ と ​`certificate.yaml`​ の 2 つのファイルに分割されます。​`false`​ の場合、すべての登録情報は 1 つの ​`registration.yaml`​ ファイルに含まれます。
- `--output-directory`​ (省略可能) = 登録情報を出力するディレクトリ
- `my-gateway`​ = ゲートウェイクラスターに割り当てる名前

#### [](#flex-gateway-を登録する-2)Flex Gateway を登録する

コマンドオプションについて収集したデータを使用して、Flex Gateway インスタンスを登録します。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content"><code>flex-registration</code>​ という名前 (または同様の名前) の新しいディレクトリを作成し、この新しいディレクトリで登録コマンドを実行します。コマンドにより、この場所に登録ファイルが作成されます。</td></tr></tbody></table>

```ssh
docker run --entrypoint flexctl \
-v "$(pwd)":/registration -u $UID mulesoft/flex-gateway \
registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/registration \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

#### [](#開始コマンド-2)開始コマンド

登録コマンドを実行したディレクトリで、次の開始コマンドを実行します。

```ssh
docker run --rm \
-v "$(pwd)":/usr/local/share/mulesoft/flex-gateway/conf.d \
-p 8080:8080 \
mulesoft/flex-gateway
```

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>-e ​FLEX_NAME​=&lt;name-for-flex-replica&gt; \</code> を含めて、Flex レプリカに割り当てる名前 (省略可能) を指定します。</td></tr></tbody></table>

UI で新しいゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの現在の状況が ​**\[Connected (接続済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">30 日経過すると、停止または削除されたゲートウェイが Runtime Manager UI から削除されます。それまでは、実行または接続されていなくても UI にゲートウェイが引き続きリストされます。</td></tr></tbody></table>

### [](#podman)ユーザー名とパスワードを使用した Podman コンテナでの登録と実行

Anypoint Platform で Flex Gateway を登録するには、登録コマンドに続いて開始コマンドを入力する必要があります。各コマンドには、Anypoint Platform インスタンスに特有の情報が含まれ、​**実行前に更新する必要**​があります。必要な情報の見つけ方については、始める前に​[\[Before You Begin\]](<#Before You Begin>)​を参照してください。

#### [](#登録データの収集-2)登録データの収集

Flex Gateway インスタンスを登録する前に、次の登録コマンドオプションの情報を収集します。

- `--username`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのユーザー名
- `--password`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのパスワード
- `--environment`​ = Flex Gateway を実行する Anypoint Platform の環境の環境 ID
- `--organization`​ = Anypoint Platform の組織 ID
- `--split`​ (省略可能) = 登録情報を複数のファイルに分割するかどうかを決定するフラグ。デフォルト値は ​`false`​ です。
    
    `split`​ が ​`true`​ に設定されている場合、登録情報は ​`registration.yaml`​ と ​`certificate.yaml`​ の 2 つのファイルに分割されます。​`false`​ の場合、すべての登録情報は 1 つの ​`registration.yaml`​ ファイルに含まれます。
- `--output-directory`​ (省略可能) = 登録情報を出力するディレクトリ
- `my-gateway`​ = ゲートウェイクラスターに割り当てる名前

#### [](#flex-gateway-を登録する-3)Flex Gateway を登録する

コマンドオプションについて収集したデータを使用して、Flex Gateway インスタンスを登録します。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content"><code>flex-registration</code>​ という名前 (または同様の名前) の新しいディレクトリを作成し、この新しいディレクトリで登録コマンドを実行します。コマンドにより、この場所に登録ファイルが作成されます。</td></tr></tbody></table>

```ssh
podman run --entrypoint flexctl --userns=keep-id \
-v "$(pwd)":/registration:Z -u $UID docker.io/mulesoft/flex-gateway \
registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/registration \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

#### [](#開始コマンド-3)開始コマンド

登録コマンドを実行したディレクトリで、次の開始コマンドを実行します。

```ssh
podman run --rm \
-v "$(pwd)":/usr/local/share/mulesoft/flex-gateway/conf.d \
-p 8080:8080 \
docker.io/mulesoft/flex-gateway
```

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>-e ​FLEX_NAME​=&lt;name-for-flex-replica&gt; \</code> を含めて、Flex レプリカに割り当てる名前 (省略可能) を指定します。</td></tr></tbody></table>

UI で新しいゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの現在の状況が ​**\[Connected (接続済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">30 日経過すると、停止または削除されたゲートウェイが Runtime Manager UI から削除されます。それまでは、実行または接続されていなくても UI にゲートウェイが引き続きリストされます。</td></tr></tbody></table>

## [](#kubernetes)ユーザー名とパスワードを使用した Kubernetes クラスターでの登録と実行

Flex Gateway を登録し、Helm を使用して Flex Gateway をクラスターのノードにデプロイし、Anypoint Platform に接続します。デプロイしたら、Runtime Manager を使用して、ゲートウェイが存在していて、Anypoint Platform に接続されていることを確認します。

ロールベースのアクセス制御 (RBAC) を有効にする Kubernetes クラスターに Flex Gateway をデプロイする場合、Flex Gateway で使用されるカスタムリソース定義 (CRD) のインストールを許可するクラスターレベルの権限が必要です。

次の手順を実行します。

1. [登録データの収集](#options-k8s)
2. [Flex Gateway を登録する](#reg-k8s)
3. [名前空間への Helm チャートのインストール](#deploy-k8s)

通常、接続モードの Flex Gateway は、クラスター外からのトラフィックを受信するイングレスまたはエッジ API ゲートウェイとして機能します。Flex Gateway は、内部 (east-west) サービスのスタンドアロンゲートウェイとして機能することもできます。

大部分の管理は、Anypoint Platform 内で行われます。

- API をクラスターにデプロイする。
- ポリシーと他の設定を適用する。
- リソース (設定とサービス​_以外_​) を作成する。

接続モードでは、​`kubectl apply`​ でリソースを作成できますが、次のリソース種別に限定されます。 ​`tls`​、​`tls-inbound`​、​`tls-outbound`​ 種別の Configuration、Service、Extension、PolicyBinding。リソースについての詳細は、[宣言型設定リファレンスガイド](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-configuration-reference-guide)を参照してください。

### [](#options-k8s)登録データの収集

Flex Gateway インスタンスを登録する前に、次の登録コマンドオプションの情報を収集します。

- `--username`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのユーザー名
- `--password`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのパスワード
- `--environment`​ = Flex Gateway を実行する Anypoint Platform の環境の環境 ID
- `--organization`​ = Anypoint Platform の組織 ID
- `--split`​ (省略可能) = 登録情報を複数のファイルに分割するかどうかを決定するフラグ。デフォルト値は ​`false`​ です。
    
    `split`​ が ​`true`​ に設定されている場合、登録情報は ​`registration.yaml`​ と ​`certificate.yaml`​ の 2 つのファイルに分割されます。​`false`​ の場合、すべての登録情報は 1 つの ​`registration.yaml`​ ファイルに含まれます。
- `--output-directory`​ (省略可能) = 登録情報を出力するディレクトリ
- `my-gateway`​ = ゲートウェイクラスターに割り当てる名前

### [](#reg-k8s)Flex Gateway を登録する

コマンドオプションについて収集したデータを使用して、Flex Gateway インスタンスを登録します。

次のいずれかのコンテナランタイムを使用して登録できます。

**Docker**

Docker を使用して登録するには、次のコマンドを実行します。

```ssh
docker run --entrypoint flexctl \
-v "$(pwd)":/registration -u $UID mulesoft/flex-gateway \
registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/registration \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

**Podman**

Podman を使用して登録するには、次のコマンドを実行します。

```ssh
podman run --entrypoint flexctl --userns=keep-id \
-v "$(pwd)":/registration:Z -u $UID docker.io/mulesoft/flex-gateway \
registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/registration \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

### [](#deploy-k8s)名前空間への Helm チャートのインストール

Helm チャートで Flex Gateway、監視ツール、アプリケーションをインストールします。 Helm バージョン 3.0.0 以降が必要です。 設定オプションについては、​[Helm チャート設定](#helm-options-k8s)​を参照してください。

1. チャートの ​`flex-gateway`​ という名前の Helm リポジトリを追加します。
    
    ```helm
    helm repo add flex-gateway https://flex-packages.anypoint.mulesoft.com/helm
    ```
    
    このコマンドにより、リポジトリが追加されます。その名前の Helm リポジトリがすでにマシンに存在する場合はこのプロセスはスキップされます。
    
    - 新しいリポジトリの場合、コマンドで次のメッセージが返されます。
        
        "flex-gateway" has been added to your repositories
    - リポジトリがすでに存在する場合、コマンドで次のメッセージが返されます。
        
        "flex-gateway" already exists with the same configuration, skipping
2. `helm repo up`​ を実行します。
    
    コマンドで次のメッセージが返されます。
    
    Hang tight while we grab the latest from your chart repositories...
    ...Successfully got an update from the "flex-gateway" chart repository
    Update Complete. ⎈Happy Helming!⎈
    
    マシンに複数の Helm リポジトリがある場合、ターミナルウィンドウのメッセージにすべてのリポジトリがリストされます。
3. 接続モードでゲートウェイをデプロイするための Helm コマンドを実行します。
    
    ```helm
    helm -n gateway upgrade -i --create-namespace \
    ingress flex-gateway/flex-gateway \
    --set gateway.mode=connected \
    --set-file registration.content=registration.yaml
    ```
    
    このコマンドにより、​`gateway`​ 名前空間と ​`ingress`​ という名前のリリースが作成されます (これらが存在しない場合)。名前空間とリリースには、任意の名前を使用できます。Helm リポジトリ名と Helm チャート名のコマンド構文は、​`<helm-repo-name>/<helm-chart-name>`​ です。
    
    Helm チャートのデフォルトのデフォルトはローカルモードであるため、コマンドで ​`--set gateway.mode=connected`​ を使用します。
    
    Flex Gateway をインストールすると、デフォルトでサービス種別 ​`LoadBalancer`​ が作成されます。クラウドでロードバランサーを作成するには適切な権限が割り当てられている必要があります。ロードバランサーがプロビジョニングされないか、プロビジョニングプロセスで問題が発生する場合は、インストール時に ​`service.type`​ プロパティを変更して別の種別を選択する必要があります。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デフォルトでは、Kubernetes または Openshift で実行されている Flex Gateway は準備状況プローブを使用します。Flex Gateway インスタンスにデプロイされた API がない場合、準備状況は ​<code>false</code>​ になります。これは、カスタム準備状況プローブ設定では問題にはなりません。</td></tr></tbody></table>
    
    このコマンドが成功すると、​`ingress`​ リリースへのアップグレードを示すメッセージが出力されます。
    
    Release "ingress" does not exist. Installing it now.
    NAME: ingress
    LAST DEPLOYED: Mon Mar 20 21:36:19 2023
    NAMESPACE: gateway
    STATUS: deployed
    REVISION: 1
    TEST SUITE: None
    
    同じ名前空間、リポジトリ、チャート名でこのコマンドを実行するたびに、​`ingress`​ リリースの ​`REVISION`​ 値が ​`1`​ ずつ増加します。たとえば、2 回コマンドを実行すると、新しいリビジョン番号が表示されます (​`REVISION: 2`​)。​`LAST DEPLOYED`​ には、そのリビジョンの日付が反映されます。

UI で新しいゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの現在の状況が ​**\[Connected (接続済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">30 日経過すると、停止または削除されたゲートウェイが Runtime Manager UI から削除されます。それまでは、実行または接続されていなくても UI にゲートウェイが引き続きリストされます。</td></tr></tbody></table>

### [](#helm-options-k8s)Helm チャート設定

新しい値でデフォルトの Helm 設定 (CPU やメモリ設定の ​`resource`​ 値など) を変更するには、「​[Helm チャートを介した Flex Gateway デプロイメントのポッド設定の更新](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-k8-change-helm-settings). For additional Helm chart configurations, see [Kubernetes デプロイメントの管理](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-k8-management)​」を参照してください。

Flex Gateway デプロイメントの Helm チャートを変更する前に、デフォルトの Helm チャート設定を確認してください。

- [ArtifactHUB](https://artifacthub.io/packages/helm/flex-gateway/flex-gateway)​ の ​**flex-gateway**​ ページを開く
- ターミナルウィンドウから ​`helm show values <repository-name>/<chart-name>`​ を実行します。
    
    例:
    
    ```kubernetes
    helm show values flex-gateway/flex-gateway
    ```
    
    この例では、同じ名前のリポジトリおよびチャートの​_デフォルト_​値を返します。

Helm チャートの ​`README`​ を表示するには、ターミナルウィンドウから ​`helm show readme <repository-name>/<chart-name>`​ を実行します。

例:

```kubernetes
helm show readme flex-gateway/flex-gateway
```

## [](#openshift)ユーザー名とパスワードを使用した OpenShift クラスターでの登録と実行

Flex Gateway を登録し、Helm を使用して Flex Gateway をクラスターのノードにデプロイし、Anypoint Platform に接続します。デプロイしたら、Runtime Manager を使用して、ゲートウェイが存在していて、Anypoint Platform に接続されていることを確認します。

ロールベースのアクセス制御 (RBAC) を有効にする Kubernetes クラスターに Flex Gateway をデプロイする場合、Flex Gateway で使用されるカスタムリソース定義 (CRD) のインストールを許可するクラスターレベルの権限が必要です。 OpenShift では、​`cluster-admin`​ ロールによってこのレベルのアクセスが提供されます。

コマンドラインからの OpenShift の手順と Kubernetes の手順は同じです。 次の手順を実行します。

1. [登録データの収集](#options-openshift)
2. [Flex Gateway を登録する](#reg-openshift)
3. [名前空間への Helm チャートのインストール](#deploy-openshift)

通常、接続モードの Flex Gateway は、クラスター外からのトラフィックを受信するイングレスまたはエッジ API ゲートウェイとして機能します。Flex Gateway は、内部 (east-west) サービスのスタンドアロンゲートウェイとして機能することもできます。

大部分の管理は、Anypoint Platform 内で行われます。

- API をクラスターにデプロイする。
- ポリシーと他の設定を適用する。
- リソース (設定とサービス​_以外_​) を作成する。

接続モードでは、​`kubectl apply`​ でリソースを作成できますが、次のリソース種別に限定されます。 ​`tls`​、​`tls-inbound`​、​`tls-outbound`​ 種別の Configuration、Service、Extension、PolicyBinding。リソースについての詳細は、[宣言型設定リファレンスガイド](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-configuration-reference-guide)を参照してください。

### [](#options-openshift)登録データの収集

Flex Gateway インスタンスを登録する前に、次の登録コマンドオプションの情報を収集します。

- `--username`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのユーザー名
- `--password`​ = Runtime Manager で​_「Read Servers (サーバーの参照)」_​権限と​_「Manage Servers (サーバーの管理)」_​権限を持つユーザーのパスワード
- `--environment`​ = Flex Gateway を実行する Anypoint Platform の環境の環境 ID
- `--organization`​ = Anypoint Platform の組織 ID
- `--split`​ (省略可能) = 登録情報を複数のファイルに分割するかどうかを決定するフラグ。デフォルト値は ​`false`​ です。
    
    `split`​ が ​`true`​ に設定されている場合、登録情報は ​`registration.yaml`​ と ​`certificate.yaml`​ の 2 つのファイルに分割されます。​`false`​ の場合、すべての登録情報は 1 つの ​`registration.yaml`​ ファイルに含まれます。
- `--output-directory`​ (省略可能) = 登録情報を出力するディレクトリ
- `my-gateway`​ = ゲートウェイクラスターに割り当てる名前

### [](#reg-openshift)Flex Gateway を登録する

コマンドオプションについて収集したデータを使用して、Flex Gateway インスタンスを登録します。

次のいずれかのコンテナランタイムを使用して登録できます。

**Docker**

Docker を使用して登録するには、次のコマンドを実行します。

```ssh
docker run --entrypoint flexctl \
-v "$(pwd)":/registration -u $UID mulesoft/flex-gateway \
registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/registration \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

**Podman**

Podman を使用して登録するには、次のコマンドを実行します。

```ssh
podman run --entrypoint flexctl --userns=keep-id \
-v "$(pwd)":/registration:Z -u $UID docker.io/mulesoft/flex-gateway \
registration create \
--username=<your-username> \
--password=<your-password> \
--environment=<your-environment-id> \
--connected=true \
--organization=<your-org-id> \
--output-directory=/registration \
my-gateway
```

このコマンドの実行時にファイル権限の問題が発生した場合は、​`sudo`​ を使用してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">欧州では、​<code>--anypoint-url=https://eu1.anypoint.mulesoft.com</code>​ フラグをコマンドに追加する必要があります。</td></tr></tbody></table>

出力ディレクトリに次の新しい登録ファイルが含まれます。

- `registration.yaml`
- `certificate.yaml`​ (​`split`​ 登録パラメーターが ​`true`​ に設定されている場合にのみ生成。それ以外の場合、証明書情報は ​`registration.yaml`​ に含まれる)

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">生成されるこれらのファイルは、Flex Gateway を接続するためのログイン情報です。これらのファイルを消失すると、Flex Gateway を接続できなくなります。</td></tr></tbody></table>

UI でゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの状況が ​**\[Disconnected (切断済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

### [](#deploy-openshift)名前空間への Helm チャートのインストール

Helm チャートで Flex Gateway、監視ツール、アプリケーションをインストールします。 Helm バージョン 3.0.0 以降が必要です。 設定オプションについては、​[Helm チャート設定](#helm-options-openshift)​を参照してください。

1. チャートの ​`flex-gateway`​ という名前の Helm リポジトリを追加します。
    
    ```helm
    helm repo add flex-gateway https://flex-packages.anypoint.mulesoft.com/helm
    ```
    
    このコマンドにより、リポジトリが追加されます。その名前の Helm リポジトリがすでにマシンに存在する場合はこのプロセスはスキップされます。
    
    - 新しいリポジトリの場合、コマンドで次のメッセージが返されます。
        
        "flex-gateway" has been added to your repositories
    - リポジトリがすでに存在する場合、コマンドで次のメッセージが返されます。
        
        "flex-gateway" already exists with the same configuration, skipping
2. `helm repo up`​ を実行します。
    
    コマンドで次のメッセージが返されます。
    
    Hang tight while we grab the latest from your chart repositories...
    ...Successfully got an update from the "flex-gateway" chart repository
    Update Complete. ⎈Happy Helming!⎈
    
    マシンに複数の Helm リポジトリがある場合、ターミナルウィンドウのメッセージにすべてのリポジトリがリストされます。
3. 接続モードでゲートウェイをデプロイするための Helm コマンドを実行します。
    
    ```helm
    helm -n gateway upgrade -i --create-namespace \
    ingress flex-gateway/flex-gateway \
    --set gateway.mode=connected \
    --set-file registration.content=registration.yaml
    ```
    
    このコマンドにより、​`gateway`​ 名前空間と ​`ingress`​ という名前のリリースが作成されます (これらが存在しない場合)。名前空間とリリースには、任意の名前を使用できます。Helm リポジトリ名と Helm チャート名のコマンド構文は、​`<helm-repo-name>/<helm-chart-name>`​ です。
    
    Helm チャートのデフォルトのデフォルトはローカルモードであるため、コマンドで ​`--set gateway.mode=connected`​ を使用します。
    
    Flex Gateway をインストールすると、デフォルトでサービス種別 ​`LoadBalancer`​ が作成されます。クラウドでロードバランサーを作成するには適切な権限が割り当てられている必要があります。ロードバランサーがプロビジョニングされないか、プロビジョニングプロセスで問題が発生する場合は、インストール時に ​`service.type`​ プロパティを変更して別の種別を選択する必要があります。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">デフォルトでは、Kubernetes または Openshift で実行されている Flex Gateway は準備状況プローブを使用します。Flex Gateway インスタンスにデプロイされた API がない場合、準備状況は ​<code>false</code>​ になります。これは、カスタム準備状況プローブ設定では問題にはなりません。</td></tr></tbody></table>
    
    このコマンドが成功すると、​`ingress`​ リリースへのアップグレードを示すメッセージが出力されます。
    
    Release "ingress" does not exist. Installing it now.
    NAME: ingress
    LAST DEPLOYED: Mon Mar 20 21:36:19 2023
    NAMESPACE: gateway
    STATUS: deployed
    REVISION: 1
    TEST SUITE: None
    
    同じ名前空間、リポジトリ、チャート名でこのコマンドを実行するたびに、​`ingress`​ リリースの ​`REVISION`​ 値が ​`1`​ ずつ増加します。たとえば、2 回コマンドを実行すると、新しいリビジョン番号が表示されます (​`REVISION: 2`​)。​`LAST DEPLOYED`​ には、そのリビジョンの日付が反映されます。

UI で新しいゲートウェイを検索するには、Runtime Manager の左側のナビゲーションで ​**\[← Flex Gateway\]**​ をクリックします。ゲートウェイの現在の状況が ​**\[Connected (接続済み)\]**​ であることを確認します。必要に応じて、ページを更新します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">30 日経過すると、停止または削除されたゲートウェイが Runtime Manager UI から削除されます。それまでは、実行または接続されていなくても UI にゲートウェイが引き続きリストされます。</td></tr></tbody></table>

### [](#helm-options-openshift)Helm チャート設定

新しい値でデフォルトの Helm 設定 (CPU やメモリ設定の ​`resource`​ 値など) を変更するには、「​[Helm チャートを介した Flex Gateway デプロイメントのポッド設定の更新](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-k8-change-helm-settings). For additional Helm chart configurations, see [Kubernetes デプロイメントの管理](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-k8-management)​」を参照してください。

Flex Gateway デプロイメントの Helm チャートを変更する前に、デフォルトの Helm チャート設定を確認してください。

- [ArtifactHUB](https://artifacthub.io/packages/helm/flex-gateway/flex-gateway)​ の ​**flex-gateway**​ ページを開く
- ターミナルウィンドウから ​`helm show values <repository-name>/<chart-name>`​ を実行します。
    
    例:
    
    ```kubernetes
    helm show values flex-gateway/flex-gateway
    ```
    
    この例では、同じ名前のリポジトリおよびチャートの​_デフォルト_​値を返します。

Helm チャートの ​`README`​ を表示するには、ターミナルウィンドウから ​`helm show readme <repository-name>/<chart-name>`​ を実行します。

例:

```kubernetes
helm show readme flex-gateway/flex-gateway
```

## [](#関連情報)関連情報

- [Flex Gateway の使用開始](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-getting-started)
- [ローカルモードでの Flex Gateway の登録と実行](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-reg-run)