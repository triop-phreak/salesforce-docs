---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fd423ad7e3f15aa29f9b367eeb409421f5ed26be4974274464daf67965507598
title: VM/ベアメタルの Runtime Fabric のインストールの開始
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/install-create-rtf-arm.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59af253d657b7df76cea693d789a13f40c470f889ca514e6dbfd3b89bfe03378
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# VM/ベアメタルの Runtime Fabric のインストールの開始

VM/ベアメタルの Runtime Fabric をインストールする前に、Runtime Manager を使用して Runtime Fabric を作成します。

## [](#始める前に)始める前に

VM/ベアメタルに Anypoint Runtime Fabric をインストールする前に、次のトピックを確認してください。

- [VM/ベアメタルの Anypoint Runtime Fabric](https://docs.mulesoft.com/jp/runtime-fabric/1.13/index-vm-bare-metal)
- [Anypoint Runtime Fabric インストールの前提条件](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)
- [制限事項](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-limitations)

次の点にも注意してください。

- 以下のように Runtime Manager に ​**\[Runtime Fabric\]**​ タブが表示されない場合、各自のアカウントで Anypoint Runtime Fabric が有効になるようにカスタマーサクセスマネージャーに依頼してください。
- 利用可能な最新の Runtime Fabric エージェントバージョンを使用してクラスターを作成してください。最新バージョンを使用できない場合は、 [「How to Specify the RTF Agent Version in Upgrades^ (アップグレード時に RTF エージェントバージョンを指定する方法)」](https://help.mulesoft.com/s/article/RTF-Agent-upgrade-path)​を参照してください。

## [](#runtime-manager-を使用して-runtime-fabric-を作成する)Runtime Manager を使用して Runtime Fabric を作成する

1. Anypoint Platform から \[Runtime Manager\] を選択します。
2. **\[Runtime Fabric\]**​ をクリックします。
3. **\[Create Runtime Fabric (Runtime Fabric を作成)\]**​ をクリックします。
4. Runtime Fabric の名前を指定します。
5. \[VMs or bare metal (VM またはベアメタル)\] オプションを選択します。
6. **\[Next (次へ)\]**​ をクリックします。
7. Runtime Fabric の作成後、Runtime Manager には、対応するアクティベーションデータが表示されます。このデータを記録して、VM/ベアメタルインストーラーで Runtime Fabric を実行するときに使用します。

Runtime Manager の初期設定では、Runtime Fabric がアクティベーション状態であることが示されます。これは、VM/ベアメタルの Runtime Fabric がインストールされて、Runtime Manager に接続されると変わります。

## [](#vmベアメタルの-runtime-fabric-のインストール)VM/ベアメタルの Runtime Fabric のインストール

Runtime Manager で Runtime Fabric を作成したら、Anypoint Runtime Fabric をインフラストラクチャにインストールします。各自のインフラストラクチャに対応する次のリンクをクリックしてください。

- [AWS での Runtime Fabric のインストール](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-aws)
- [Azure での Runtime Fabric のインストール](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-azure)
- [Runtime Fabric の手動インストール](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-manual)