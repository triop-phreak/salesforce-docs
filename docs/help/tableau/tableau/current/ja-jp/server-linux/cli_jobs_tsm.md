---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc31a0420548522a3f17843e8f56cf483ee18e98818768309ebbb1b0929d758e
title: tsm jobs
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79d9396529fa37062b179dbdc811c60458fad51774ab1d8a6ac46df519c55ab3
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[メイン コンテンツに進む](#main-content)

# tsm jobs

`tsm jobs` コマンドを使用して、ジョブのリスト、再接続、およびキャンセルを実行できます。

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

サーバー上でジョブをキャンセルします。すべてのジョブは、実行を開始する前にキャンセルできます (キューに入れられている場合)。ジョブを既に実行中の場合は、特定のジョブ (クリーンアップ、ファイル ストアの使用停止、バックアップの生成、サーバーの再起動、サーバーの起動) のみをキャンセルできます。ジョブのキャンセルの詳細については、「[TSM ジョブのキャンセル](https://help.tableau.com/current/server-linux/ja-jp/tsm-jobs-cancel.htm)」を参照してください。

### シノプシス

`tsm jobs cancel --id <jobID> [global options]`

### オプション

\-i,--id <jobID>

必須。

キャンセルするジョブの ID。

## tsm jobs list

サーバー上の非同期ジョブをリストします。

### シノプシス

`tsm jobs list [--status <status>] [global options]`

### オプション

\-t,--status <status>

オプション。

指定されたステータスと一致するジョブをフィルターします。

## tsm jobs reconnect

非同期ジョブに再接続して進行状況を表示します。ジョブ ID が指定されていない場合は最新のジョブに再接続されます。

### シノプシス

`tsm jobs reconnect[--id <jobID>] [global options]`

### オプション

\-i,--id <jobID>

オプション。

再接続する必要があるジョブの ID を指定します。

## グローバル オプション

\-h, --help

オプション。

コマンドのヘルプを表示します。

\-p, --password <password>

アクティブなセッションがない場合は、必要に応じて `-u` または `--username` と一緒に使用します。

`-u` または `--username` で指定されたユーザーのパスワードを指定します。

パスワードにスペースや特殊文字が含まれる場合、パスワードを引用符で囲みます。

`--password 'my password'`

\-s, --server https://<hostname>:8850

オプション。

Tableau Services Manager で指定したアドレスを使用します。URL は `https` で始まる必要があります。また、ポート 8850 を含めるとともに、IP アドレスではなくサーバー名を使用します。例: `https://<tsm_hostname>:8850`。サーバーが指定されていない場合は、仮に `https://<localhost | dnsname>:8850` とします。

\--trust-admin-controller-cert

オプション。

このフラグは、TSM コントローラーで自己署名証明書を信頼するために使用します。証明書の信頼および CLI 接続の詳細については、[TSM クライアントの接続](https://help.tableau.com/current/server-linux/ja-jp/tsm_overview.htm#Connecti)を参照してください。

\-u, --username <user>

アクティブなセッションがない場合は、必要に応じて `-p` または `--password` と一緒に使用します。

ユーザー アカウントを指定します。このオプションが含まれていない場合は、コマンドがサインインに使用した認証資格情報を使用して実行されています。