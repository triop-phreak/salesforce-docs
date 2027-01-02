---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5d46c12acaa18c8c66357c4a348a2db6c912d8dab7cb28c23b5f7a46ef44c50d
title: 必要なセットアップ情報の収集
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-gather-setup-info.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 329c8ff9de07ab603efd4e682d6b1ea3af72249849e4c5d1efdcdf16b7d2bc09
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 必要なセットアップ情報の収集

次のセクションを使用して、非公開スペースをセットアップするために必要な情報を収集します。 非公開スペースについての詳細は、[非公開スペース](https://docs.mulesoft.com/jp/cloudhub-2/ch2-private-space-about)を参照してください。

この情報にアクセスできない場合は、ネットワーク管理者の支援が必要な可能性があります。 その場合、このセットアップチェックリストを共有してください。

## [](#organization-limits)組織のエンタイトルメントおよび CloudHub 2.0

組織のエンタイトルメントに基づいて、Anypoint Platform では、vCore 消費、ネットワーク接続 (VPN とトランジットゲートウェイアタッチメント)、および非公開スペースに対して制限が適用されます。

CloudHub 1.0 と CloudHub 2.0 でエンタイトルメントクォータが共有されます。組織で CloudHub 1.0 と CloudHub 2.0 の両方を使用する場合、この両方を念頭に置いて消費量を割り当てる必要があります。たとえば、組織に 4 つのネットワーク接続のエンタイトルメントがある場合、組織は CloudHub 1.0 の 1 つのトランジットゲートウェイ接続、CloudHub 2.0 の 1 つのトランジットゲートウェイ接続、および 2 つの VPN (またはこれらの任意の組み合わせ) をサポートできます。つまり、ネットワーク接続のエンタイトルメントが 4 の場合、CloudHub の各バージョンでそれぞれ 4 つのネットワーク接続を取得することはできません。ニーズを満たす十分なエンタイトルメントを組織で確保するには、リソースがエンタイトルメントにどのようにマップされるかを理解する必要があります。

- Private Cloud クォータには、CloudHub 1.0 の VPC (Virtual Private Cloud) と CloudHub 2.0 の非公開スペースの両方が含まれます。
- ネットワーク接続クォータには、CloudHub 1.0 と CloudHub 2.0 の両方の VPN とトランジットゲートウェイアタッチメントが含まれます。
- vCore 使用量クォータは、CloudHub 1.0 と CloudHub 2.0 にデプロイされたアプリケーションに適用されます。

Anypoint Platform では、ユーザーは組織の制限を超えるリソースを消費することはできません。また、Anypoint Platform では、ユーザーは既存のリソースの制限を超えている場合にそのリソースを変更することはできません。CloudHub 2.0 での失敗したアプリケーションのデプロイと失敗した非公開スペースの作成も制限に含まれます。

## [](#setup-info-private-space)非公開スペースのセットアップに必要な情報

次のリストは、非公開スペースをセットアップするために必要な情報が要約されています。 各要件についての詳細は、その後のセクションを参照してください。

**非公開ネットワークのセットアップ**

- [非公開スペース名](#private-space-name)
- [非公開ネットワークリージョン](#private-network-region)
- [CIDR ブロック](#cidr-block)
- [内部 DNS サーバー](#internal-dns-server)​ (省略可能)
    
    - [IP アドレス](#server-ip-addresses)
    - [ドメイン](#domains)

**VPN 接続種別**

- [VPN 名](#vpn-name)
- [リモート IP](#remote-ip-address)
- **[動的ルーティング種別](#dynamic-vpn-routing)**
    
    - [ローカル ASN](#local-asn)
    - [リモート ASN](#remote-asn)
- **[静的ルーティング種別](#static-vpn-routing)**
    
    - [\[Local ASN\]](<#Local ASN>)​(​_最初の VPN のみ_​)
    - [静的 IP プレフィックス](#static-ip-prefixes)
- **[高度なトンネル設定](#advanced-tunnel-configuration)**​ (​_省略可能_​)
    
    - トンネル 1
        
        - [内部 IP CIDR](#inside-ip-cidrs)
        - [事前共有キー](#preshared-keys)
    - トンネル 2
        
        - [内部 IP CIDR](#inside-ip-cidrs)
        - [事前共有キー](#preshared-keys)
    - [自動トンネル開始](#auto-tunnel-initiation)​ (​_最初の VPN のみ_​)
- [**サポートされるゲートウェイデバイス**](#supported-gateway-devices)
    
    - デバイスベンダー
    - デバイスのプラットフォーム
    - デバイスソフトウェア

**冗長 VPN 接続**​ (​_省略可能_​)

- **[動的ルーティング種別](#dynamic-vpn-routing)**
    
    - [リモート IP](#remote-ip-address)
    - [リモート ASN](#remote-asn)
- **[静的ルーティング種別](#static-vpn-routing)**
    
    - [静的 IP プレフィックス](#static-ip-prefixes)
- **[高度なトンネル設定](#advanced-tunnel-configuration)**​ (​_省略可能_​)
    
    - トンネル 1
        
        - [内部 IP CIDR](#inside-ip-cidrs)
        - [事前共有キー](#preshared-keys)
    - トンネル 2
        
        - [内部 IP CIDR](#inside-ip-cidrs)
        - [事前共有キー](#preshared-keys)
- [**サポートされるゲートウェイデバイス**](#supported-gateway-devices)
    
    - デバイスベンダー
    - デバイスのプラットフォーム
    - デバイスソフトウェア

**トランジットゲートウェイアタッチメント種別**

- [トランジットゲートウェイ名](#transit-gateway-name)
- [トランジットゲートウェイリージョン](#transit-gateway-region)
- [トランジットゲートウェイルーティング](#transit-gateway-routing)
- [MuleSoft AWS アカウント ID](#mulesoft-aws-account-id)
- [リソース共有 ID](#resource-share-id-owner)
- [リソース共有オーナー](#resource-share-id-owner)

## [](#private-network-requirements)非公開ネットワーク要件

- [非公開スペース名](#private-space-name)
- [非公開ネットワークリージョン](#private-network-region)
- [CIDR ブロック](#cidr-block)
- [接続種別](#connection-type)
- [内部 DNS サーバー (省略可能)](#internal-dns-server)

### [](#private-space-name)非公開スペース名

非公開スペース名では、1 ～ 36 文字の英数字 (a-z、A-Z、0-9) とハイフン (-) を使用できます。 Runtime Manager では、非公開スペース名で Unicode 文字がサポートされています。

アプリケーションのデプロイメント対象を選択すると、リストに非公開スペース名が表示されます。

非公開スペースの名前を変更することはできません。

### [](#private-network-region)非公開ネットワークリージョン

_リージョン_​は、アプリケーションをデプロイする Amazon リージョン (​`usa-e1`​ など) です。

サポートされているリージョンの完全なリストを次に示します。

US East (Northern Virginia)
US East (Ohio)
US West (Northern California)
US West (Oregon)
Canada (Central)
South America (Sao Paulo)
Europe (Ireland)
Europe (Frankfurt)
Europe (London)
Asia Pacific (Singapore)
Asia Pacific (Sydney)
Asia Pacific (Tokyo)

### [](#cidr-block)CIDR ブロック

_CIDR ブロック_​は、非公開スペースにデプロイされたアプリケーションで使用する CIDR (クラスレスドメイン間ルーティング) 表記の IPv4 アドレスの範囲です。 CIDR ブロックは、非公開スペースのサイズを定義します。 たとえば、非公開ネットワークに ​`10.111.0.0`​ ～ ​`10.111.0.255`​ の 256 個の IP アドレスを付与するには、CIDR ブロックを ​`10.111.0.0/24`​ に設定します。

非公開スペースを作成するときに、CIDR ブロックを指定する必要があります。 非公開スペースを作成した後に、CIDR ブロックのサイズ変更や変更を行うことはできません。 そのため、このパラメーターを設定する前に、要件に適切に対応できることを確認してください。

`/22`​ ブロックをお勧めします。

一部のアドレスはフォールトトレランス、インフラストラクチャ、ダウンタイムなし用に予約されているため、Anypoint VPC に割り当てることができる許容ブロックサイズは ​`/16`​ ～ ​`/24`​ です。ブロックのサイズは、アプリケーションで使用できる IP の数を制限しません。

CIDR ブロックを指定するときは、CIDR ブロックが次の条件を満たしていることを確認してください。

- 非公開 IP スペースからである。
- 他の非公開スペースに割り当てられているほかの CIDR ブロックと重複しない。
- 企業ネットワークで使用されている CIDR ブロックと重複しない。

MuleSoft では、​`10.0.0.0/8`​、​`172.16.0.0/12`​、​`192.168.0.0/16`​ などの標準 RFC 1918 アドレスのサブネットを使用することをお勧めします。

#### [](#unusable-cidr)使用できない非公開スペースネットワークの CIDR

次の CIDR ブロックのリストは使用できません。

100.64.0.0/10
198.19.0.0/16
224.0.0.0/4
169.254.0.0/16
127.0.0.0/8
172.17.0.0/16
0.0.0.0/8

#### [](#reserved-cidr)予約する企業の CIDR (省略可能)

必要に応じて、非公開スペースを作成して非公開ネットワークを設定するときに、予約する企業ネットワークの CIDR に対応する​_予約済み CIDR ブロック_​設定できます。非公開ネットワーク設定で CIDR を予約すると、IP アドレスを非公開スペースに関連付けるときに指定するブロックが Anypoint Platform で使用されなくなります。これにより、企業ネットワークの CIDR と Anypoint Platform インフラストラクチャ間の重複を回避できます。

非公開スペースの作成中に CIDR を予約する戦略は 2 つあります。

1. 予約する企業の CIDR をすべて指定する
    
    企業ネットワーク内で使用するすべての CIDR ブロックを指定します。CloudHub 2.0 では、MuleSoft インフラストラクチャの CIDR プールとの競合が自動的にチェックされ、重複していないオプションが選択されます。  
    このアプローチでは、セットアップが簡略化されますが、指定するリストが長くなる可能性があります。
2. 重複する企業の CIDR を手動で特定する
    
    MuleSoft インフラストラクチャの CIDR プールを手動で確認します。次に、MuleSoft インフラストラクチャの CIDR プールと競合する企業ネットワークの CIDR リストの CIDR のみを指定します。このアプローチでは、指定するリストは最小限に抑えられますが、事前に重複を確認する必要があります。  
    MuleSoft インフラストラクチャの CIDR プールは変更される場合があります。

#### [](#infra-cidr-pool)MuleSoft インフラストラクチャの CIDR プール

Anypoint Platform には、非公開スペースネットワークをプロビジョニングするための内部 CIDR プールとして CIDR のリストがあります。MuleSoft インフラストラクチャの CIDR プールは変更される場合があります。次のいくつかは予約済み CIDR ブロックとして設定できますが、非公開スペースネットワークの CIDR として使用することはできません。

100.64.0.0/16
100.66.0.0/16
100.67.0.0/16
100.68.0.0/16

### [](#internal-dns-server)内部 DNS サーバー (省略可能)

企業ネットワークが内部 DNS サーバーを使用してカスタムドメインへの要求を解決する場合は、これらのサーバーを設定して、非公開スペースにデプロイされたアプリケーションが公開インターネットからは到達できない内部リソースにアクセスできるようにする必要があります。

内部 DNS サーバーを設定するには、内部ドメインサーバーの IP アドレス、および内部 DNS によって解決されるドメインを指定します。

非公開スペースは、指定された DNS サーバーを使用してドメインを解決し、アプリケーションが FQDN を使用してバックエンドリソースを要求する限り、非公開ネットワークで内部ホスト名を使用できます。

#### [](#server-ip-addresses)サーバー IP アドレス

_サーバー IP アドレス_​は、カスタムドメインへの要求を解決する内部 DNS サーバーを識別します。

冗長性を提供するために、複数の内部 DNS サーバーを設定できます。

DNS サーバーの IP アドレスを設定するときは、次の点に注意してください。

- 非公開スペース内で DNS サーバーを設定するため、設定するサーバー IP アドレスは非公開スペースから到達できる必要があります。
    
    サーバーに到達できない場合、DNS 解決は失敗します。
- 複数のサーバーを設定する場合、非公開スペースはリスト内の DNS サーバーに対して、指定されたドメインをいつでも任意の順序で照会します。
- すべてのネームサーバーは同じ DNS レコードを提供する必要があります。
- 非公開スペースは、設定されたネームサーバーから有効な応答を受信した後に、要求を再試行しません。
    
    いずれかのネームサーバーにドメインのレコードがない場合、応答 ​`NXDOMAIN`​ (存在しないドメイン) が返されます。 この応答は有効であるため、非公開スペースは照会を他のサーバーに送信しません。

#### [](#domains)ドメイン

_ドメイン_​は、非公開スペースからアクセスできる必要がある内部ドメインを識別します。 設定された内部 DNS サーバーは指定されたドメインを解決し、外部 DNS サーバーはその他すべてのドメインを解決します。

内部ドメインを設定するには、IP アドレスを指定します。

次の内部非公開 DNS ドメインはサポートされていません。

- `cloudhub.io`
- `mulesoft.com`
- `anypointdns.net`
- `amazon.com`
- `amazonaws.com`
- `compute.internal`
- `io`
- `com`
- `net`
- `internal`
- `local`
- `domain.com`

MuleSoft ドメインまたは公開ドメインを非公開スペースの内部 DNS として追加することはできません。

これらの制限は、それぞれのサブドメインにも適用されます。

回避策として、独自の DNS サーバーで CNAME レコードを作成し、追加する制限付きドメインに許可されたカスタムドメインをリダイレクトします。 [「特定のドメインを CloudHub VPC 内部 DNS に追加できない」](https://help.salesforce.com/s/articleView?id=001119691&type=1)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">設定されたすべてのドメインの合計文字数は 229 です。</td></tr></tbody></table>

### [](#connection-type)接続種別

- [仮想プライベートネットワーク (VPN)](#vpn-requirements)
- [トランジットゲートウェイアタッチメント](#tgw-requirements)

## [](#vpn-requirements)VPN 要件

[Anypoint 仮想プライベートネットワーク](https://docs.mulesoft.com/jp/cloudhub-2/ps-vpn-about)で推奨事項と制限事項を確認してください。

- [VPN 名](#vpn-name)
- [リモート IP アドレス](#remote-ip-address)
- [動的 VPN ルーティング (BGP)](#dynamic-vpn-routing)
- [静的 VPN ルーティング](#static-vpn-routing)
- [ローカル ASN](#local-asn)
- [リモート ASN](#remote-asn)​ (動的ルーティングのみ)
- [静的 IP プレフィックス](#static-ip-prefixes)​ (静的ルーティングのみ)
- [内部 IP CIDR](#inside-ip-cidrs)​ (高度なトンネル設定のみ)
- [事前共有キー](#preshared-keys)​ (高度なトンネル設定のみ)
- [自動トンネル開始](#auto-tunnel-initiation)​ (高度なトンネル設定のみ)
- [サポートされるゲートウェイデバイス](#supported-gateway-devices)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ルーティングを設定する前に、ネットワークを統合して接続数を可能な限り少なく抑えてください。 接続の数には関係なく、非公開スペースごとに最大 95 件のルートテーブルエントリが許可されます。</td></tr></tbody></table>

### [](#vpn-name)VPN 名

_VPN 名_​は、VPN 接続の名前です。

### [](#remote-ip-address)リモート IP アドレス

_リモート IP アドレス_​は、VPN エンドポイントの公開 (1 つの静的) IP アドレスです。

### [](#dynamic-vpn-routing)動的 VPN ルーティング (BGP)

動的ルーティングの場合、ユーザーのデバイスがボーダーゲートウェイプロトコル (BGP) を使用して Anypoint VPN へのルートを動的にアドバタイズします。 デバイスが BGP をサポートしている場合、動的ルーティングを選択できます。それ以外の場合は、静的ルーティングを選択します。

動的 VPN 接続を作成するには、静的 VPN 接続の要件に加えて、VPN デバイスで以下が可能である必要があります。

- BGP ピアリングを確立する
- ルートベースの VPN をサポートする (トンネルを論理インターフェースにバインドする)
- IPsec の場合、Diffie-Hellman フェーズ 2 グループ 2、5、14 ～ 24 を使用した Perfect Forward Secrecy (PFS) の有効化。

### [](#static-vpn-routing)静的 VPN ルーティング

ゲートウェイデバイスが BGP をサポートしていない場合、静的ルーティングを使用する必要があります。 独自のシークレットを提供する場合は、静的ルーティングを使用することもできます。

静的ルーティングでは、Anypoint VPN を介したアクセスを可能にするネットワークのルート (サブネット) を指定する必要があります。

静的 VPN 接続を作成するには、ユーザーの VPN エンドポイントで以下が可能である必要があります。

- 事前共有キー (PSK) を使用して IKE セキュリティアソシエーションを確立する
- トンネルモードで IPsec セキュリティアソシエーションを確立する
- Anypoint Platform がサポートする IPsec 設定の任意の組み合わせを使用する
- 暗号化前に IP パケットを分割する
    
    送信するのに大きすぎるパケットは分割する必要があります。
    
    ゲートウェイデバイスは、パケットをカプセル化する前に分割できる必要があります。
- トンネルごとの 1 つのセキュリティアソシエーション (SA) ペアの使用
    
    Anypoint VPN では、トンネルごとに一意の 1 組の SA ペア (1 つのインバウンド接続と 1 つのアウトバウンド接続) がサポートされます。 一部のポリシーベースのデバイスは、各 ACL (アクセスコントロールリスト) エントリに対して SA を作成します。 この場合は、ルールを統合してから、不要なトラフィックを除去する必要があります。
- IPsec デッドピア検出 (DPD) の使用
    
    DPD により、デバイスはネットワーク条件の変化をすばやく特定できます。 Anypoint Platform エンドポイントでの DPD は ​`DPD Interval: 10`​ と ​`DPD Retries: 3`​ で有効化できます。
- 非対称ルーティングの許可
    
    非対称ルーティングとは、ルーティングポリシーによってネットワークから非公開スペースに送信されるトラフィックと非公開スペースから返されるトラフィックが別々のトンネルを通るルーティング方式です。 Anypoint Platform VPN エンドポイントは、内部アルゴリズムを使用してトンネルを選択するため、戻りパスは動的に決定されます。 デバイスでアクティブ/アクティブトンネル設定を使用している場合は、各 Anypoint VPN 接続で非対称ルーティングを許可する必要があります。
- IPsec の場合、Diffie-Hellman フェーズ 2 グループ 2、5、14 ～ 24 を使用した Perfect Forward Secrecy (PFS) の有効化。

### [](#local-asn)ローカル ASN

_ローカル ASN_​ (自律システム番号) では、VPN の Anypoint Platform 側に割り当てるプライベート ASN (​`64512–65534`​) を指定します。

ネットワークに割り当てられていないプライベート ASN を使用してください。 デフォルト値は ​`64512`​ です。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">静的ルーティングと動的ルーティングの両方に対してローカル ASN を設定します。</td></tr></tbody></table>

ローカル ASN は静的ルーティングには使用されませんが、最初の VPN を作成するときにこの値を指定する必要があります。これは、この非公開スペースに BGP を使用する将来の VPN 接続で必要になるためです。 非公開スペースで作成する後続の VPN では、​**\[Local ASN (ローカル ASN)\]**​ オプションは静的ルーティングに使用できません。

VPN の作成後にローカル ASN を変更するには、最初に既存の接続をすべて削除する必要があります。

### [](#remote-asn)リモート ASN

_リモート ASN_​ では、バックエンドに対応するプライベート ASN を指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">動的ルーティング専用のリモート ASN を設定します。</td></tr></tbody></table>

ネットワークに割り当てられている既存の ASN、またはネットワークに割り当てられていないプライベート ASN (​`64512–65534`​) を使用します。 デフォルト値は ​`65001`​ です。

### [](#static-ip-prefixes)静的 IP プレフィックス

_静的 IP プレフィックス_​は、Anypoint Platform の非公開ネットワークに CIDR 表記でアドバタイズする IP プレフィックスです。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">静的 IP プレフィックスは、静的ルーティングに対してのみ設定します。</td></tr></tbody></table>

VPN 接続の数には関係なく、非公開ネットワークごとに最大 95 件のルートテーブルエントリが許可されます。 この制限を超えないように、ネットワークを統合して接続数を可能な限り少なく抑えてください。

### [](#advanced-tunnel-configuration)高度なトンネル設定 (省略可能)

内部 IP CIDR および事前共有キーにカスタム値を指定する場合、または自動トンネル開始を無効にする場合、トンネル設定をカスタマイズできます。

指定しない値はすべてデフォルトに設定されます。

#### [](#inside-ip-cidrs)内部 IP CIDR

_内部 IP CIDR_​ は、VPN トンネルの内部アドレスの IP アドレス範囲です。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">内部 IP CIDR は、カスタムトンネル設定に対してのみ指定します。 自動トンネル設定の場合、これらの値は自動生成されます。</td></tr></tbody></table>

各トンネルに対して、VPN トンネルの内部アドレスの IP アドレス範囲を入力します。

`169.254.0.0/16`​ 範囲から、サイズ /30 の CIDR ブロックを指定できます。 CIDR ブロックはすべての非公開ネットワーク接続で一意であることが必要です。

次の CIDR ブロックのリストは使用できません。

169.254.0.0/30
169.254.1.0/30
169.254.2.0/30
169.254.3.0/30
169.254.4.0/30
169.254.5.0/30
169.254.169.252/30

#### [](#preshared-keys)事前共有キー

_事前共有キー_​ (PSK) は、VPN トンネルの接続の 2 つのエンドポイント間で以前に共有された共有シークレットです。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">カスタムトンネル設定に対してのみ PSK を指定します。 自動トンネル設定の場合、これらの値は自動生成されます。</td></tr></tbody></table>

静的接続の場合、VPN エンドポイントは事前共有キー (PSK) を使用して IKE セキュリティアソシエーションを確立します。

各トンネルに対して、先頭が 0 ではない 8 ～ 64 文字の値を入力します。 英数字、ピリオド (.)、およびアンダースコア (\_) のみを使用してください。

#### [](#auto-tunnel-initiation)自動トンネル開始

デフォルトでは、VPN トンネルは自動的に開始されます。

このオプションを選択解除した場合、カスタマーゲートウェイからのトラフィックを生成して VPN トンネルを確立する必要があります。

この設定は接続内のすべての VPN に適用され、このオプションは後続の冗長 VPN では使用できません。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">VPN の作成後にトンネル開始を変更すると、この接続内のすべての VPN が再起動されます。</td></tr></tbody></table>

### [](#supported-gateway-devices)サポートされるゲートウェイデバイス

_ゲートウェイデバイス_​は、VPN 接続の組織側にある物理的なアプライアンスまたはソフトウェアアプライアンスです。

ネットワーク管理者は、Anypoint VPN 接続で動作するようにデバイスを設定する必要があります。

Anypoint VPN で動作することがわかっているゲートウェイネットワークデバイスを以下に示します。 テスト済みデバイスのリストに自分のデバイスが記載されていない場合は、要件を参照して、自分のデバイスが Anypoint VPN での使用に適しているかどうかを確認してください。 [動的 VPN ルーティング (BGP)](#dynamic-vpn-routing)​および​[静的 VPN ルーティング](#static-vpn-routing)​を参照してください。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 1. サポートされるゲートウェイデバイス</caption>
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">デバイスベンダー</th>
<th class="tableblock halign-left valign-top">デバイスのプラットフォーム</th>
<th class="tableblock halign-left valign-top">デバイスソフトウェア</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Check Point</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">R77.10 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Cisco</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ASA</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ASA 8.2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">IOS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cisco IOS 12.4 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Dell</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SonicWALL</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SonicOS 5.9 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fortinet</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Fortigate 40+ Series</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">FortiOS 4.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">Juniper</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">J-Series Service Router</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JunOS 9.5 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SRX-Series Services Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">JunOS 11.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ScreenOS 6.1 または 6.2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ISG</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ScreenOS 6.1 または 6.2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Netgate</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">pfSense</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">OS 2.2.5 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Palo Alto Networks</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">PANOS 4.1.2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">Yamaha</p></td>
<td class="tableblock halign-left valign-top" rowspan="6"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RT107e</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RTX1200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RTX1210</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RTX1500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RTX3000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SRT100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Microsoft</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Windows Server</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2008 R2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">2012 R2 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Zyxel</p></td>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Zywall Series</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.静的にルーティングされる Anypoint VPN 接続の場合は 20 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">4.動的にルーティングされる Anypoint VPN 接続の場合は 30 以降</p></td>
</tr>
</tbody>
</table>

## [](#redundant-vpn)冗長 VPN

**リモート ASN**​ のデフォルト値は、最初の VPN から継承されます。 この値は変更できます。

## [](#tgw-requirements)トランジットゲートウェイアタッチメントの要件

- [トランジットゲートウェイ名](#transit-gateway-name)
- [トランジットゲートウェイリージョン](#transit-gateway-region)
- [トランジットゲートウェイのルーティング](#transit-gateway-routing)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ルーティングを設定する前に、ネットワークを統合して接続数を可能な限り少なく抑えてください。 接続の数には関係なく、非公開スペースごとに最大 95 件のルートテーブルエントリが許可されます。</td></tr></tbody></table>

### [](#始める前に)始める前に

CloudHub にトランジットゲートウェイを追加する前に、次の操作を実行します。

- 企業 AWS アカウントでトランジットゲートウェイを作成する。
    
    AWS でのトランジットゲートウェイの作成については、AWS ドキュメントの [「Getting started with transit gateways (トランジットゲートウェイ入門)」](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-getting-started.html)​を参照してください。
    
    1 つのトランジットゲートウェイで最大 10 個の VPC アタッチメントをサポートできます。
- AWS トランジットゲートウェイエンタイトルメントを含む非公開スペースサービスを購入する。
    
    **\[Transit Gateways (トランジットゲートウェイ)\]**​ ページは、Anypoint VPC および VPN ライセンスを持つ Anypoint 組織に Runtime Manager で表示されます。
    
    1 つの Anypoint VPC を AWS トランジットゲートウェイにアタッチするために、1 つの Anypoint VPN ライセンスを使用します。
- 「CloudHub 2.0 Network Administrator (CloudHub 2.0 ネットワーク管理者)」または「CloudHub 2.0 Network Viewer (CloudHub 2.0 ネットワーク閲覧者)」ユーザー権限を使用して Anypoint Platform アカウントにサインインする。
    
    [「Grant Permissions and Roles to Users (ユーザーへの権限とロールの付与)」](https://docs.mulesoft.com/jp/access-management/users#grant-user-permissions)​を参照してください。
- トランジットゲートウェイを通じてアクセス可能にするネットワークのサブネットを識別 (CIDR 表記) する。

### [](#transit-gateway-name)トランジットゲートウェイ名

トランジットゲートウェイアタッチメント名には最大 255 文字の英数字 (a-z、A-Z、0-9) およびハイフン (-) を含めることができます。 Runtime Manager では、非公開スペース名で Unicode 文字がサポートされています。

AWS のトランジットゲートウェイに同じ名前を使用します。 この名前は後から変更できます。

### [](#transit-gateway-region)トランジットゲートウェイリージョン

AWS トランジットゲートウェイの場所に対応するリージョン。

非公開スペースと AWS トランジットゲートウェイは同じリージョンにある必要があります。

### [](#transit-gateway-routing)トランジットゲートウェイのルーティング

トランジットゲートウェイアタッチメントの数に関係なく、VPC ごとに最大 95 件のルートテーブルエントリが許可されます。 制限を超えないように、可能な限り少ない数にネットワークを統合してください。

### [](#mulesoft-aws-account-id)MuleSoft AWS アカウント ID

MuleSoft AWS アカウント ID は、US クラウドや EU クラウドなどのコントロールプレーンによって異なり、トランジットゲートウェイ接続の作成を選択すると、​**\[Add transit gateway (トランジットゲートウェイを追加)\]**​ ページに表示されます。

AWS でリソース共有を作成するときに、この ID を指定して、Anypoint Platform がリソース共有にアクセスできるようにします。

別のチームが AWS 設定を行う場合は、この MuleSoft AWS アカウント ID をチームと共有します。

### [](#resource-share-id-owner)リソース共有 ID およびオーナー

リソース共有 ID およびオーナーは、AWS の ​**\[Create a resource share (リソース共有を作成)\]**​ ページに表示されます。 これらの値を使用して、Anypoint Platform のリソース共有を検証します。

- リソース共有の ​**\[ID\]**​ 項目には英数字 (a-z、A-Z、0-9) およびハイフン (-) を使用できます。
- リソース共有の ​**\[Owner (オーナー)\]**​ 項目には数値しか使用できません。

## [](#関連情報)関連情報

- [非公開スペース](https://docs.mulesoft.com/jp/cloudhub-2/ch2-private-space-about)
- [Anypoint 仮想プライベートネットワーク](https://docs.mulesoft.com/jp/cloudhub-2/ps-vpn-about)