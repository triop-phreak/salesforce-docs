---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab1e8fe4a4c76edaaef09b122f5328b190e050e908b7161cb4a49245cc1f0b52
title: VPC のプロビジョニング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/vpc-provisioning-concept.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/vpc-provisioning-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1bf7718ddac107195d7f16774f3baff219d4d6dca498ffedc2e540b2821eb91c
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# VPC のプロビジョニング

組織での Anypoint VPC のプロビジョニングは、2 つの主要ステップで構成されます。

1. VPC を作成する。  
    これはセルフサービスプロセスです。Runtime Manager UI または Anypoint Platform CLI を使用して VPC を作成できます。  
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint Platform の基本サブスクリプションには 2 つの Anypoint VPC ライセンスが含まれており、Anypoint Platform 組織に 2 つの VPC の権利が与えられます。Anypoint VPC ライセンス制限に達すると、ユーザーインターフェースの ​<strong>[Create VPC (VPC を作成)]</strong>​ オプションが無効になります。</td></tr></tbody></table>
2. Anypoint VPC に接続する。  
    Anypoint VPC をオンプレミスネットワークに接続するように ​[Anypoint VPN](https://docs.mulesoft.com/jp/cloudhub/to-request-vpc-connectivity)​ または​[トランジットゲートウェイ](https://docs.mulesoft.com/jp/cloudhub/tgw-about)​を設定します。
    
    VPC ピアリングまたは AWS Direct Connect を使用して Anypoint VPC を接続するには、MuleSoft サポート担当者にお問い合わせください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>不要なダウンタイムを回避するために、新しい Anypoint VPC を最初に作成するときに Anypoint VPC 設定を定義することが重要です。<br>
Anypoint VPC を作成した後にこれらの設定を編集する場合は、変更後にすべてのワーカーを削除し、再デプロイする必要があります。</p>
</div>
</td>
</tr>
</tbody></table>

これらの設定は次のとおりです。

- ネットワークのアドレス空間。  
    これで Anypoint VPC のサイズが判断されます。
- VPC の場所。  
    VPC でワーカーをホストできるようにするには、Anypoint VPC をビジネスグループまたは特定の CloudHub リージョンにバインドする必要があります。
    
    - VPC の組織またはビジネスグループ。
    - VPC の CloudHub リージョン。

以下の FAQ を参照し、適切な VPC セットアップを計画する方法を理解してください。

## [](#faq-anypoint-vpc-および-vpn-ライセンス要件の計算方法)FAQ: Anypoint VPC および VPN ライセンス要件の計算方法

IPSec VPN を介して Anypoint VPC を接続するには、デプロイメントシナリオに必要な数のライセンスを所有している必要があります。

Anypoint Platform の基本サブスクリプションには 2 つの Anypoint VPC ライセンスが含まれており、Anypoint Platform 組織にライセンス供与された 2 つ VPC の権利が与えられます。Anypoint VPN ライセンスは Anypoint VPC ライセンスにバンドルされており、各 Anypoint VPC ライセンスでは、リモートロケーションにある 1 つのパブリック IP アドレスに接続する 1 つの VPN ゲートウェイの権利が組織に与えられます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">Anypoint VPN ライセンスは、Anypoint VPC ライセンスと 1 対 1 の関係にする必要はありません。たとえば、1 つの Anypoint VPC で 2 つの Anypoint VPN を使用し、もう 1 つの Anypoint VPC では VPN を使用しないことができます。</td></tr></tbody></table>

Anypoint VPC からアクセスできるようにする各リモートロケーションに、Anypoint VPC ライセンスがもう 1 つ必要です。

## [](#faq_how_to_size_vpc)FAQ: VPC のサイズの計算方法

Anypoint VPC を作成するときに、クラスレスドメイン間ルーティング (CIDR) 表記法を使用して、CIDR ブロック形式でネットワークの IP アドレス範囲を指定する必要があります。  
このアドレス空間は Mule ワーカー用に予約されているので、VPC とピアリングする場合は、データセンターで使用されている他のアドレス空間と重複させることはできません。

Anypoint VPC の適切なサイズを計算するには、専用 IP アドレスの数は、デプロイしたワーカーの数とは同じでないことをまず理解する必要があります。  
CloudHub にデプロイされた各ワーカーで、次の IP 割り当てが行われます。

- フォールトトレランスを向上するために、VPC サブネットを最大 4 つの可用性ゾーンに分割できます。
- いくつかの IP アドレスはインフラストラクチャ用に予約されています。
- ゼロダウンタイムを実現するためにワーカーごとに少なくとも 2 つの IP アドレス。

この構造により、Anypoint VPC に割り当てることができる最小のネットワークサブネットブロックは /24、最大は /16 になります。

Anypoint VPC サブネットのサイズを決めるときの無難な経験則は、VPC にデプロイすることが予想される最大アプリケーション数の 10 倍を計算することです。

## [](#faq-組織内のどこに-anypoint-vpc-を配置するか)FAQ: 組織内のどこに Anypoint VPC を配置するか

組織のシステム管理者として、Anypoint VPC を作成し、メイン組織内の任意のビジネスグループと共有することができます。  
ただし、Anypoint VPC がビジネスグループによって継承されたら、そのビジネスグループのシステム管理者のみが Anypoint VPC を操作できます。たとえば、Anypoint 組織のシステム管理者またはビジネスグループオーナーは、Anypoint VPC を作成、または既存の (所有または継承した) Anypoint VPC を更新し、リージョン、環境、またはその両方のデフォルトに設定できます。  
ただし、このような関連付けがすでに存在している場合、要求した Anypoint VPC によって上書きされます。

ビジネスグループの関連付けを指定しない場合、または組織にビジネスグループがない場合、Anypoint VPC の所有権はメイン組織に関連付けられたままになります。Anypoint VPC が作成される組織が VPC オーナーであり、この組織のシステム管理者が Anypoint VPC を共有できる唯一のユーザーです。  
Anypoint VPC は、メイン組織からビジネスグループのいずれか、またはビジネスグループから子ビジネスグループのいずれかに、縦に共有することができます。  
ビジネスグループによって作成された Anypoint VPC を、階層内の上位にあるビジネスグループと共有することはできません。

メイン組織で Anypoint VPC を作成し、他のビジネスグループと共有することをお勧めします。

## [](#faq-anypoint-vpc-を作成するときにどのリージョンを使用するか)FAQ: Anypoint VPC を作成するときにどのリージョンを使用するか

使用可能な任意の CloudHub リージョン内に Anypoint VPC を作成できます。  
推奨されるリージョンは、Anypoint VPC との接続方法によって異なります。VPN トンネルを使用する場合は、データセンターに最も近い CloudHub リージョンを選択します。  
ただし、プライベート AWS VPC とピアリングする場合は、同じ AWS リージョンに Anypoint VPC を作成する必要があります。

## [](#faq-アプリケーションを-vpc-にデプロイまたは移動する方法)FAQ: アプリケーションを VPC にデプロイまたは移動する方法

MuleSoft アプリケーションを開発や Sandbox などの環境にデプロイします。

デプロイメントのリージョンが VPC リージョンと一致した場合:

- アプリケーションのデプロイメントの時点ですでに環境が VPC に関連付けられている場合は、アプリケーションは VPC 内で動作します。
- アプリケーションのデプロイメント後に環境が VPC に関連付けられた場合は、アプリケーションを再起動するまでは、アプリケーションは VPC 内では動作しません。

デプロイメントのリージョンが VPC リージョンと一致しない場合は、アプリケーションは VPC の外部でデプロイされます。この場合、アプリケーションは VPC で設定されている接続方法にはアクセスできません。

## [](#関連情報)関連情報

- [ネットワークへの VPC 接続の要求](https://docs.mulesoft.com/jp/cloudhub/to-request-vpc-connectivity)