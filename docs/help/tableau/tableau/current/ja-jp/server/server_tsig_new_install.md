---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f3cb936e845ce614189d38d2d20cba2114f3199824274250d13513a3c12d8e8
title: Tableau Server と独立したゲートウェイのインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_tsig_new_install.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_tsig_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a49643249d6fe062bce25b4808597eb77a8e43ffcb0f183947ad848bd6929c4
description: Install Tableau Server with Independent Gateway.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server と独立したゲートウェイのインストール

このトピックでは、Tableau Server Independent Gateway をインストールする手順を説明します。

このプロセスに従うと、バックエンドに展開されている Tableau Server に直接接続する独立したゲートウェイ構成になります。_直接_接続モードと_リレー_接続モードの詳細については、トピック「[Independent Gateway を使用した Tableau Server の構成](https://help.tableau.com/current/server/ja-jp/server_tsig_configure.htm)」を参照してください。

## 前提条件

- 少なくとも 2 コア (4 vCPU)、8 GB の RAM、および 100 GB の空きディスク領域を備えた専用サーバーが必要です。
- バージョン 2024.2.x 以降、Tableau Server の独立したゲートウェイには OpenSSL 1.0.x が必要です。つまり、ディストリビューションに `compat-openssl10` パッケージがインストールされている必要があります。これは、RHEL 8 または 9、Ubuntu 20.04、あるいはより新しいバージョンの OpenSSL を使用しているその他のディストリビューションを運用している組織に影響を与える可能性があります。コマンド `rpm -q compat-openssl10` を使用してパッケージを確認し、パッケージがまだインストールされていない場合はダウンロードしてインストールできます。
- Tableau Server の独立したゲートウェイのインストーラーは、Tableau Server のバージョンと一致するメジャー バージョン (たとえば、**2022.1**) を使用する必要があります。メンテナンス バージョン (たとえば、2022.1**.1** または 2022.1**.5**) も一致させることをお勧めしますが、これは必須ではありません。「静的アセット」がバージョン間で変わりバージョンが一致しない場合、画像が予期しない影響を受ける可能性があります。たとえば、独立したゲートウェイが Tableau Server より前のバージョンである場合、マップが最新ではない可能性があります。
- Tableau Server で Advanced Management を有効化している必要があります。Advanced Management の詳細については、「[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/current/server/ja-jp/itm_intro.htm)」を参照してください。
- 既定では、独立したゲートウェイは、インストール中にポート 80 および 21319 でバックエンドの Tableau Server 展開と通信できる必要があります。このトピックで後述されているように、これらの既定のポートは初期化中に変更できます。
- 独立したゲートウェイをインストールして構成する前に、Tableau Server の展開が完全で正常であることを確認してください。
- 独立したゲートウェイをインストールしているコンピューターで他の Web 対応アプリケーションを実行していないことを確認します。たとえば、Apache httpd がコンピューターにインストールされている場合は、それをアンインストールするか、ポート 80 でアクティブにリッスンしないように `httpd` を構成します。

## Tableau Server と Independent Gateway のインストール

Independent Gateway は、完全な Tableau Server インストーラーと区別するために、ファイル名の一部に「tsig」を含むスタンドアロンのインストールプログラムを使用してインストールします。Tableau Server をインストールして、期待どおりに機能していることを確認した後に、Independent Gateway をインストールすることを強くお勧めします。インストールするには、管理者権限が必要です。Independent Gateway のインスタンスは 1 つまたは複数インストールできますが、Independent Gateway の各インスタンスは個別にインストールする必要があります。複数のインスタンスをインストールして高可用性を確保したり、クライアントの高い負荷を分散したりする場合は、インスタンスごとにインストール手順を繰り返します。

インストール中に、`initialize-tsig.bat` というスクリプトが実行されます。このスクリプトによって、Independent Gateway を構成するために必要な情報の入力が求められます。Independent Gateway のインストールが完了したら、Tableau Server の初期ノードで TSM コマンドを実行して、Independent Gateway のインスタンスに関する詳細を使用してサーバーを構成する必要があります。

IG のインストールは、次の手順で行います。

- プラットフォーム固有のインストーラーを実行します。
- インストール後のスクリプトを実行します。これは、セットアッププログラムによって自動的に行われます。
- TSM を使用して Independent Gateway インスタンスを有効にします。

### ステップ 1: Tableau Server のダウンロードとインストール

1. [TSM のインストール](https://help.tableau.com/current/server/ja-jp/setup.htm): このトピックの説明に従い、セットアップ プログラムを実行して TSM をインストールするステップ 1 ～ 5 を完了してください。
2. [Tableau Server のライセンス認証と登録](https://help.tableau.com/current/server/ja-jp/activate.htm): ライセンス認証手順で Tableau Server キーと Advanced Management キーを指定します。次のコマンドを 2 回実行する必要があります。まずは Tableau Server のプロダクト キーと、次に Advanced Management プロダクト キーと共に実行します。
    
    `tsm licenses activate -k <product key>`
3. [初期ノード設定の構成](https://help.tableau.com/current/server/ja-jp/config_general.htm): トピックの説明に従って、最初のノード設定を構成します。

### ステップ 2: Independent Gateway のダウンロードとインストール

Tableau Server Independent Gateway のインストール ファイルをダウンロードしたら、次の手順に従って Independent Gateway をインストールします。

1. Independent Gateway をインストールするコンピューターで、管理者権限のユーザーでサインインし、ダウンロードしたインストール ファイルをダブルクリックします。
2. 最初の画面で、続行する前にライセンス契約に同意する必要があります。
3. ライセンス契約に同意した後、次の 2 つのアクションのいずれかを実行します。
    
    - \[インストール\] をクリックして、Independent Gateway をインストールする  
        または
    - \[カスタマイズ\] をクリックして、インストール場所を変更してから、Independent Gateway をインストールする
        
        デフォルトでは、Independent Gateway は `C:\Program Files\Tableau\Tableau Server\independentgateway` にインストールされます。新しいパスを参照するか、入力することにより、別の場所 (別のドライブを含む) を選択できます。
        
        インストール場所を指定したら、\[インストール\]をクリックして、その場所に Independent Gateway をインストールします。
4. セットアップ プログラムによって Independent Gateway がインストールされ、`initialize-tsig.bat` スクリプトが自動的に実行されます。
    
    インストーラーによってコマンド ウィンドウが開き、Independent Gateway の構成に使用する値の入力を求められます。
    
    - `TSIG_TS_CLUSTER` — 必須デフォルト値はありません。プロンプトが表示されたら、値を入力する必要があります。
        
        これは、インターネット アドレスまたは Tableau Server クラスター内のすべてのノードのアドレスである必要があります。ワイルドカードを使用でき、サブネットマスクを使用して複数のノードを指定できます。複数のアドレスを指定するには、アドレスをスペースで区切ります。値は、Apache httpdmod\_authz\_host の「必須」ディレクティブで受け入れ可能な形式で指定する必要があります。詳しくは、「[https://httpd.apache.org/docs/2.4/mod/mod\_authz\_host.html](https://httpd.apache.org/docs/2.4/mod/mod_authz_host.html)」を参照してください。
    - `TSIG_HK_PORT` — デフォルト値は `21319` です。これは、Tableau Server から着信するハウスキーピング要求に使用されるポートです。
    - `TSIG_HK_PROTOCOL` — デフォルト値は `http` です。有効な値は `http` と `https` です。これは、Tableau Server からのハウスキーピング要求に使用されるプロトコルです。
    - `TSIG_PORT` — デフォルト値は `80` です。外部要求に使用されるポートです。
    - `TSIG_PROTOCOL` — デフォルト値は `http` です。有効な値は `http` と `https` です。これは、外部要求に使用されるプロトコルです。
    - `TSIG_INSTANCE_ID` - デフォルト値はマシン名です。Independent Gateway インスタンスの一意の識別子です。
5. スクリプトの実行が完了し、Independent Gateway が初期化されると、セットアップは終了します。

### ステップ 3: Tableau Server で独立ゲートウェイを有効化

Independent Gateway をインストールして構成する最後の手順は、Tableau Server で Independent Gateway を有効にすることです。これを行うには、1 つまたは複数の Independent Gateway インスタンスを識別し、Tableau Server と Independent Gateway 間の通信に必要な詳細を Tableau Server に提供する JSON ファイルとともに、TSM コマンド `tsm topology external-services gateway enable -c <file>` を使用します。

Independent Gateway を有効にするには、Tableau Server を停止状態にする必要があります。

#### Independent Gateway JSON ファイルの内容

Tableau Server で Independent Gateway インスタンスの有効化に使用する JSON ファイルには、以下が含まれている必要があります。

- **id**: ID の値は、特定のインスタンスの TSIG\_INSTANCE\_ID と一致する必要があります。初期化中にこれを指定しなかった場合のデフォルト値は、Independent Gateway コンピューターのマシン名 (%COMPUTERNAME%) です。JSON ファイル内の値は、`hostname` コマンドの出力と一致する必要があります。
- **host**: ホストは、Independent Gateway コンピューターの DNS で解決可能な名前である必要があります。
- **port**: ポートは、Independent Gateway インスタンスで指定した TSIG\_HK\_PORT 値と一致する必要があります。初期化中にこれを指定しなかった場合のデフォルト値は「21319」です。
- **protocol**: プロトコルは、Independent Gateway インスタンスで指定した TSIG\_HK\_PROTOCOL と一致する必要があります。初期化中にこれを指定しなかった場合のデフォルト値は「http」です。
- **authsecret:** 認証シークレットは、Independent Gateway インスタンスの初期化スクリプトで作成されたシークレットと一致する必要があります。

#### Independent Gateway の認証シークレット

初期化スクリプトは、各 Independent Gateway コンピューターに一意の共有シークレットを作成します。Tableau Server で Independent Gateway を有効にするには、このシークレットが必要です。シークレットをコピーして、JSON ファイルに「authsecret」として含めます。

共有シークレットは、次の場所の `tsighk-auth.conf` ファイルにあります。

C:\\ProgramData\\Tableau\\Tableau Server\\independentgateway\\config\\tsighk-auth.conf

#### Independent Gateway の JSON ファイルの例

JSON ファイルは以下の形式である必要があります。この JSON ファイルの例では、デフォルト値がある場合はデフォルト値を示しています。ご利用のファイルでは、Independent Gateway のインストール状況とお客様の組織に合わせて、実際の値を使用する必要があります。

{  
 "independentGateways": \[
  {
    "id": "<IGCOMPUTER>",
    "host": "<DNS name of Independent Gateway computer>",
    "port": "21319",
    "protocol": "http",
    "authsecret": "<shared-secret01>"
  },
  {
    "id": "<IGCOMPUTER2>",
    "host": "<DNS name of second Independent Gateway computer>",
    "port": "21319",
    "protocol": "http",
    "authsecret": "<shared-secret02>"
  }
 \]
}

### Tableau Server で Independent Gateway を有効化

Independent Gateway のインストールを完了するには、TSM を使用して Independent Gateway を有効にする必要があります。

1. JSON 構成ファイルを Tableau Server の初期ノードにコピーします。
2. 初期ノードで、管理者としてコマンド プロンプトを開きます。
3. 次のコマンドを実行して Tableau Server を停止し、JSON 構成ファイルを使用して Independent Gateway を有効にして、サーバーを再起動します。
    
    tsm stop
    tsm topology external-services gateway enable -c tsig.json
    tsm start

### ステップ 4: Tableau Server で Independent Gateway を確認

ブラウザーに Independent Gateway のアドレスを入力すると、Tableau Server のサインイン ページに移動できるはずです。

Independent Gateway とバックエンドの Tableau Server デプロイメントとの間にファイアウォールがある場合は、直接接続できるように Tableau Server プロセスのポートを開く必要があります。詳細については、「[直接接続](https://help.tableau.com/current/server/ja-jp/server_tsig_configure.htm#Direct)」を参照してください。

または、Independent Gateway をリレー接続用に構成することにより、ポートの要件を最小限に抑えることもできます。詳細については、「[リレー接続](https://help.tableau.com/current/server/ja-jp/server_tsig_configure.htm#Relay)」を参照してください。