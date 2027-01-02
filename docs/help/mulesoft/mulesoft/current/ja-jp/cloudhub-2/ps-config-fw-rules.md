---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0920c7b5ff8e95f9d38b83e797cb36bc24df1997c42e0dfdecccdb09feec91f4
title: 非公開スペースとの間のトラフィックを管理するためのファイアウォールルールの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-config-fw-rules.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-config-fw-rules
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 85120c787fc7143dfa58de5c388d7acf919872acca381794beb43be54f3cd900
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 非公開スペースとの間のトラフィックを管理するためのファイアウォールルールの設定

デフォルトでは、ファイアウォールルールで明示的に許可されていない限り、非公開スペースへのすべてのトラフィックがブロックされます。

非公開スペースを作成すると、次のファイアウォールルールが自動的に作成されます。

- 任意のホストからのインバウンド接続を許可する 2 つのルール:
    
    - HTTPS: ポート 443
    - HTTP: ポート 80
- 非公開スペース内から任意のホストへのアウトバウンド接続を許可する 2 つのルール:
    
    - TCP: すべてのポート
    - HTTPS: 443

プロトコルとして TCP を使用するインバウンドファイアウォールルールを設定することもできます。

Anypoint MQ、API Manager、および ObjectStore v2 をサポートするには、ポート 443 (HTTPS) でアウトバウンドトラフィックを許可する必要があります。

## [](#ファイアウォールルールを設定する)ファイアウォールルールを設定する

1. Anypoint Platform から、​**\[Runtime Manager\]**​ > ​**\[Private Spaces (非公開スペース)\]**​ を選択します。
2. 管理する非公開スペースの名前を選択します。
3. **\[Firewall rules (ファイアウォールルール)\]**​ タブをクリックします。
4. ドロップダウンリストから ​**\[Protocol (プロトコル)\]**​ と ​**\[Source (ソース)\]**​ を選択し、インバウンドトラフィックのデフォルトルールを設定します。
    
    Protocol (プロトコル)
    
    プロトコル種別:
    
    - **HTTP**
    - **HTTPS**
    
    Source (ソース)
    
    ソース IP アドレス:
    
    - **Anywhere (0.0.0.0/0) (すべて (0.0.0.0/0))**
    - **Local private network (ローカル非公開ネットワーク)**
        
        このオプションは、非公開ネットワークが非公開スペース内に存在する場合にのみ使用できます。
    
    ポート
    
    インバウンドトラフィックのポートは設定できません。
    
    - ポート 80 は HTTP 用に予約されています。
    - ポート 443 は HTTPS 用に予約されています。
    - 1024 未満のその他のポートは使用できません。プレーン TCP 接続ではポート 1024 以上がサポートされていますが、追加の HTTP/HTTPS イングレスエンドポイントではサポートされていません。
5. ドロップダウンリストから ​**\[Protocol (プロトコル)\]**​ と ​**\[Destination (宛先)\]**​ を選択し、アウトバウンドトラフィックのデフォルトルールを設定します。
    
    Protocol (プロトコル)
    
    プロトコル種別:
    
    - **All (すべて)**
    - **TCP**
    - **UTP**
    - **HTTP**
    - **HTTPS**
    
    Destination (宛先)
    
    宛先 IP アドレス:
    
    - **Anywhere (0.0.0.0/0) (すべて (0.0.0.0/0))**
    - **Local private network (ローカル非公開ネットワーク)**
        
        このオプションは、非公開ネットワークが非公開スペース内に存在する場合にのみ使用できます。
    
    ポート
    
    アウトバウンドトラフィックのポート範囲を設定できます。
6. **\[Add rule (ルールを追加)\]**​ をクリックしてルールをさらに追加します。
7. ファイアウォールルールを削除するには、エントリのゴミ箱アイコン (​**\[Delete (削除)\]**​) をクリックします。
    
    ![「Firewall rules (ファイアウォールルール)」 タブの削除アイコン](/mulesoft/current/ja-jp/cloudhub-2/_images/fw-rule-delete.png)
8. **\[Save Changes (変更を保存)\]**​ または ​**\[Discard changes (変更を破棄)\]**​ をクリックします。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">重複するファイアウォールルールを設定することはできません。重複するファイアウォールルールを設定しようとすると、エラーが表示され、重複するファイアウォールルールを削除するように求められます。</td></tr></tbody></table>