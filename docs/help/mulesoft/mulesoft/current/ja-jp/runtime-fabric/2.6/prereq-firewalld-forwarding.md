---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3aec42ab7eed95a8871752ec32b0e411d22f1ffe254f2aec6c26823856001b03
title: firewalld を使用する場合の転送の有効化
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/prereq-firewalld-forwarding.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/prereq-firewalld-forwarding
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 15b70fec3db0f74893189d55654a587fc648b1643a85c4b17a9190b24bcc46b8
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# firewalld を使用する場合の転送の有効化

`firewalld`​ は、iptables を補うファイアウォール管理ツールであり、永続的なネットワークトラフィックルールを定義できます。 Red Hat Enterprise Linux (RHEL) 7.x オペレーティングシステムで ​`firewalld`​ を使用している場合は、docker0 デバイスで転送を有効化する必要があります。 また、10.0.0.0/8 サブネットとの間でやり取りしているすべてのパケットを転送する必要もあります。

## [](#firewalld-を使用しているかどうかを確認する方法)firewalld を使用しているかどうかを確認する方法

システムで firewalld を使用しているかどうかを確認するには、次のコマンドを実行します。

```copy
systemctl status firewalld.service
```

firewalld がインストールされている場合は以下の内容が返されます。

```copy
$ sudo systemctl status firewalld.service
* firewalld.service - firewalld - dynamic firewall daemon
Loaded: loaded (/usr/lib/systemd/system/firewalld.service; enabled; vendor preset: enabled)
Active: inactive (dead)
Docs: man:firewalld(1)
```

firewalld がインストールされていない場合は、エラーメッセージが返されます。

## [](#転送の有効化)転送の有効化

docker0 デバイスで転送を有効化するには、次のコマンドを実行します。

```copy
firewall-cmd --permanent --direct --add-rule ipv4 filter FORWARD 1 -o docker0 -j ACCEPT -m comment --comment "docker subnet"

firewall-cmd --permanent --direct --add-rule ipv4 filter FORWARD 1 -s 10.0.0.0/8 -j ACCEPT -m comment --comment "docker subnet"
```

10.0.0.0/8 サブネットで転送を有効化するには、次のコマンドを実行します。

```copy
firewall-cmd --permanent --direct --add-rule ipv4 filter INPUT 1 -s 10.0.0.0/8 -j ACCEPT -m comment --comment "docker subnet"

firewall-cmd --permanent --direct --add-rule ipv4 filter INPUT 1 -d 10.0.0.0/8 -j ACCEPT -m comment --comment "docker subnet"
```

## [](#転送の確認)転送の確認

転送ルールが設定されていることを確認するには、次のコマンドを実行します。

```copy
firewall-cmd --permanent --direct --get-all-rules
```

出力は次の例のようになります。

ipv4 filter FORWARD 1 -o docker0 -j ACCEPT -m comment --comment 'docker subnet'
ipv4 filter FORWARD 1 -s 10.0.0.0/8 -j ACCEPT -m comment --comment 'docker subnet'
ipv4 filter INPUT 1 -s 10.0.0.0/8 -j ACCEPT -m comment --comment 'docker subnet'
ipv4 filter INPUT 1 -d 10.0.0.0/8 -j ACCEPT -m comment --comment 'docker subnet'

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">これらのルールはノードレベルです。つまり、firewalld がアクティブな場合に Runtime Fabric が正しく機能するようにするには、すべてのノード (コントローラーノードとワーカーノードの両方) でルールを実行して確認する必要があります。</td></tr></tbody></table>