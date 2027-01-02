---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abf3c24f0ecec3496cf6d54bbd542a862511feba354581cdac218f04b76ac34d
title: ノードの削除
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/distrib_worker_remove.md
canonical_url: https://help.tableau.com/current/server/ja-jp/distrib_worker_remove.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3401cd8ad4ac4a250faee917da76b9d505dea0ce90cbc8eb90b51d7a1708997d
description: Remove an unneeded node from a Tableau Server installation to free resources.
---
[メイン コンテンツに進む](#main-content)

# ノードの削除

Tableau Server のインストールにもう必要ないノードが含まれている場合、それを削除することでインストールを簡素化するとともにそのノード上のハードウェア リソースを解放することができます。

**注:** このノードに Tableau Resource Monitoring Tool Agent がインストールされている場合は、Resource Monitoring Tool マスターサーバー環境から削除する必要があります。 詳細については、[Tableau Server のトポロジの変更](https://help.tableau.com/current/server/ja-jp/rmt-tableau-server-topology-changes.htm)を参照してください。

## ノードを削除するための前提条件

Tableau Server クラスタからノードを削除する前に満たす必要がある前提条件があります。ノードに多数ある制限のうちいずれかが該当する場合には、ノードの削除前にそれに対処する必要があります。制限としては、ノードが少なくとも 1 つのプロセスで追加されていることの確認、およびノードに別のノードにもインストールされていないプロセスが含まれていないことの確認が含まれます。

構成制限のいずれかが該当する場合には、ノードを削除する前に対応を取る必要があります。

- ノードが Web UI を使用して追加されたばかりの場合は、削除する前に保留中の変更を適用する必要があります。コマンド ラインを使用して追加した場合は、削除する前に少なくとも 1 つのプロセスで構成する必要があります。
- ノードにリポジトリ インスタンスのみが含まれている場合は、リポジトリを別のノードに移動する必要があります。[リポジトリ プロセスの移動](https://help.tableau.com/current/server/ja-jp/distrib_rep_move.htm)を参照してください。
- ノードでファイル ストアのインスタンスのみが実行されている場合は、ファイル ストアを別のノードに移動する必要があります。[ファイル ストアのプロセスの移動](https://help.tableau.com/current/server/ja-jp/distrib_de_move.htm)を参照してください。
- ノードが調整サービスのインスタンスを実行している場合は、ノードを含まない新しい調整サービス アンサンブルを展開する必要があります。[調整サービス アンサンブルの展開](https://help.tableau.com/current/server/ja-jp/distrib_ha_zk.htm)を参照してください。
- ノードでメッセージング サービスの が実行されている場合は、メッセージング サービスを別のノードに移動する必要があります。[メッセージング サービス プロセスの移動](https://help.tableau.com/current/server/ja-jp/distrib_msg_svc_move.htm)を参照してください。

> [!IMPORTANT]
> 
> **重要:** `tableau-server-obliterate``.cmd` スクリプトを使用してノードを削除しないでください。まず、TSM の UI または tsm topology remove-nodes コマンドを使用してノードを削除します。このようにすると、クラスタの残りは良い状態で保たれます。後でノードをクラスタにもう一度追加する必要がある場合は、ノード上で `tableau-server-obliterate``.cmd` スクリプトを実行して Tableau を完全に削除しますノードから Tableau を削除した後、コンピューターを再起動してから、ノードを追加および構成する通常のステップで、ノードを再び追加します。スクリプト実行の詳細については、[コンピュータから Tableau Server を削除する](https://help.tableau.com/current/server/ja-jp/remove_tableau.htm)を参照してください。

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850
    
    詳細については、「[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)」を参照してください。
2. \[構成\] タブをクリックし、削除したいノードの下で \[ノードの削除\] をクリックします。
    
    ![\[ノードの削除\] ボタン。](Img/tsm-remove-node-btn.png)
    
    構成の制限によりノードを削除できない場合 (たとえば、最初にコミッション解除する必要のあるファイル ストアが含まれている場合)、そのことを知らせるメッセージが表示されます。詳細については、上記の**前提条件**を参照してください。
    
    **注:** ノードを追加しただけで構成していない場合、ノードを削除する前に保留中の変更を適用する必要があります。
3. 右上の \[変更を保留中\] をクリックし、\[変更を適用して再起動\] をクリックします。

`[tsm topology remove-nodes](https://help.tableau.com/current/server/ja-jp/cli_topology_tsm.htm#TSMRemoveNodes)` コマンドを使用して、クラスターからノードを削除します。

クラスタからノードを削除する際は、過去のどこかの時点でそのノード上にプロセスが構成されていたはずです。CLI を使用して追加した後でプロセスを構成していないノードを削除する場合は、ノードにプロセスを追加し、`[tsm pending-changes apply](https://help.tableau.com/current/server/ja-jp/cli_pending-changes.htm#pending-changes-apply)` コマンドを実行してから、ノードを削除する必要があります。たとえば、ノードに 1 インスタンスのクラスター コントローラーを追加する場合があります: `tsm topology set-process -n <nodeID> -pr clustercontroller -c 1`.

Web UI を使用して追加したノードを削除する場合、クラスタ コントローラー プロセスは自動的に追加されるため、ノードを削除する前に追加する必要はありません。

1. 最初のノードで、管理者としてコマンド プロンプトを開きます。
2. 変更しようとしているノードのノード ID を確認します。
    
    `tsm topology list-nodes -v`
3. remove-nodes コマンドを使用してノードを削除します。
    
    たとえば、以下の方法で既存のクラスターから `node2` を削除します。
    
    `tsm topology remove-nodes --node-names "node2"`
    
    構成の制限によりノードを削除できない場合 (たとえば、最初にコミッション解除する必要のあるファイル ストアが含まれている場合)、そのことを知らせるメッセージが表示されます。詳細については、上記の**前提条件**を参照してください。
4. 変更を適用します。
    
    `tsm pending-changes apply`