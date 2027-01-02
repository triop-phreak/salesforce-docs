---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c2c66be0857c92a476fb122ab08b3e5a9e7c03fce4b4f00c6a4e61ce2c426087
title: インストール前の検証
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/prereq-gravity-check.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-gravity-check
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b5bc7114eeab88c374b1ed33f1523b035c645dadffd6886c704875ef39ec1b88
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# インストール前の検証

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">インストールやアップグレードを行う前に、インフラストラクチャチームは、以下のリストに記載されているすべての前提条件の情報をレビューし、環境がこれらの要件を満足していることを確認する必要があります。必要に応じて、MuleSoft の担当者に連絡してサポートを要求してください。</td></tr></tbody></table>

- [環境要件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-platform)
- [ハードウェア前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-hardware)
- [ソフトウェアの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-software)
- [ネットワークの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/prereq-network)
- [NFS サーバーの前提条件](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)

## [](#anypoint-platform-private-cloud-edition-ノードの確認)Anypoint Platform Private Cloud Edition ノードの確認

Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) をすべてのノードでインストールする前に、​`gravity check`​ スクリプトを実行して、各ノードが Anypoint Platform PCE の最小要件 (CPU、RAM、ボリュームストレージなど) を満足していることを確認します。

1. インストーラーを実行したノードからクラスターの各ノードに、以下の情報をコピーします。
    
    - `gravity`​ バイナリ。
    - `gravity`​ バイナリが使用する ​`app.yaml`​ マニフェスト。
        
        これらのファイルは、インストーラーのフォルダーにあります。
2. クラスターの各ノードから次のコマンドを実行します。
    
    sudo ./gravity check --profile=app\_node app.yaml
    
    `--profile`​ の有効な値:
    
    - app\_node
    - data\_node
    - general\_node (3 ノード構成の場合)

コマンドが出力を返さなければ、環境は正しくセットアップされています。 いずれかのノードが最小要件を満足していなければ、コマンドは失敗したチェックのリストを返し、0 以外の戻りコードで終了します。