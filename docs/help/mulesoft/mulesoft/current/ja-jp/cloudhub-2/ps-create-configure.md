---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 62c19b11c7ad99c7d61d55dd9ad9e8dda08e4691fd10204e84fea8402dc058fa
title: 非公開スペースの作成
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-create-configure.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f952199168b6456e2a4a15bf2b1cf10a129ad7a30c0e00e0a3adb7600cadf346
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 非公開スペースの作成

ネットワークを Anypoint Platform に拡張するには、CloudHub 2.0 でホストされている​_非公開スペース_​、分離された仮想非公開ネットワークを作成して、アプリケーションをデプロイします。

## [](#create-private-space)非公開スペースを作成する

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
    
    このページには、選択したビジネスグループに関連付けられたすべての非公開スペースが表示されます。
2. **\[Create private space (非公開スペースを作成)\]**​ をクリックします。
3. 非公開スペースの​[名前](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#private-space-name)​を入力して、​**\[Create (作成)\]**​ をクリックします。
    
    非公開スペースの作成後は名前を変更することはできません。

## [](#create-private-network)非公開ネットワークを作成する

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">非公開ネットワーク設定を作成した後に変更することはできません。 設定を変更するには、非公開スペースを削除して再度作成します。 <a href="https://docs.mulesoft.com/jp/cloudhub-2/ps-manage" class="xref page">非公開スペースの管理</a>を参照してください。</td></tr></tbody></table>

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
    
    このページには、選択したビジネスグループに関連付けられたすべての非公開スペースが表示されます。
2. 管理する非公開スペースの名前を選択します。
3. **\[Network (ネットワーク)\]**​ タブで、​**\[Create Private Network (非公開ネットワークを作成)\]**​ をクリックします。
4. **\[Create Private Network (非公開ネットワークを作成)\]**​ ページで、次の手順を実行します。
    
    1. アプリケーションを実行する​[リージョン](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#private-network-region)​を選択します。
    2. アプリケーションで使用できる IP アドレスの範囲である ​[CIDR ブロック](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#cidr-block)​を入力します。
    3. 必要に応じて、非公開スペースに接続する企業の非公開ネットワークの CIDR をカンマ区切りリストで入力して予約します。
        
        企業の CIDR を予約すると、Anypoint Platform は企業の非公開ネットワークと競合しないようにこれらのブロックを使用せずに非公開スペースの IP を作成します。
    4. **\[Create (作成)\]**​ をクリックします。
    
    非公開ネットワークの作成には最大 30 分かかります。
    
    ネットワークが作成されている間、​[外部ネットワークへの接続を作成](#create-connection-to-external-network)​できます。
5. ネットワークの作成が成功したら、​[アプリケーションをデプロイ](https://docs.mulesoft.com/jp/cloudhub-2/ch2-deploy-private-space)​して非公開ネットワーク接続をテストできます。

非公開ネットワークの作成に失敗した場合は、それを削除し、​**\[Create Private Network (非公開ネットワークを作成)\]**​ をクリックして再試行します。

### [](#resolve-private-domains)内部ネットワークの非公開ドメインの解決

企業ネットワークで内部 DNS サーバーを使用してカスタムドメインへの要求を解決する場合は、これらの IP アドレスとドメイン名を使用して非公開スペースを設定します。 非公開スペースは内部 DNS を使用して、非公開ネットワークの内部ホスト名を解決します (アプリケーションからバックエンドリソースを FQDN で呼び出すようにしてください)。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Network (ネットワーク)\]**​ タブで、​**\[Internal DNS servers (内部 DNS サーバー)\]**​ の ​**\[Configure (設定)\]**​ リンクをクリックします。
4. 内部 DNS サーバーの (カンマ区切りの) ​[サーバー IP アドレス](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#server-ip-addresses)​を入力します。
5. 内部 DNS によって解決される (カンマ区切りの) ​[ドメインアドレス](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#domains)​を入力します。
6. **\[Save (保存)\]**​ をクリックします。

内部 DNS を設定したら、​**\[Network (ネットワーク)\]**​ タブに設定済みのサーバー IP アドレスとドメインの数が表示されます。

![「Private Network (非公開ネットワーク)」 セクションの内部 DNS 設定](/mulesoft/current/ja-jp/cloudhub-2/_images/internal-dns.png)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">MuleSoft ドメインまたは公開ドメインを非公開スペースの内部 DNS として追加することはできません。</td></tr></tbody></table>

## [](#create-connection-to-external-network)外部ネットワークへの接続を作成する

非公開ネットワークを作成したら、VPN またはトランジットゲートウェイアタッチメントを使用して外部ネットワークに接続します。

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Network (ネットワーク)\]**​ タブで、​**\[Create Connection (接続を作成)\]**​ をクリックします。
4. **\[Create Connection (接続を作成)\]**​ ページで、接続種別を選択し、​[VPN](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#vpn-name)​ または​[トランジットゲートウェイ](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#transit-gateway-name)​の接続名を入力して、​**\[Next (次へ)\]**​ をクリックします。
    
    選択した接続種別に応じて、次の操作を実行します。
    
    - **VPN**​: [VPN 接続の作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-vpn)の手順に従います。
    - **Transit Gateway (トランジットゲートウェイ)**​: [トランジットゲートウェイアタッチメントの作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-tgw)の手順に従います。

## [](#関連情報)関連情報

- [必要なセットアップ情報の収集](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info)
- [VPN 接続の作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-vpn)
- [トランジットゲートウェイアタッチメントの作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-tgw)
- [非公開スペースの設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-configure)
- [非公開スペースの管理](https://docs.mulesoft.com/jp/cloudhub-2/ps-manage)