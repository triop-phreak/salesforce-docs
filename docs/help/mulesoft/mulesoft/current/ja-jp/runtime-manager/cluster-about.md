---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 23312ae0214c6a8f9c2e16c3743997f109b808accde647436c5c941ea79cdcb6
title: クラスター
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/cluster-about.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/cluster-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 87faad8dd6403807556babed9257b5aab66e79767a074c9ece08dc79fea3f4d4
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# クラスター

クラスターは、最大 8 台のサーバーから構成され、1 つのデプロイメント対象として、さらには高可用性の処理単位として機能します。サーバーグループとは異なり、クラスター内のアプリケーションインスタンスは相互を認識し、共通の情報を共有して、状況を同期させます。1 台のサーバーが故障した場合は、別のサーバーがアプリケーションの処理を引き継ぎます。1 つのクラスターは複数のアプリケーションを実行できます。

クラスターを作成する前に、Mule Runtime Engine インスタンスを作成して、Mule サーバーを Anypoint Runtime Manager に追加する必要があります。

## [](#マルチキャストクラスターとユニキャストクラスターの比較)マルチキャストクラスターとユニキャストクラスターの比較

クラスターを構成するときに、クラスター内のノードを識別するためのユニキャストオプションまたはマルチキャストオプションのいずれかを指定します。

- **Unicast (ユニキャスト)**​:
    
    ユニキャストクラスターでは、クラスター内のノードの IP アドレスを設定する必要があります。サーバーに複数のインターフェースがある場合は、ノードが他のノードと直接通信できる内部 IP アドレスを使用してください。異なる可用性ゾーンまたはリージョン間でクラスタリングを行うと、高速接続が必要であるため、クラスターのパフォーマンスの問題が発生する可能性があります。すべてのクラスターノードを 1 つのサブネットまたは同じ可用性ゾーンに配置することで、パフォーマンスリスクが低減されます。
    
    Mule はサーバーを識別するために IP アドレスを使用するため、ユニキャストクラスター上のサーバーでは、DHCP を使用して IP アドレスを動的に割り当てることはできません。サーバーが再起動され、DHCP を使用して新しい IP アドレスを取得した場合は、新しい IP アドレスを使用してサーバーをクラスターに追加する必要があります。
    
    ユニキャストクラスターにサーバーを追加するには、サーバーの状況が \[Running (実行中)\] になっている必要があります。
- **Multicast (マルチキャスト)**​:
    
    マルチキャストクラスターは、互いに自動検出されたサーバーで構成されます。マルチキャストクラスターに含まれる各サーバーは、同じネットワークセグメント上に存在する必要があります。
    
    マルチキャストクラスターを使用する 1 つの利点は、クラスター内のノードとして設定するサーバーの状況が \[Running (実行中)\] になっている必要はないということです。もう 1 つの利点は、クラスターを再起動することなくノードをクラスターに動的に追加できることです。
    
    多くのネットワークでマルチキャスト機能がブロックされています。そのため、ネットワーク内でマルチキャストを許可するかどうかは、ネットワーク管理者に確認して判断してください。

## [](#関連情報)関連情報

- [Runtime Manager へのサーバーの追加](https://docs.mulesoft.com/jp/runtime-manager/servers-create)
- [Mule 高可用性クラスター](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters)