---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f80c91d5d62ab1677493d676af947a7f5db7767e5af06f990bcffa3f101183e5
title: ハードウェア前提条件
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/prereq-hardware.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a7f8d246e8e79ddeac735e6d6f48807c1df9903790f83ebc4f51284f757445e2
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# ハードウェア前提条件

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) のパフォーマンスと安定性を保証するためには、Anypoint Platform PCE 環境のすべてのノードがこのトピックで説明する要件を満足していることが必要です。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Anypoint Platform PCE をインストールする前に、インフラストラクチャチームは、以下の各セクションをレビューし、記述されているディスクやデバイスの要件を環境が満足していることを確認する必要があります。必要に応じて、MuleSoft の担当者に連絡してサポートを要求してください。</td></tr></tbody></table>

PCE のコンポーネントは 2 つあります。

- Anypoint Platform コア
- Anypoint Monitoring (省略可能)

プラットフォームのパフォーマンス、安定性、高可用性を保証するため、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) は、4 ノードと 7 ノードの 2 つのネットワーク設定をサポートします。

小さな設定:

- コントロールプレーン用の 4 ノード
- Anypoint Monitoring (省略可能なアドオン) 用の追加の 3 ノード
- アセットストレージ用の NFS
- ロードバランサー

大きな設定:

- コントロールプレーン用の 7 ノード
- 監視 (省略可能) 用の追加の 3 ノード
- アセットストレージ用の NFS
- ロードバランサー

どちらの設定でも、高可用性とパフォーマンスを保証するためには、各ノードは別々のサーバーで動作する必要があります。仮想マシンを使用してノードをホストしている場合は、各 VM ノードが別々の物理サーバーで動作していることを確認してください。

## [](#anypoint-platform-コア)Anypoint Platform コア

Anypoint Platform コアを実行するための 4 ノードまたは 7 ノードの前提条件。

### [](#メモリと-cpu-の要件)メモリと CPU の要件

次に、Anypoint Platform コアに必要な最小要件を示します。環境に応じて、必要な CPU またはメモリ量が多くなる可能性があります。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 1. メモリと CPU の要件</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">要件</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">32 GB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 コア</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">記述されているメモリと CPU の要件が満足されていないと、Anypoint Platform PCE のインストールは失敗します。</td></tr></tbody></table>

本番環境では、設定に含まれる各ノードに以下の専用デバイスが必要です。すべてのデバイスが ​**xfs**​ または ​**ext4**​ でフォーマットされている必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 2. 専用デバイス要件の確認</caption>
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">Size (サイズ)</th>
<th class="tableblock halign-left valign-top">最小限の IOPS</th>
<th class="tableblock halign-left valign-top">マウントポイント</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 2 ​<a href="#system-state-directory-device">システム状態ディレクトリデバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">250 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/gravity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">システム設定とメタデータ (データベースとパッケージを含む) を格納します。パッケージサイズは大きくなることがあるため、インストール前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 3 ​<a href="#application-data-device">アプリケーションデータデバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">250 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/data</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーションの設定とデータを格納します。必要なスペースは 250 GB 以上ですが、ユースケースによって変わることがあります。事前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 4 ​<a href="#docker-device">Docker デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/gravity/planet/docker</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Docker のオーバーレイストレージドライバーで使用されます。オーバーレイディレクトリでは 100 GB 以上が必要です。50 GB 以下のデバイスでは、システムパフォーマンスが低下したり、あるいはまったく機能しなかったりします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 5 ​<a href="#etcd-device">etcd デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/gravity/planet/etcd</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスター調整に使用される分散型データベース専用ストレージを提供します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">/tmp (インストーラー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">/ (root)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーファイルをダウンロードして展開するために、ホームディレクトリに 50 GB 以上のスペースが必要です。</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">上の表に示したスペース要件は、平均的な使用状況に基づいています。大量のトラフィックが発生する環境では、MuleSoft プロフェッショナルサービスと共に必要なスペースを確認してください。</td></tr></tbody></table>

### [](#システム状態ディレクトリデバイス)システム状態ディレクトリデバイス

システム状態ディレクトリデバイスの主な目的は、システム設定とメタデータ (データベースやパッケージなど) を格納することです。パッケージサイズは大きくなることがあるため、最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/gravity`​ としてマウントしてください。

次のシェルスニペットは、systemd マウントファイルを使用してシステム状態ディレクトリデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。システム状態ディレクトリデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスで下記の例を利用する場合は、正しいデバイス名を 2 か所で指定することを忘れないようにしてください。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/gravity
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/gravity\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-gravity.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-gravity.mount
sudo systemctl start var-lib-gravity.mount

### [](#アプリケーションデータデバイス)アプリケーションデータデバイス

アプリケーションデータディレクトリの主な目的は、アプリケーションの設定とデータを格納することです。必要な最小スペースは 250 GB ですが、ユースケースによってはさらに多くが必要になることもあります。専用デバイスに十分なスペースを割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/data`​ としてマウントしてください。

次のシェルスニペットは、systemd マウントファイルを使用してアプリケーションデータデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。アプリケーションデータデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスで下記の例を利用する場合は、正しいデバイス名を 2 か所で指定することを忘れないようにしてください。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/data
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/data\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-data.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-data.mount
sudo systemctl start var-lib-data.mount

### [](#etcd-デバイス)etcd デバイス

etcd デバイスの主な目的は、クラスター調整に使用される分散型データベース用の専用ストレージを提供することです。それほど多くのスペースは必要なく、20 GB もあれば十分です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/gravity/planet/etcd`​ としてマウントしてください。

次のシェルスニペットでは、systemd マウントファイルを使用して etcd デバイスを ​`/var/lib/gravity/planet/etcd`​ パスにマウントします。

etcd デバイスは、​`/etc/fstab`​ や別の手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスのガイドとして次の例を使用する場合、正しいデバイス名を 2 か所で指定します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>/var/lib/gravity/planet</code>​ の下にシステム状態デバイスをマウントしてから、このデバイスをマウントします。systemd ユニットを使用してボリュームをマウントしている場合、​<code>After=&lt;device-name&gt;.&lt;mount&gt;</code>​ を使用してマウントの連動関係を宣言します。</td></tr></tbody></table>

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/gravity/planet/etcd
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/gravity/planet/etcd\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-gravity-planet-etcd.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-gravity-planet-etcd.mount
sudo systemctl start var-lib-gravity-planet-etcd.mount

### [](#docker-デバイス)Docker デバイス

特に指定しない限り、Docker のデフォルト設定ではオーバーレイドライバーが使用されます。本番ではこれをお勧めします。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/gravity/planet/docker`​ としてマウントしてください。

次のシェルスニペットの例では、​`systemd`​ マウントファイルを使用して Docker デバイスを ​`/var/lib/gravity/planet/docker`​ パスにマウントします。Docker デバイスは、​`/etc/fstab`​ や別の手段でマウントすることもできます。 この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。 このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>/var/lib/gravity/planet</code>​ の下にシステム状態デバイスをマウントしてから、このデバイスをマウントします。system.d ユニットを使用してボリュームをマウントしている場合、​<code>After=&lt;device-name&gt;.&lt;mount&gt;</code>​ を使用してマウントの連動関係を宣言します</td></tr></tbody></table>

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/gravity/planet/docker
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/gravity/planet/docker\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-gravity-planet-docker.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-gravity-planet-docker.mount
sudo systemctl start var-lib-gravity-planet-docker.mount

## [](#anypoint-monitoring)Anypoint Monitoring

Anypoint Monitoring は、Anypoint Private Cloud でサポートされる省略可能なアドオンです。詳細は、​[「Anypoint Platform PCE での Anypoint Monitoring」](https://docs.mulesoft.com/jp/private-cloud/3.2/anypoint-monitoring)​を参照してください。

前提条件: Monitoring Center アドオン用の追加の 3 ノード。

### [](#メモリと-cpu-の要件-2)メモリと CPU の要件

Monitoring Center アドオンのハードウェア要件は Platform コアのノードとは異なり、より多くの CPU、より多くのメモリ、異なるディスクマウントが必要です。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 3. メモリと CPU の要件</caption>
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">要件</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAM</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">128 GB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">32 コア</p></td>
</tr>
</tbody>
</table>

本番環境では、設定に含まれる各ノードに以下の専用デバイスが必要です。すべてのデバイスが ​**xfs**​ または ​**ext4**​ でフォーマットされている必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 4. 専用デバイス要件の確認</caption>
<colgroup>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コンポーネント</th>
<th class="tableblock halign-left valign-top">Size (サイズ)</th>
<th class="tableblock halign-left valign-top">最小限の IOPS</th>
<th class="tableblock halign-left valign-top">マウントポイント</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 2 ​<a href="#system-state-directory-device">システム状態ディレクトリデバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">250 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/gravity</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">システム設定とメタデータ (データベースとパッケージを含む) を格納します。パッケージサイズは大きくなることがあるため、インストール前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 3 ​<a href="#docker-device">Docker デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/gravity/planet/docker</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Docker のオーバーレイストレージドライバーで使用されます。オーバーレイディレクトリでは 100 GB 以上が必要です。50 GB 以下のデバイスでは、システムパフォーマンスが低下したり、あるいはまったく機能しなかったりします。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 4 ​<a href="#dias-amv-device">Cassandra AMV デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/data/dias-meld および /var/lib/data/dias-cassandra</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Monitoring Center アドオン用の Cassandra データベースデータを保存します。必要なスペースは 250 GB 以上ですが、ユースケースによって変わることがあります。事前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 5 ​<a href="#stolon-amv-device">Stolon AMV デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">250 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/data/stolon-amv</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Monitoring Center アドオン用の Postgres データベースデータを保存します。必要なスペースは 250 GB 以上ですが、ユースケースによって変わることがあります。事前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 7 ​<a href="#influxdb-amv-device">InfluxDB AMV デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4 TB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/data/influxdb</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Monitoring Center アドオン用の InfluxDB データを保存します。必要なスペースは 250 GB 以上ですが、ユースケースによって変わることがあります。事前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">HDD 7 ​<a href="#logstash-amv-device">logstash AMV デバイス</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">/var/lib/data/logstash</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Monitoring Center アドオン用の Logstash データを保存します。必要なスペースは 250 GB 以上ですが、ユースケースによって変わることがあります。事前に最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">/tmp (インストーラー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">/ (root)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10 GB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インストーラーファイルをダウンロードして展開するために、ホームディレクトリに 10 GB 以上のスペースが必要です。</p></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">上の表に示したスペース要件は、平均的な使用状況に基づいています。大量のトラフィックが発生する環境では、MuleSoft プロフェッショナルサービスと共に必要なスペースを確認してください。</td></tr></tbody></table>

### [](#システム状態ディレクトリデバイス-2)システム状態ディレクトリデバイス

システム状態ディレクトリデバイスの主な目的は、システム設定とメタデータ (データベースやパッケージなど) を格納することです。パッケージサイズは大きくなることがあるため、最小サイズ要件を見積もって、十分なスペースを専用デバイスとして割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/gravity`​ としてマウントしてください。

次のシェルスニペットは、​`systemd`​ マウントファイルを使用してシステム状態ディレクトリデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。システム状態ディレクトリデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/gravity
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/gravity\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-gravity.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-gravity.mount
sudo systemctl start var-lib-gravity.mount

### [](#docker-デバイス-2)Docker デバイス

特に指定しない限り、Docker のデフォルト設定ではオーバーレイドライバーが使用されます。本番ではこれをお勧めします。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/gravity/planet/docker`​ としてマウントしてください。

次のシェルスニペットの例では、​`systemd`​ マウントファイルを使用して Docker デバイスを ​`/var/lib/gravity/planet/docker`​ パスにマウントします。Docker デバイスは、​`/etc/fstab`​ や別の手段でマウントすることもできます。 この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。 このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>/var/lib/gravity/planet</code>​ の下にシステム状態デバイスをマウントしてから、このデバイスをマウントします。system.d ユニットを使用してボリュームをマウントしている場合、​<code>After=&lt;device-name&gt;.&lt;mount&gt;</code>​ を使用してマウントの連動関係を宣言します</td></tr></tbody></table>

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/gravity/planet/docker
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/gravity/planet/docker\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-gravity-planet-docker.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-gravity-planet-docker.mount
sudo systemctl start var-lib-gravity-planet-docker.mount

### [](#dias-データデバイス)DIAS データデバイス

DIAS データディレクトリデバイスの主な目的は、Monitoring Center アドオンの Cassandra および Meld データベースデータを保存することです。必要な最小スペースは 250 GB ですが、ユースケースによってはさらに多くが必要になることもあります。専用デバイスに十分なスペースを割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/data`​ としてマウントしてください。

次のシェルスニペットは、​`systemd`​ マウントファイルを使用してアプリケーションデータデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。アプリケーションデータデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/data
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/data\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-data-dias.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-data-dias.mount
sudo systemctl start var-lib-data-dias.mount

マウントしたら、必要に応じて次のディレクトリをすべての Monitor Center アドオンノードに作成します。

- /var/lib/data/dias-cassandra
- /var/lib/data/dias-meld

### [](#stolon-amv-デバイス)Stolon AMV デバイス

Stolon AMV ディレクトリデバイスの主な目的は、Monitoring Center アドオンの Postgres データベースデータを保存することです。必要な最小スペースは 250 GB ですが、ユースケースによってはさらに多くが必要になることもあります。専用デバイスに十分なスペースを割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/data/stolon-amv`​ としてマウントしてください。

次のシェルスニペットは、​`systemd`​ マウントファイルを使用してアプリケーションデータデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。アプリケーションデータデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/data/stolon-amv
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/data/stolon-amv\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-data-stolon-amv.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-data-stolon-amv.mount
sudo systemctl start var-lib-data-stolon-amv.mount

### [](#influxdb-amv-デバイス)InfluxDB AMV デバイス

InfluxDB AMV ディレクトリデバイスの主な目的は、Monitoring Center アドオンの InfluxDB データを保存することです。必要な最小スペースは 250 GB ですが、ユースケースによってはさらに多くが必要になることもあります。専用デバイスに十分なスペースを割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/data/influxdb`​ としてマウントしてください。

次のシェルスニペットは、​`systemd`​ マウントファイルを使用してアプリケーションデータデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。アプリケーションデータデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/data/influxdb
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/data/influxdb\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-data-influxdb.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-data-influxdb.mount
sudo systemctl start var-lib-data-influxdb.mount

マウントしたら、必要に応じて次のディレクトリをすべての Monitor Center アドオンノードに作成します。

- /var/lib/data/influxdb/data
- /var/lib/data/influxdb/meta

### [](#logstash-amv-デバイス)Logstash AMV デバイス

Logstash AMV ディレクトリデバイスの主な目的は、Monitoring Center アドオンの Logstash データベースデータを保存することです。必要な最小スペースは 250 GB ですが、ユースケースによってはさらに多くが必要になることもあります。専用デバイスに十分なスペースを割り当てることが重要です。

このデバイスは、​`xfs`​ または ​`ext4`​ としてフォーマットし、​`/var/lib/data/logstash`​ としてマウントしてください。

次のシェルスニペットは、​`systemd`​ マウントファイルを使用してアプリケーションデータデバイスをマウントする例として提供されており、そのまま本番環境で使用することはできません。アプリケーションデータデバイスは、​`/etc/fstab`​ などの手段でマウントすることもできます。この要件を満足するのに最適な手段は、システム管理者と相談して決めてください。このプロセスのガイドとして次の例を使用する場合、2 か所で ​`<device name>`​ を正しいデバイス名に置き換えます。

sudo mkfs.ext4 /dev/<device name>
sudo mkdir -p /var/lib/data/logstash
echo -e "\[Mount\]\\nWhat=/dev/<device name>\\nWhere=/var/lib/data/logstash\\nType=ext4\\n\[Install\]\\nWantedBy=local-fs.target" | sudo tee /etc/systemd/system/var-lib-data-logstash.mount
sudo systemctl daemon-reload
sudo systemctl enable var-lib-data-logstash.mount
sudo systemctl start var-lib-data-logstash.mount

## [](#デバイスの確認)デバイスの確認

すべてのデバイスがすべてのノードで同じようにセットアップされていることを確認するには、Anypoint Monitoring ノードと Visualizer ノードで ​`lsblk`​ コマンドを実行します。​`lsblk`​ からの出力が次の例のようになっていることを確認してください。

\[root@ip-0-0-0-0 ~\]# lsblk
NAME    MAJ:MIN RM  SIZE  RO TYPE MOUNTPOINT
xvda    202:0    0   90G   0 disk
├─xvda1 202:1    0    1M   0 part
└─xvda2 202:2    0   90G   0 part /
xvdb    202:16   0  100G   0 disk /var/lib/gravity/planet/docker
xvdd    202:48   0  250G   0 disk /var/lib/data
xvde    202:64   0  250G   0 disk /var/lib/gravity
xvdf    202:64   0  250G   0 disk /var/lib/data/stolon-amv
xvdg    202:64   0  250G   0 disk /var/lib/data/influxdb
xvdh    202:64   0  250G   0 disk /var/lib/data/logstash
xvdi    202:64   0   20G   0 disk /tmp

## [](#ディスク-iops-の確認)ディスク IOPS の確認

ハードウェアまたは仮想化プロバイダーによっては、ディスク IOPS (I/O オペレーション/秒) を設定できます。​`iops`​ コマンドを使用して、各デバイスの IOPS を確認します。

$ sudo ./iops --time 2 /dev/xvdb
/dev/xvdb, 107.37 GB, 32 threads:
 512   B blocks: 1893.0 IO/s, 946.5 KiB/s (  7.8 Mbit/s)
   1 KiB blocks: 1354.8 IO/s,   1.3 MiB/s ( 11.1 Mbit/s)
   2 KiB blocks: 1091.8 IO/s,   2.1 MiB/s ( 17.9 Mbit/s)
   4 KiB blocks:  807.1 IO/s,   3.2 MiB/s ( 26.4 Mbit/s)
   8 KiB blocks:  803.7 IO/s,   6.3 MiB/s ( 52.7 Mbit/s)
  16 KiB blocks:  787.4 IO/s,  12.3 MiB/s (103.2 Mbit/s)
  32 KiB blocks:  700.8 IO/s,  21.9 MiB/s (183.7 Mbit/s)
  64 KiB blocks:  590.0 IO/s,  36.9 MiB/s (309.3 Mbit/s)
 128 KiB blocks:  327.6 IO/s,  40.9 MiB/s (343.5 Mbit/s)
...

## [](#ロードバランサーの要件)ロードバランサーの要件

Anypoint Platform PCE は複数のサーバーがある本番環境で実行する必要があります。サーバー間でトラフィックを分散し、特定のポートへのアクセスを制限するには、ロードバランサーを用意して設定する必要があります。

NGINX を含め、任意のロードバランサーを使用できます (NGINX は必須ではありません)。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><a href="https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-aws-terraform" class="xref page">Anypoint Platform PCE 用 AWS Provisioner</a>​ を使用している場合は、別途ロードバランサーを設定する必要はありません。インストール中に必要な設定で Amazon ELB が作成されます。</td></tr></tbody></table>

### [](#ロードバランサーの設定)ロードバランサーの設定

任意の方法を使用してクライアント要求を分散するようにロードバランサーを設定できますが、ほとんどのコンテキストではラウンドロビン方式が最適です。ネットワークのすべてのマシン (Anypoint Platform PCE ノードを含む) で使用可能な IP アドレスを使用してロードバランサーにアクセスできることを確認してください。

ロードバランサーは次の TCP ポートをルーティングする必要があります。

<table class="tableblock frame-all grid-all fit-content spread">
<caption class="title">Table 5. TCP ポートのルーティング要件</caption>
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ロードバランサーポート</th>
<th class="tableblock halign-left valign-top">インスタンスポート</th>
<th class="tableblock halign-left valign-top">内部用途</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>80</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30080</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPs への HTTP のリダイレクト</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>443</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30443</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS ポート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>8083</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30883</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime で証明書の認証および更新を行うための HTTPS ポート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>8889</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30889</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime を接続するための WebSocket ポート</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>8895</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>30895</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">(Monitoring Center が有効化されている場合のみ)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>9500</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>32009</code></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ops Center アクセスポート</p></td>
</tr>
</tbody>
</table>

それぞれのケースで、ロードバランサーはロードバランサーポートでリスンし、受信要求をインスタンスポートにリダイレクトする必要があります。Anypoint Platform PCE のインストールには、設定済みの各インスタンスポートでリスンし、「内部用途」列に記載したアクションを実行する内部 NGINX サーバーが含まれます。

ロードバランサーはアドレス ​`HTTP:10256/healthz`​ をポーリングしてプラットフォームサーバーで状態チェックを実行し、アクセス可能であることを確認する必要があります。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ロードバランサーで SSL 証明書を設定しないでください。TLS 終了は、アクセス管理を使用して設定された証明書のあるプラットフォームによって処理されます。​<a href="https://docs.mulesoft.com/jp/private-cloud/3.2/config-workflow" class="xref page">「Anypoint Platform PCE の設定」</a>​を参照してください。</td></tr></tbody></table>

### [](#nginx-を使用してロードバランサーを実装する)Nginx を使用してロードバランサーを実装する

1. `/etc/nginx/stream.d/*`​ で定義されたすべての設定プロパティを参照して、​`/etc/nginx/nginx.conf`​ ファイルでストリームブロックを有効にします。
    
    ```json
    stream {
       include /etc/nginx/stream.d/*.conf;
    }
    ```
2. `/etc/nginx/conf.d`​ から ​`default.conf`​ ファイルを削除します。
3. `/etc/nginx/stream.d`​ という名前のフォルダーを作成し、そのフォルダー内で ​`onprem.conf`​ という名前のファイルを作成します。
4. 次のコンテンツを ​`onprem.conf`​ に貼り付けます。
    
    ```json
    server {
       listen 80;
       proxy_pass 0.0.0.0:30080;
    }
    
    server {
       listen 443;
       proxy_pass 0.0.0.0:30443;
    }
    
    server {
       listen 8083;
       proxy_pass 0.0.0.0:30883;
    }
    
    server {
       listen 8889;
       proxy_pass 0.0.0.0:30889;
    }
    
    server {
       listen 8895;
       proxy_pass 0.0.0.0:30895;
    }
    
    server {
       listen 9500;
       proxy_pass 0.0.0.0:32009;
    }
    
    server {
       listen 9501;
       proxy_pass 0.0.0.0:30083;
    }
    ```
5. NGINX を起動する前に SELinux でデフォルトのポートを有効にします。次のコマンドを 1 つずつ実行します。
    
    semanage port -a -t http\_port\_t  -p tcp 8083
    semanage port -a -t http\_port\_t  -p tcp 8889
    semanage port -a -t http\_port\_t  -p tcp 8895
    semanage port -a -t http\_port\_t  -p tcp 9500
    semanage port -a -t http\_port\_t  -p tcp 9501
6. NGINX を起動します。
    
    service nginx restart

## [](#関連情報)関連情報

- [環境要件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-platform)
- [ソフトウェアの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software)
- [ネットワークの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network)
- [NFS サーバーの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)
- [インストール前の検証](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-gravity-check)
- [Nginx](https://www.nginx.com/)
- [Anypoint Monitoring](https://docs.mulesoft.com/jp/private-cloud/3.2/anypoint-monitoring)