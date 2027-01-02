---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0353716849e694464f1bbf84a5b3f86ec3fa07c294a399fd354436d5d46ac592
title: CloudHub 2.0 ネットワークアーキテクチャ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-networking-guide.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-networking-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 814632fc3fe4497fe4a20f31af39da2a145aa3b9969f235c2a208832c65629b3
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# CloudHub 2.0 ネットワークアーキテクチャ

CloudHub 2.0 は、MuleSoft の完全に管理されコンテナ化されたサービスとしてのインテグレーションプラットフォーム (iPaaS) です。API とインテグレーションを軽量コンテナとしてクラウドにデプロイします。これにより、これらの保守性、安全性、拡張性が確保されます。

このドキュメントでは、CloudHub 2.0 ネットワーク、ネットワークインターフェース、ネットワークサービスの設定と管理に関する情報が提供されます。各種シナリオについては、[デプロイメントオプション](https://docs.mulesoft.com/jp/runtime-manager/deployment-strategies)を参照してください。

CloudHub 2.0 ネットワークアーキテクチャの基本コンポーネントは、HTTP ロードバランサー、Mule レプリカ DNS レコード、非公開スペース、リージョンサービスです。

- [\[HTTP Load Balancer\]](<#HTTP Load Balancer>)
- [\[DNS Records\]](<#DNS Records>)
- [\[Private Spaces Configurations\]](<#Private Spaces Configurations>)
- [\[Regional Services\]](<#Regional Services>)​

![非公開スペースの CloudHub 2.0 ネットワークアーキテクチャの基本コンポーネント](/mulesoft/current/ja-jp/cloudhub-2/_images/ch2-networking-architecture-ps-diagram.png)

![共有スペースの CloudHub 2.0 ネットワークアーキテクチャの基本コンポーネント](/mulesoft/current/ja-jp/cloudhub-2/_images/ch2-networking-architecture-shs-diagram.png)

## [](#http-ロードバランサー)HTTP ロードバランサー

CloudHub 2.0 はすべてのインテグレーションに負荷分散サービスを提供します。デフォルトのエンドポイントを使用することも、独自の証明書を使用してカスタムエンドポイントをプロビジョニングすることもできます。

アプリケーションを 2 つ以上のレプリカにデプロイすると、CloudHub 2.0 は、割り当てたレプリカで HTTP 要求を自動的に分散する HTTP 負荷分散サービスを提供します。

CloudHub 2.0 負荷分散サービスは、アプリケーションレプリカ間でラウンドロビン方式の負荷分散を実行します。これにより、水平拡張性を確保できます。また、この負荷分散サービスでは、アプリケーションのアップグレード時に切り替えが透過的に実行されます。[CloudHub 2.0 にデプロイされたアプリケーションの更新](https://docs.mulesoft.com/jp/cloudhub-2/ch2-update-apps)を参照してください。

CloudHub 2.0 にデプロイされる各アプリケーションには、ロードバランサーを参照するデフォルトの公開 DNS レコード (​`<app>.<space-id>.<region>.cloudhub.io`​) と内部 DNS レコード (​`<app>.internal-<space-id>.<region>.cloudhub.io`​) の両方があります。

CloudHub 2.0 非公開スペース負荷分散サービスは、標準 HTTPS ポート ​`443`​ で公開トラフィックを受け入れます。非公開スペースでは、標準 HTTP ポート ​`80`​ で HTTP トラフィックを受け入れることもできます。共有スペースでは、​`80`​ を受け入れません。

### [](#mule-アプリケーションポート)Mule アプリケーションポート

アプリケーションは、予約されたプロパティ ​`${http.port}`​ を介してホスト ​`0.0.0.0`​ とポートをリスンする必要があります。MuleSoft は、このプロパティの値を割り当てます。

負荷分散サービスは、トラフィックをデプロイ済みアプリケーションに転送します。

### [](#アップストリーム-https-トラフィック)アップストリーム HTTPS トラフィック

デフォルトでは、負荷分散サービスは HTTP を介してトラフィックをデプロイ済みアプリケーションに転送します。HTTPS を使用する方法:

- [\[deployment settings (デプロイメント設定)](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy-private-space#configure-endpoint-path)\]​ の ​**\[Ingress (イングレス)\]**​ タブで ​**\[Last-Mile Security (Last -Mile セキュリティ)\]**​ 設定を有効にします。
- 非公開スペースの TLS コンテキストで証明書を指定して、HTTPS をリスンするようにアプリケーションを設定します。

次の例は、HTTPS エンドポイントを公開する Mule アプリケーション設定を示しています。

```console
<http:listener-config name="HTTP_Listener_Configuration" protocol="HTTPS" host="0.0.0.0" port="${http.port}" doc:name="HTTP Listener Configuration" >
		<tls:context name="TLS_Context_Custom_Keystore" doc:name="TLS Context">
			<tls:key-store type="jks" path="server.jks" keyPassword="" password="" alias="" />
		</tls:context>
</http:listener-config>
```

### [](#ロードバランサーの接続)ロードバランサーの接続

クライアントが CloudHub 2.0 ロードバランサー ​`(<app>.<space-id>.<region>.cloudhub.io)`​ を介して実行する要求ごとに、ロードバランサーは 2 つの接続 (クライアントとロードバランサー間の接続とロードバランサーとアプリケーション間の接続) を維持します。接続ごとにロードバランサーは 300 秒のデフォルトのアイドルタイムアウトを管理します。これは、どちらの接続にもデータが送信されていない場合にトリガーされます。この期間にデータが送受信されない場合、ロードバランサーは両方の接続を閉じます。

どちらの側からでも接続の処理に 300 秒を超える時間がかかる場合、処理を非同期で実行します。アイドルタイムアウト値は、Runtime Manager の ​[\[private space settings (非公開スペース設定)](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-advanced#configure-http-requests-and-read-response-timeout)\]​ の ​**\[Advanced (詳細)\]**​ タブ、または Mule アプリケーションの ​[Mule 設定ファイル](https://docs.mulesoft.com/mule-runtime/latest/about-mule-configuration)​の​[グローバル設定](https://docs.mulesoft.com/mule-runtime/latest/global-settings-configuration)​でカスタマイズできます。

## [](#dns-レコード)DNS レコード

次の DNS レコードが CloudHub 2.0 アプリケーションに公開されます。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>*.&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非公開スペース内で実行されるアプリケーション。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ロードバランサーを参照するレコード。このレコードは、カスタムドメイン CNAME の対象として使用します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>*.internal-&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非公開スペース内で実行されるアプリケーション。この DNS レコードの IP アドレスには、​<a href="https://docs.mulesoft.com/jp/cloudhub-2/ch2-private-space-about" class="xref page">非公開スペース</a>​内でのみアクセスできます。​<a href="https://docs.mulesoft.com/jp/cloudhub-2/ch2-shared-space-about" class="xref page">共有スペース</a>​内からはアクセスできません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>internal-&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>内部ロードバランサー。このレコードは、カスタムドメイン CNAME の対象として使用します。この DNS レコードの IP アドレスには、非公開スペース内でのみアクセスできます。共有スペース内からはアクセスできません。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#非公開スペース設定)非公開スペース設定

次の設定は、非公開スペースにのみ適用されます。

### [](#アプリケーション間の通信)アプリケーション間の通信

アプリケーション間の通信方法を次に示します。

- デフォルトの公開 DNS 名: `app.sxjsip.aus-s1.cloudhub.io`
- デフォルトの内部 DNS 名 (非公開スペースのみ): `app.internal-sxjsip.aus-s1.cloudhub.io`
- カスタムドメイン名 (設定されている場合): `acme.example.com`
- クラスターローカル DNS: `app`​ または ​`app.envid.svc.cluster.local:8081`

内部 DNS 名を使用する場合、トラフィックは非公開スペースネットワークに留まります。アプリケーションを非公開スペースにデプロイする場合、外部に公開されるエンドポイントを削除または省略できます。その場合、内部トラフィック用にアプリケーションの内部エンドポイントを使用します。

非公開スペースのローカルエンドポイントを使用する場合、トラフィックは非公開スペース内に留まります。ただし、非公開スペースのローカルエンドポイントは高可用性ではありません。一部の非公開スペース操作 (障害回復など) 中にエンドポイントに到達できなくなることがあります。非公開スペースのローカルエンドポイントでは、同じ環境内のトラフィックのみが許可されます。

### [](#カスタムドメイン名)カスタムドメイン名

カスタム証明書を非公開スペースに適用できます。CloudHub 2.0 は、証明書の CN および SAN リストを解析して、アプリケーションをデプロイするときにそれらのドメインを使用できるようにします。

公開 DNS レコードまたは内部 DNS レコードのいずれかを CNAME に設定します。次に例を示します。

\*.example.com => sxjsip.aus-s1.cloudhub.io
\*.example.com => internal-sxjsip.aus-s1.cloudhub.io

### [](#ip-範囲)IP 範囲

インターネットへのエグレストラフィックは、非公開ネットワーク設定の ​**\[Outbound Static IPs (アウトバウンド静的 IP)\]**​ 項目にリストされている IP アドレスから取得されます。

非公開スペースの有効期間中は、公開 DNS 対象と非公開 DNS 対象の IP は変更されません。

VPN またはトランジットゲートウェイ (TGW) へのエグレストラフィックは、非公開スペースの CIDR ブロックから取得されます。

![UI にリストされているインバウンドおよびアウトバウンド IP](/mulesoft/current/ja-jp/cloudhub-2/_images/ch2-networking-ip-ranges.png)

非公開スペースでは、いくつかのセカンダリ CIDR を内部的に使用します。

BGP ルーティングプロトコルを使用している場合、次の CIDR ブロックをゲートウェイにパブリッシュできます。

100.64.0.0/16
100.66.0.0/16
100.67.0.0/16
100.68.0.0/16

このため、​`100.64.0.0/10`​ は非公開スペースでは​[サポートされません](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#unusable-cidr)​。

ルートマップからこれらのプレフィックスから絞り込むことができます。詳細は、 [「CloudHub 2.0 VPN から余分な BGP ルートを受信する」](https://help.mulesoft.com/s/article/Received-Extra-BGP-routes-from-CloudHub-2-0-VPN)​を参照してください。

非公開スペースの作成時にオンプレミスネットワークの予約済み範囲を指定することもできます。お客様によって指定された予約済み範囲は、CloudHub 2.0 で使用されません。詳細は、​[「予約する企業の CIDR 」](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#reserved-cidr)​を参照してください。

### [](#接続)接続

非公開スペースでは、仮想プライベートネットワーク (VPN) とトランジットゲートウェイ (TGW) の 2 種類の接続がサポートされています。

各 Anypoint VPN 接続にはトンネルが 2 つあり、リモートロケーションにある 1 件のパブリック IP アドレスに接続できます。エンドポイントで両方のトンネルを設定すると、VPN は高可用性になります。

また、冗長 VPN 接続を定義して弾力性を高めることができます。通常、管理対象サービスとして基盤となる VPN サービスがアップグレードされます。ルーチンメンテナンスによって VPN 接続の 2 つのトンネルの片方が短時間だけ無効になることがあります。このときは VPN 接続が他方のトンネルに自動的にフェールオーバーするため、アクセスは中断されません。このため、エンドポイントで両方のトンネルを設定する必要があります。詳細は、 [「Anypoint Dynamic (BGP) VPN の更新でのトンネルの切り替え」](https://help.mulesoft.com/s/article/Tunnel-Switch-in-an-Anypoint-Dynamic-BGP-VPN-Update)​を参照してください。

設計上、TGW 接続は高可用性であるため、冗長 TGW 接続を作成しないでください。詳細は、[トランジットゲートウェイアタッチメント](https://docs.mulesoft.com/jp/cloudhub-2/ps-tgw-about)を参照してください。

CloudHub VPC AWS Direct Connect 接続は、CloudHub 2.0 で非推奨になっています。代わりに、TGW アタッチメントを使用してください。また、TGW がアタッチされている非公開スペースを削除すると、トランジットゲートウェイは保存され、別の非公開スペースに再度アタッチできます。

#### [](#cloudhub-と-cloudhub-2-0-間の接続)CloudHub と CloudHub 2.0 間の接続

[TGW アタッチメント](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-tgw)​を使用して、CloudHub の専用 VPC を CloudHub 2.0 非公開スペースに接続します。CloudHub と CloudHub 2.0 で個別にアタッチメントを適用する必要があります。

### [](#ファイアウォールルールおよびポートアドレス)ファイアウォールルールおよびポートアドレス

HTTP イングレス

デフォルトでは、ポート ​`443`​ および ​`80`​ は、すべての外部インバウンドトラフィックに公開されます。これらのポートを削除または変更して、インバウンドトラフィックを制限できます。

非 HTTP イングレス

デフォルトでは、非 HTTP ポートは開いていません。TCP ポート (30500 ～ 32500) の固定リストを開いて、非 HTTP トラフィックが Mule アプリケーションに流れることを許可できます。これらのポートは、非公開スペース内からのみ到達でき、VPN または TGW から取得されます。非公開スペースで TCP トラフィックを許可する方法についての詳細は、[Application Manager API を使用した TCP を使用するアプリケーションのデプロイ](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy-api)を参照してください。

エグレス

デフォルトでは、アプリケーションは任意の宛先およびポートへのアウトバウンド接続を作成できます。この動作を変更して、エグレストラフィックを制限できます。

インターネットに対するすべてのイングレスルールとエグレスルールを削除できます。その場合、次の制御措置のため、非公開スペースは引き続き通常どおり機能します。

- Anypoint Monitoring の取り込みトラフィックファイアウォールルールがすべての Mule アプリケーションのファイアウォールルールに暗黙的に追加されます。
- 必要不可欠な AWS サービストラフィックフローは、Mule アプリケーションから常に許可されます。
- エグレスルールはアプリケーションレベルで適用できます。詳細は、[アプリケーションレベルのエグレスルールの設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-app-level-egress)を参照してください。
- インターネットゲートウェイへのデフォルトルートを削除できます。ただし、エグレスファイアウォールルールが機能するには、宛先 IP がルーティング可能である必要があります。

## [](#リージョンサービス)リージョンサービス

インテグレーションの DNS レコードとロードバランサーは、アプリケーションをデプロイするリージョンによって異なります。 各リージョンでアプリケーションがどの DNS レコードを使用できるかについて次の表にまとめました。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 12.3456%;">
<col style="width: 12.3456%;">
<col style="width: 18.5185%;">
<col style="width: 1.2345%;">
<col style="width: 28.395%;">
<col style="width: 27.1608%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">リージョン</th>
<th class="tableblock halign-left valign-top">リージョン名</th>
<th class="tableblock halign-left valign-top">コントロールプレーン</th>
<th class="tableblock halign-left valign-top">DNS レコードの例</th>
<th class="tableblock halign-left valign-top">内部 DNS レコードの例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">北米</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">米国東部 (北バージニア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>us-east</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.us-e1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.usa-e1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">米国東部 (オハイオ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>us-east-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.us-e2.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.usa-e2.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">米国西部 (北カリフォルニア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>us-west</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.us-w1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.usa-w1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">米国西部 (オレゴン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>us-west-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.us-w2.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.usa-w2.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">カナダ (中央部)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ca-central</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.ca-c1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.can-c1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">US GovCloud (西部)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>us-gov-west</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US Gov</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.usg-w1.gov.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">南米</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ブラジル (サンパウロ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>br-south</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.br-s1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.bra-s1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">APAC</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Singapore</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ap-southeast</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.sg-s1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.sgp-s1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">オーストラリア (シドニー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ap-southeast-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.au-s1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.aus-s1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">日本 (東京)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>ap-northeast</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.jp-e1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.jpn-e1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="5"><p class="tableblock">ヨーロッパ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アイルランド</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eu-west</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.ir-e1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.irl-e1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドイツ (フランクフルト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eu-central</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.de-c1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.deu-c1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UK (ロンドン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eu-west-2</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">US</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.uk-e1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>&lt;app&gt;.internal-&lt;space-id&gt;.gbr-e1.cloudhub.io</code>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アイルランド (EU コントロールプレーン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eu-west</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.ir-e1.eu1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">-</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ドイツ (EU コントロールプレーン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>eu-central</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>myapp.de-c1.eu1.cloudhub.io</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">-</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [非公開スペース](https://docs.mulesoft.com/jp/cloudhub-2/ch2-private-space-about)
- [SSL エンドポイントと証明書の設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-ssl-endpoints)