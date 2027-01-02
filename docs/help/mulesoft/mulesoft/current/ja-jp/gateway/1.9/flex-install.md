---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 27252860912d9735597f1a62777f77978f903fa8c9b1a0900e3642fd72fe6418
title: Flex Gateway のダウンロード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-install.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-install
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8beaa064cbbde21de5462a4e1c4f1b2050291e1a96e830ab7c227cd6626a4cc6
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# Flex Gateway のダウンロード

Flex Gateway を Linux サービスとしてダウンロードしてインストールするか、Flex Gateway イメージをコンテナレジストリからダウンロードします。ゲートウェイを Linux サービスとして登録して実行するか、コンテナ、Kubernetes クラスター、または OpenShift クラスターで登録して実行するには、ダウンロードが前提条件になります。

Flex Gateway を仮想マシン (VM) の内部で実行するには、Flex Gateway を Linux サービスとしてダウンロードしてインストールします。Flex Gateway をコンテナ、Kubernetes クラスター、または OpenShift クラスターで実行するには、Flex Gateway イメージをダウンロードします。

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
<p><span class="image"><a class="image" href="#linux"><img src="https://docs.mulesoft.com/jp/gateway/1.9/_images/install-linux-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#container"><img src="https://docs.mulesoft.com/jp/gateway/1.9/_images/install-container-logo.png" alt="25%" width="25%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#kubernetes"><img src="https://docs.mulesoft.com/jp/gateway/1.9/_images/install-kubernetes-logo.png" alt="20%" width="20%"></a></span></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><span class="image"><a class="image" href="#openshift"><img src="https://docs.mulesoft.com/jp/gateway/1.9/_images/install-openshift-logo.png" alt="20%" width="20%"></a></span></p>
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

ハードウェア要件とソフトウェア要件についての詳細は、[Flex Gateway の要件と制限](https://docs.mulesoft.com/jp/gateway/1.9/flex-review-prerequisites)を参照してください。

## [](#linux)Linux サービスとしてのダウンロードおよびインストール

Flex Gateway は、次の Linux 環境のいずれかにサービスとしてダウンロードしてインストールできます。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-ubuntu-logo.png)​ Ubuntu

Ubuntu サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンの Ubuntu で動作します。

- Ubuntu (Focal, Jammy)

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)
- [lsb\_release](https://refspecs.linuxfoundation.org/LSB_3.0.0/LSB-PDA/LSB-PDA/lsbrelease.html)

##### インストールコマンドの実行

Flex Gateway を Ubuntu サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- パブリックパッケージキーの取得とパッケージリポジトリの追加
- パッケージリストの更新
- `apt-get`​ の更新
- Flex Gateway パッケージのインストール

```ssh
curl -XGET https://flex-packages.anypoint.mulesoft.com/ubuntu/pubkey.gpg | sudo apt-key add -
echo "deb [arch=amd64] https://flex-packages.anypoint.mulesoft.com/ubuntu $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/mulesoft.list
sudo apt update
sudo apt install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-debian-logo.png)​ Debian

Debian サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンの Debian で動作します。

- Debian (Bullseye, Bookworm)

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)
- [lsb\_release](https://refspecs.linuxfoundation.org/LSB_3.0.0/LSB-PDA/LSB-PDA/lsbrelease.html)

##### インストールコマンドの実行

Flex Gateway を Debian サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- パブリックパッケージキーの取得とパッケージリポジトリの追加
- パッケージリストの更新
- `apt-get`​ の更新
- Flex Gateway パッケージのインストール

```ssh
curl -XGET https://flex-packages.anypoint.mulesoft.com/debian/pubkey.gpg | sudo apt-key add -
echo "deb [arch=amd64] https://flex-packages.anypoint.mulesoft.com/debian $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/mulesoft.list
sudo apt update
sudo apt install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-amazon-linux-logo.png)​ Amazon Linux

Amazon Linux サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンの Amazon Linux で動作します。

- Amazon Linux 2023

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)

##### インストールコマンドの実行

Flex Gateway を Amazon Linux サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- 公開キーへの参照を使用した Flex Gateway パッケージリポジトリの追加
- Flex Gateway パッケージのインストール

```ssh
sudo tee /etc/yum.repos.d/flex-gateway.repo <<\EOF
[flex-gateway]
name = Anypoint Flex Gateway
baseurl = https://flex-packages.anypoint.mulesoft.com/amazonlinux/2023/main
gpgcheck=1
gpgkey=https://flex-packages.anypoint.mulesoft.com/amazonlinux/pubkey.gpg
repo_gpgcheck=1
enabled=1
EOF

sudo yum install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-rhel-logo.png)​ Red Hat Enterprise Linux

Red Hat Enterprise Linux サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンの RHEL で動作します。

- Red Hat Enterprise Linux (9)

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)

##### インストールコマンドの実行

Flex Gateway を Red Hat Enterprise Linux サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- 公開キーへの参照を使用した Flex Gateway パッケージリポジトリの追加
- Flex Gateway パッケージのインストール

```ssh
sudo tee /etc/yum.repos.d/flex-gateway.repo <<\EOF
[flex-gateway]
name = Anypoint Flex Gateway
baseurl = https://flex-packages.anypoint.mulesoft.com/rhel/$releasever/main
gpgcheck=1
gpgkey=https://flex-packages.anypoint.mulesoft.com/rhel/pubkey.gpg
repo_gpgcheck=1
enabled=1
EOF

sudo yum install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![6%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-rhel-ibm-logo.png)​ IBM Power の Red Hat Enterprise Linux

IBM Power の Red Hat Enterprise Linux サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンで動作します。

- IBM Power (ppc64le) の Red Hat Enterprise Linux (9)

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)

##### インストールコマンドの実行

Flex Gateway を Red Hat Enterprise Linux サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- 公開キーへの参照を使用した Flex Gateway パッケージリポジトリの追加
- Flex Gateway パッケージのインストール

```ssh
sudo tee /etc/yum.repos.d/flex-gateway.repo <<\EOF
[flex-gateway]
name = Anypoint Flex Gateway
baseurl = https://flex-packages.anypoint.mulesoft.com/rhel/$releasever/main
gpgcheck=1
gpgkey=https://flex-packages.anypoint.mulesoft.com/rhel/pubkey.gpg
repo_gpgcheck=1
enabled=1
EOF

sudo yum install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-suse-logo.png)​ SUSE Linux Enterprise

SUSE Linux Enterprise サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンで動作します。

- SUSE Linux Enterprise (SLES 15 SP3)

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)

##### インストールコマンドの実行

Flex Gateway を SUSE Linux Enterprise サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- 公開キーへの参照を使用した Flex Gateway パッケージリポジトリの追加
- Flex Gateway パッケージのインストール

```ssh
sudo rpm --import https://flex-packages.anypoint.mulesoft.com/suse/pubkey.gpg
sudo tee /etc/zypp/repos.d/flex-gateway.repo <<\EOF
[flex-gateway]
name = Anypoint Flex Gateway
baseurl = https://flex-packages.anypoint.mulesoft.com/suse/$releasever_major/main
gpgcheck = 1
gpgkey = https://flex-packages.anypoint.mulesoft.com/suse/pubkey.gpg
repo_gpgcheck = 1
enabled = 1
EOF

sudo zypper refresh -f flex-gateway
sudo zypper install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![6%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-suse-ibm-logo.png)​ IBM Power の SUSE Linux Enterprise

IBM Power の SUSE Linux Enterprise サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンで動作します。

- IBM Power (ppc64le) の SUSE Linux Enterprise (SLES 15 SP3)

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)

##### インストールコマンドの実行

Flex Gateway を IBM Power の SUSE Linux Enterprise サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- 公開キーへの参照を使用した Flex Gateway パッケージリポジトリの追加
- Flex Gateway パッケージのインストール

```ssh
sudo rpm --import https://flex-packages.anypoint.mulesoft.com/suse/pubkey.gpg
sudo tee /etc/zypp/repos.d/flex-gateway.repo <<\EOF
[flex-gateway]
name = Anypoint Flex Gateway
baseurl = https://flex-packages.anypoint.mulesoft.com/suse/$releasever_major/main
gpgcheck = 1
gpgkey = https://flex-packages.anypoint.mulesoft.com/suse/pubkey.gpg
repo_gpgcheck = 1
enabled = 1
EOF

sudo zypper refresh -f flex-gateway
sudo zypper install -y flex-gateway
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-centos-logo.png)​ CentOS

CentOS サービスとして Flex Gateway をダウンロードしてインストール

##### ソフトウェア要件

Flex Gateway は、以下の Long Term Support (LTS) バージョンの CentOS で動作します。

- CentOS 8

##### 始める前に

使用を開始する前に、以下の手順でインストールが完了していることを確認してください。

- [gnupg2](https://gnupg.org/)

##### インストールコマンドの実行

Flex Gateway を CentOS サービスとしてダウンロードしてインストールするには、次のアクションを実行するコマンドブロックを実行します。

- 公開キーへの参照を使用した Flex Gateway パッケージリポジトリの追加
- Flex Gateway パッケージのインストール

```ssh
sudo tee /etc/yum.repos.d/flex-gateway.repo <<\EOF
[flex-gateway]
name = Anypoint Flex Gateway
baseurl = https://flex-packages.anypoint.mulesoft.com/centos/$releasever/main
gpgcheck=1
gpgkey=https://flex-packages.anypoint.mulesoft.com/centos/pubkey.gpg
repo_gpgcheck=1
enabled=1
EOF

sudo yum install -y flex-gateway
```

CentOS パッケージマネージャーの問題により次のエラーが発生する場合があります。

Error: Failed to download metadata for repo 'AppStream': Cannot prepare internal mirrorlist: No URLs in mirrorlist

このエラーが発生した場合、次のコマンドを実行します。

```ssh
sudo sed -i -e "s|mirrorlist=|#mirrorlist=|g" -e "s|#baseurl=http://mirror.centos.org|baseurl=http://vault.centos.org|g" /etc/yum.repos.d/CentOS-*
```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

## [](#container)コンテナで使用する Flex Gateway のダウンロード

Flex Gateway は、次のコンテナのいずれかにダウンロードしてインストールできます。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-docker-logo.png)​ Docker

Docker コンテナで使用する Flex Gateway のダウンロード

Flex Gateway コンテナイメージをダウンロードし、Docker コンテナでゲートウェイを登録および実行するための準備を整えます。

1. Flex Gateway の Docker イメージをダウンロードします。
    
    ```ssh
    docker pull mulesoft/flex-gateway:latest
    ```
2. ダウンロードが成功したことを確認します。
    
    ```ssh
    docker images mulesoft/flex-gateway
    ```
    
    成功した場合、このコマンドでは Flex Gateway コンテナイメージのリストが表示されます。次に例を示します。
    
    ```text
    REPOSITORY                   TAG
    mulesoft/flex-gateway        latest
    ```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

#### ![2%](/mulesoft/current/ja-jp/gateway/1.9/_images/install-podman-logo.png)​ Podman

Podman コンテナで使用する Flex Gateway のダウンロード

Flex Gateway コンテナイメージをダウンロードし、Podman コンテナでゲートウェイを登録および実行するための準備を整えます。

1. Flex Gateway のコンテナイメージをダウンロードします。
    
    ```ssh
    podman pull docker.io/mulesoft/flex-gateway:latest
    ```
2. ダウンロードが成功したことを確認します。
    
    ```ssh
    podman images docker.io/mulesoft/flex-gateway
    ```
    
    成功した場合、このコマンドでは Flex Gateway コンテナイメージのリストが表示されます。次に例を示します。
    
    ```text
    REPOSITORY                   TAG
    mulesoft/flex-gateway        latest
    ```

ダウンロードしてインストールしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。 詳細は、​[「接続モードとローカルモード」](https://docs.mulesoft.com/jp/gateway/1.9/#connected-mode-vs-local-mode)​を参照してください。

## [](#kubernetes)Kubernetes クラスターで使用する Flex Gateway のダウンロード

Flex Gateway コンテナイメージをダウンロードし、Kubernetes クラスターでゲートウェイを登録および実行するための準備を整えます。次のコンテナランタイムを使用できます。

**Docker**

1. Flex Gateway のコンテナイメージをダウンロードします。
    
    ```ssh
    docker pull mulesoft/flex-gateway:latest
    ```
2. ダウンロードが成功したことを確認します。
    
    ```ssh
    docker images mulesoft/flex-gateway
    ```
    
    成功した場合、このコマンドでは Flex Gateway コンテナイメージのリストが表示されます。次に例を示します。
    
    ```text
    REPOSITORY                   TAG
    mulesoft/flex-gateway        latest
    ```

イメージをダウンロードしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。

**Podman**

1. Flex Gateway のコンテナイメージをダウンロードします。
    
    ```ssh
    podman pull docker.io/mulesoft/flex-gateway:latest
    ```
2. ダウンロードが成功したことを確認します。
    
    ```ssh
    podman images docker.io/mulesoft/flex-gateway
    ```
    
    成功した場合、このコマンドでは Flex Gateway コンテナイメージのリストが表示されます。次に例を示します。
    
    ```text
    REPOSITORY                   TAG
    mulesoft/flex-gateway        latest
    ```

イメージをダウンロードしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。

## [](#openshift)OpenShift クラスターで使用する Flex Gateway のダウンロード

Flex Gateway コンテナイメージをダウンロードし、OpenShift クラスターでゲートウェイを登録および実行するための準備を整えます。次のコンテナランタイムを使用できます。

**Docker**

1. Flex Gateway のコンテナイメージをダウンロードします。
    
    ```ssh
    docker pull mulesoft/flex-gateway:latest
    ```
2. ダウンロードが成功したことを確認します。
    
    ```ssh
    docker images mulesoft/flex-gateway
    ```
    
    成功した場合、このコマンドでは Flex Gateway コンテナイメージのリストが表示されます。次に例を示します。
    
    ```text
    REPOSITORY                   TAG
    mulesoft/flex-gateway        latest
    ```

イメージをダウンロードしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。

**Podman**

1. Flex Gateway のコンテナイメージをダウンロードします。
    
    ```ssh
    podman pull docker.io/mulesoft/flex-gateway:latest
    ```
2. ダウンロードが成功したことを確認します。
    
    ```ssh
    podman images docker.io/mulesoft/flex-gateway
    ```
    
    成功した場合、このコマンドでは Flex Gateway コンテナイメージのリストが表示されます。次に例を示します。
    
    ```text
    REPOSITORY                   TAG
    mulesoft/flex-gateway        latest
    ```

イメージをダウンロードしたら、Flex Gateway を​[接続モード](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)​または​[ローカルモード](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)​で登録します。

## [](#関連情報)関連情報

- [自己管理 Flex Gateway の使用開始](https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-getting-started)
- [Flex Gateway の要件と制限](https://docs.mulesoft.com/jp/gateway/1.9/flex-review-prerequisites)
- [接続モードでの Flex Gateway の登録と実行](https://docs.mulesoft.com/jp/gateway/1.9/flex-conn-reg-run)
- [ローカルモードでの Flex Gateway の登録と実行](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-reg-run)