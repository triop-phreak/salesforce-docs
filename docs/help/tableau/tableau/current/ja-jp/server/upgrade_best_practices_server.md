---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b098b64a1e5003a33c3015c2a8511a179fa3d2f5d70c1ee327b527d46a67ccdc
title: Tableau Server コンピューターの更新に関するベスト プラクティス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/ja-jp/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b9f4640e1a304425bbe14f1bb35eaf399916d5070ae159eef2d1fb5e090b88e
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server コンピューターの更新に関するベスト プラクティス

このトピックでは、Tableau Server を実行しているコンピューターでマイナー バージョンのアップグレードまたはパッチを実行する手順について説明します。

**重要:** メジャー バージョン オペレーティング システムや Linux システム カーネルのアップグレード (たとえば、Windows 2019 から Windows 2022、 など) は、ブルー/グリーンのガイドラインに従って実行する必要があります。**Tableau Server をすでに実行しているマシンでは、メジャー バージョンのアップグレードを直接実行しないでください。**以下の手順に従っても、Tableau Server は起動しても不安定な状態になります。  
  
**Tableau Server を実行しているマシンで直接 OS のメジャー バージョンのアップグレードを行うと、Tableau Server のインストールはサポートされなくなります。**  
  
ブルー/グリーン更新の詳細については、[Tableau Server のアップグレードにブルー/グリーン アプローチを使用する](https://help.tableau.com/current/server/ja-jp/server-upgrade-blue-green.htm)を参照してください。

Tableau Server を実行しているコンピューターでオペレーティング システムまたは Linux カーネルのマイナー バージョンの更新またはパッチを実行するには、次の手順を実行します。

1. TSM を使用して Tableau Server を停止します。
    
    コマンド プロンプトで `tsm stop` と入力し、すべてのサービスが完全に停止するまで待ちます。
2. スクリプト `stop-administrative-services` を実行して TSM 管理サービスを停止します。既定では次の場所にあります。
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. クラスター内のすべてのノードに対して、IT チームまたはオペレーティング システムのベンダーの指示に従ってオペレーティング システムにパッチを適用します。
4. パッチを適用するためにオペレーティング システムの再起動が必要な場合は、Tableau Server を再起動する前に、Tableau Server クラスター内のすべてのホストの再起動が完了していることを確認してください。
5. TSM を使用して Tableau Server を起動します。
    
    コマンド プロンプトで `tsm start` と入力し、すべてのサービスが完全に開始するまで待ちます。