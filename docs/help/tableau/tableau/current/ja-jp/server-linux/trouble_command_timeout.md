---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7eaeeed0fef609032116cf5715df73d78c02393d266eb966e4ea78e0a7dd2480
title: Tableau サービス マネージャー (TSM) のコマンド タイムアウト
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee1b26e3c1391822d2cc3c3531e88d9e9f6b23d27581c80a605d5ef30de091a6
description: Understand TSM command timeouts caused by repository failover.
---
[メイン コンテンツに進む](#main-content)

# Tableau サービス マネージャー (TSM) のコマンド タイムアウト

Tableau Server で 2 つのインスタンスのリポジトリを構成しており、バックアップ リポジトリに対するフェールオーバーが起こると、TSM は元のリポジトリを再起動し、それをバックアップとして利用できるようにします。これが何らかの理由で行えない場合、その後の TSM コマンドは元のリポジトリが回復するのを待機している間はタイムアウトのためにエラーになる可能性があります。

影響を受ける可能性があるコマンドとしては以下のものがあります。

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

これらのコマンドのいずれかがエラーになっており、回復していないリポジトリがある場合は、そのリポジトリをサーバー トポロジから削除し、保留中の変更を適用してから、それを再追加してください。