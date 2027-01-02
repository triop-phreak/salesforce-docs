---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d9377f82573ddd46ea8054f5c05e23ee3df5a4c7fa789c5b27c5430926ea851
title: NFS エラーのトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/troubleshoot-nfs.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/troubleshoot-nfs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 440c534479f266a737af4131e16b07c182a7481cd321d2e98bcdf356d2f61019
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# NFS エラーのトラブルシューティング

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">NFS サーバーの設定は、インフラストラクチャチームが実行する必要があります。以下のいずれかの手順で問題が発生した場合は、インフラストラクチャチームに連絡してサポートを要求してください。</td></tr></tbody></table>

各ノードは NFS に接続されている必要があります。

## [](#server-not-responding-サーバーが応答していません)「Server Not Responding (サーバーが応答していません)」

ping、traceroute、または tracepath などのツールを使用して、クライアントマシンとサーバーマシンが互いに通信できていることを確認します。クライアントマシンとサーバーマシンの間で通信障害が起きている場合は、​`ifconfig`​ または ​`ethtool`​ を使用してネットワークインターフェースカード (NIC) の設定を調べて、IP の設定を確認してください。

## [](#access-denied-アクセス拒否またはpermission-denied-権限拒否)「Access Denied (アクセス拒否)」または「Permission Denied (権限拒否)」

NFS ファイルシステムのエクスポート権限を確認してください。クライアントまたはサーバーから確認できます。

クライアントから:

`showmount -e server_name`

サーバーから:

`exportfs -a`

## [](#rpc-mount-export-rpc-timed-out-rpc-mount-export-rpc-タイムアウト)「rpc mount export: RPC: Timed out (rpc mount export: RPC: タイムアウト)」

`Unable to access file system at [NFS SERVER]: rpc mount export: RPC: Timed out`​ のエラーメッセージは、DNS 名の解決に問題がある場合に発生します。NFS (RPC) では名前の逆引きが必要です。NFS サーバーまたはクライアントが名前を解決できないと、このエラーが発生します。DNS 設定と ​`/etc/hosts`​ 設定を確認してください。

## [](#nfs-サーバーのマウントに失敗する)NFS サーバーのマウントに失敗する

マウントに失敗した場合は、NFS で必要なライブラリの一部が見つからないことが考えられます。この場合は、次のコマンドでライブラリをインストールしてください。  
`yum install nfs-utils nfs-utils-lib`

### [](#mount-failed-not-permitted-マウントが失敗しました-許可されていません)「mount failed: Not Permitted (マウントが失敗しました: 許可されていません)」

`mount failed: exit status 32.Mounting command …​ not permitted`​ のエラーメッセージは、​`noresvport`​ オプションを使用してマウントしようとしたときにポートが制限されていたために発生する可能性があります。これが発生した場合は、​`noresvport`​ オプションを削除し、マウントコマンドに ​`insecure`​ フラグを追加します。

## [](#関連情報)関連情報

- [NFS サーバー通信の確認](https://docs.mulesoft.com/jp/private-cloud/3.2/verify-nfs)