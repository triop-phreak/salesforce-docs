---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 89896dfdba61b93e80af6d1077b99bd2ac12e0d4f4c3469e3f3f3ab4a0fe312a
title: 内部ネットワークの非公開ドメインの解決
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/resolve-private-domains-vpc-task.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/resolve-private-domains-vpc-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6fe66c93d816f2aeb4673616f472154a0041ba94c3c155788a27a9b96b58433
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# 内部ネットワークの非公開ドメインの解決

ネットワークの IP アドレスとドメイン名を追加して、カスタムプライベートドメインを指定できます。プライベートドメインを提供すると、ワーカーはプライベート DNS を使用してそれらを解決するので、まだプライベートネットワークの内部ホスト名を使用することできます (アプリケーションからバックエンドリソースを FQDN で呼び出すようにしてください)。

1. Anypoint Platform にサインインし、​**\[Management Center\]**​ で ​**\[Runtime Manager\]**​ をクリックします。
2. 左ナビゲーションで、​**\[VPCs\]**​ をクリックします。
3. 設定する Anypoint VPC の行を選択し、​**\[Manage VPC (VPC を管理)\]**​ をクリックします。
4. **\[Internal DNS (内部 DNS)\]**​ タブをクリックします。
5. **\[Add New IP (新規 IP を追加)\]**​ をクリックして、内部 DNS サーバーの IP アドレスを入力し、​**\[Add to List (リストに追加)\]**​ をクリックします。  
    IP アドレスは 3 つまで入力できます。
    
    ![vpc tutorial f7641](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-f7641.png)
6. **\[Add New Domain (新規ドメインを追加)\]**​ をクリックし、内部ドメイン名を入力して、​**\[Add to List (リストに追加)\]**​ をクリックします。  
    追加する必要があるのはドメイン名の共通部分のみです (例: `mulesoft.com`​)。
    
    複数のプライベートドメインを追加できます。
    
    ![vpc tutorial 7770c](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-7770c.png)
7. **\[Apply Changes (変更を適用)\]**​ をクリックします。
    
    <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">内部 DNS IP アドレスおよびドメインへの変更が CloudHub ワーカーに伝播されるまで最大 60 分かかる場合があります。</td></tr></tbody></table>

内部ネットワーク内でドメイン名を解決する場合、次の点に留意してください。

- 設定する IP アドレスは、内部ネットワークの DNS サーバーのものです。接続先のサービスの IP アドレスではありません。
- 設定するすべてのドメインの最大文字数は 229 文字以内にする必要があります。たとえば、​`mydomain1.com`​ と ​`mydomain2.com`​ というドメインを追加するには 28 文字が必要です。DNS 階層では、すべてのドメインの末尾は "." 文字になるので、各ドメイン名には追加で 1 文字が使用されます。
- 229 文字制限を超えてしまわないように、ホスト名は入力しないでください。
- すべての DNS サーバーには、リストされているすべての非公開ドメインに対して有効な同一レコードが存在する必要があります。

## [](#関連情報)関連情報

- [VPC ネットワークアーキテクチャ](https://docs.mulesoft.com/jp/cloudhub/vpc-architecture-concept)
- [VPC の作成](https://docs.mulesoft.com/jp/cloudhub/vpc-tutorial)