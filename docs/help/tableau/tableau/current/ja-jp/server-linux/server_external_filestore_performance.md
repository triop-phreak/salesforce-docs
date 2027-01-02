---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40179945b95ea5ad7179e4ab8e8348f256321949d02d82252d3f96b28136de75
title: 外部ファイル ストアのパフォーマンスに関する考慮事項
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6154a5658d5befc74d16e93e15a5199bc9e34cdda1cc537fe09fc4d2b0ee643
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# 外部ファイル ストアのパフォーマンスに関する考慮事項

このトピックでは、外部ファイル ストアを使用している場合に最適なパフォーマンスを確保するために考慮する必要がある要因を示します。

ファイル ストアが Tableau Server の外部で構成されているこのシナリオでは、抽出をネットワーク共有に保存します。これは、Tableau Server からこのデータへのアクセスがネットワーク経由で行われることを意味します。最適なパフォーマンスを確保するため、次のことをお勧めします。

- エンタープライズ グレードのストレージ システムを使用して、信頼性と高いデータ アクセス パフォーマンスを確保します。
- 十分な読み取り IOPS をサポートするストレージ システムを使用します。
    - ソリッド ステート ドライブを使用します。ハード ディスクが唯一のオプションである場合は、できるだけ高速なディスクを使用します。
- 次のようなネットワーク インフラストラクチャを使用します。
    
    - Tableau Server とストレージ システム間の高速データ転送をサポートするため、10 GB 以上の速度のイーサネット。
    - Tableau Server とストレージ システムの間のストレージ遅延が 10 ミリ秒以下。
    
    上記の推奨事項は Tableau チームが行ったテストに基づいており、実際の要件とパフォーマンスは異なる場合があります。パフォーマンスを評価してリソース要件を決定するために、独自のベンチマークを作成することを強くお勧めします。
    
    ベンチマークを作成する際は、ワークブックの読み込み時間を主要なメトリクスの 1 つとして Tableau Server の全体的なパフォーマンスを考慮してください。これが特に重要なのは、外部ファイル ストアが主に抽出ベースのワークブックに影響するためです。
    
    [Tabjolt](https://github.com/tableau/tabjolt) を使用してベンチマークを行うことができます。

## 実行可能なユーザー

Tableau Server 管理者は、Tableau Server のパフォーマンスを監視します。ただし、ネットワーク、ハードウェア、ストレージについては考慮事項があり、これらのリソースの構成を変更するには、このいずれかへのアクセスが必要になる可能性があります。これらのリソースにアクセスできない場合は、ネットワーク 管理者と協力して変更を加えることもできます。