---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f0eacf10e69d22748a17f7ffbf78863ab673ea0d2f76564cd44e812c8b0088d
title: Anypoint Platform PCE の前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/install-checklist.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/install-checklist
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 85e6b749957cc81e9429e915847e35c8bc8675c0c313cf95c1544486318000a3
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE の前提条件

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) をインストールするための前提条件は以下の通りです。

- 組織のオペレーション、ネットワーキング、そしてセキュリティの各チームが、Amazon Web Services (使用する場合)、ハードウェア、ソフトウェア、ネットワーク、NFS など、指定されているインフラストラクチャの前提条件をレビューし、このトピックに記載されているすべての前提条件が完全に満足されていることを確認する必要があります。必要に応じて、MuleSoft の担当者に連絡してサポートを要求してください。
    
    すべての前提条件は、すべての​[サポート対象の環境](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-platform#supported-environments)​に適用されます。
- 以下の分野の知識が必要です。
    
    - Linux システムコマンド。
    - ルートアクセス権による Linux の操作。インストールには、環境内のすべてのサーバーでルートアクセス (​`sudo`​ コマンドを実行するための権限) が必要です。
    - Terraform の操作。環境に AWS が含まれる場合にのみ必要です。
    - SSL や SSH などのリモート接続メカニズム。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-warning" title="Warning"></i>
</td>
<td class="content">
<div class="paragraph">
<p>インストールを行う前に、必ず MuleSoft プロフェッショナルサービスに連絡してください。インストールには MuleSoft プロフェッショナルサービスの関与が必要です。</p>
</div>
<div class="paragraph">
<p>Anypoint Platform PCE をインストールするには、オペレーティングシステム、NFS、および他のソフトウェアの特定のバージョンが必要です。Anypoint Platform PCE で発生するほとんどの問題は、インストールやアップグレードの前に必要な環境がセットアップされていなかったことに起因します。たとえば、以下の状況では既知の問題が発生します。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>AWS を使用する場合に、自分自身の AWS イメージを使用した。</p>
</li>
<li>
<p>Anypoint Platform PCE でサポートされていないバージョンの RHEL、Docker、または他のソフトウェアをインストールする既存のプロビジョニングプロセスを使用した。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

### [](#環境要件)環境要件

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. 前提となる環境関連タスク</caption>
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">タスクの説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-platform" class="xref page">環境がサポート対象であることを確認します</a>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>AWS を使用する場合は、​<a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-aws-terraform" class="xref page">Amazon Web Services (AWS) の前提条件を整えます</a>​。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#ハードウェア前提条件)ハードウェア前提条件

以下のタスクの詳細と手順については、​[「ハードウェアの前提条件」](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2. 前提となるハードウェア関連タスク</caption>
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">タスクの説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware#memory-and-cpu-requirements" class="xref page">メモリと CPU の要件の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware#device-requirements" class="xref page">デバイス要件の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware#device-requirements" class="xref page">ディスク IOPS の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware#load-balancer-requirements" class="xref page">ロードバランサーの設定</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#ソフトウェアの前提条件)ソフトウェアの前提条件

以下のタスクの詳細と手順については、​[「ソフトウェアの前提条件」](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 3. 前提となるソフトウェア関連タスク</caption>
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">タスクの説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>オペレーティングシステムの前提条件</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#verify-linux-distribution" class="xref page">Linux ディストリビューションの確認</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#selinux" class="xref page">SELinux カスタムプロファイルの確認</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#enable-and-load-kernel-modules" class="xref page">カーネルモジュールの有効化と読み込み</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#verify-kernel-settings" class="xref page">カーネル設定の確認</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>サードパーティソフトウェアの前提条件</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#install-logical-volume-manager-2-lvm2" class="xref page">論理ボリュームマネージャー 2 (LVM2) のインストール</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#determine-if-you-are-using-firewalld" class="xref page">firewalld を使用しているかどうかの確認</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#remove-local-dns-servers" class="xref page">ローカル DNS サーバーの削除</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#download-and-install-required-tools" class="xref page">必須ツールのインストール</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#remove-server-configuration-management-software" class="xref page">サーバー設定管理ソフトウェアの削除</a></p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>MuleSoft ソフトウェアの前提条件</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#obtain-install-archive-and-license-key" class="xref page">インストールアーカイブとライセンスキーの取得</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#verify-ip-forwarding-and-bridging" class="xref page">IP 転送とブリッジの確認</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#enable-forwarding-on-docker-device" class="xref page">Docker デバイス上での転送の有効化</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#verify-ssl-certificate-requirements" class="xref page">SSL 証明書の要件の確認</a></p>
</li>
<li>
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software#uninstall-unsupported-software" class="xref page">サポートされないソフトウェアのアンインストール</a></p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

### [](#ネットワークの前提条件)ネットワークの前提条件

以下のタスクの詳細と手順については、​[「ネットワークの前提条件」](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 4. 前提となるネットワーク関連タスク</caption>
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">タスクの説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#verify-static-ips" class="xref page">静的 IP の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#verify-vxlan" class="xref page">VXLAN の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#enable-required-ports" class="xref page">必須ポートの有効化</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#verify-nat-traffic-requirements" class="xref page">NAT のトラフィック要件の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#verify-smtp-server-requirements" class="xref page">SMTP サーバー要件の確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#verify-external-identity-provider-configuration-and-client-management" class="xref page">外部 ID プロバイダー設定の確認とクライアントの管理</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network#synchronize-clocks" class="xref page">クロックの同期</a></p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#nfs-の前提条件)NFS の前提条件

以下のタスクの詳細と手順については、​[「NFS サーバーの前提条件」](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)​を参照してください。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 5. 前提となる NFS 関連タスク</caption>
<colgroup>
<col style="width: 100%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">タスクの説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs#verify-nfs-server-setup" class="xref page">NFS サーバーのセットアップの確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs#verify-required-ports-are-open" class="xref page">必要なポートが開いていることの確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs#verify-nfs-server-is-mounted" class="xref page">NFS サーバーがマウントされていることの確認</a></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs#verify-nfs-performance" class="xref page">NFS パフォーマンスの確認</a></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#環境の確認)環境の確認

[「環境の確認」](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-gravity-check)​の手順を実行して、使用しているインフラストラクチャが Anypoint Platform PCE の要件を満足していることを確認します。