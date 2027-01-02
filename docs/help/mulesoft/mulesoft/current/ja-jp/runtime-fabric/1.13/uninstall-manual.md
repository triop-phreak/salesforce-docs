---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1eba92cac8a726711f374099c53f5203814601c883ce7b0b2df40c152a1a68f0
title: VM/ベアメタルの Runtime Fabric のアンインストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/uninstall-manual.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/uninstall-manual
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 10570bdc774c3f9fc6b3571a34f14f3a5c5d8b785eb501992c0e16cef5515d0f
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# VM/ベアメタルの Runtime Fabric のアンインストール

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>可能な場合は、Equality の会社の値に一致するように、含めない用語を変更しました。顧客の実装に対する影響を回避するために、一部の用語は変更されていません。</p>
</div>
</td>
</tr>
</tbody></table>

Runtime Fabric をアンインストールして gravity クラスターを完全に削除するか、gravity クラスターを削除せずに Runtime Fabric をアンインストールすることができます。

## [](#runtime-fabric-のアンインストールと-gravity-クラスターの削除)Runtime Fabric のアンインストールと gravity クラスターの削除

Runtime Fabric をアンインストールし、VM から gravity クラスターを完全に削除するには、次の手順を実行します。

最初の 2 つのステップを実行して Runtime Manager ですべてのアプリケーションと Runtime Fabric を削除し、VM ディスクのイメージを再適用することで残りのステップをスキップすることもできます。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">この手順を正常に実行するには、すべてのノードを実行し、クラスターに参加させておく必要があります。</td></tr></tbody></table>

1. Runtime Manager を使用して、Runtime Fabric で実行されているすべての Mule アプリケーションを削除します。
    
    関連するすべての環境で、すべてのアプリケーションを削除したことを確認します。
2. Runtime Manager を使用して、Runtime Fabric を削除します。
3. 各ワーカー VM で次のコマンドを実行し、確認メッセージが表示されたら「yes」を入力して確認します。
    
    sudo gravity leave --force
4. 他の任意のノードで ​`gravity status`​ を実行します。​`gravity status`​ を実行してノードが表示されなくなるまでこれを続けます。
5. 各ワーカー VM で次のコマンドを順次実行します。
    
    sudo umount /var/lib/gravity/planet/etcd
    sudo umount /var/lib/gravity
    
    sudo rm -rf /opt/anypoint/runtimefabric /root/.gravity /home/rtf-user/.gravity /var/lib/gravity /tmp/gravity /tmp/gravity-wizard\*
    
    sudo rm /etc/systemd/system/install-teleport-\*.service /etc/systemd/system/install-planet-\*.service /etc/systemd/system/shrink-\*.service /etc/systemd/system/gravity\_\_gravitational.io\_\_teleport\_\_\*.service /etc/systemd/system/gravity\_\_gravitational.io\_\_planet-\*.service
6. `/etc/fstab`​ ファイルで、コメント ​`# Added by RTF`​ が付加されている行を削除します。
7. VM を再起動します。
8. 各コントローラー VM でステップ 3 ～ 7 を繰り返します。
9. 前述の手順が失敗した場合は、次のコマンドを順次実行して手動クリーンアップを実行します。
    
    sudo systemctl stop gravity\_\_gravitational.io\_\_planet-\*.service
    sudo systemctl stop gravity\_\_gravitational.io\_\_teleport\*.service
    
    sudo systemctl disable gravity\_\_gravitational.io\_\_teleport\_\_2.4.7.service
    sudo systemctl disable gravity\_\_gravitational.io\_\_planet-master\_\_5.0.8-1906.service
    
    sudo gravity system uninstall --confirm
    
    sudo umount /var/lib/gravity/planet/etcd
    sudo umount /var/lib/gravity
    
    sudo rm -rf /opt/anypoint/runtimefabric /root/.gravity /rtf-user/.gravity /var/lib/gravity /tmp/gravity /tmp/assets393106389 /tmp/gravity-wizard167466702

## [](#gravity-クラスターを削除しない-runtime-fabric-のアンインストール)gravity クラスターを削除しない Runtime Fabric のアンインストール

Runtime Fabric をアンインストールし、gravity クラスターはそのままにしておくことができます。これは、Runtime Fabric を同じクラスターに再インストールする場合に便利です。これを実行するには、1 つのコントローラーノードで次のコマンドを実行します。

rtfctl uninstall --confirm
rtfctl install <activation\_data>