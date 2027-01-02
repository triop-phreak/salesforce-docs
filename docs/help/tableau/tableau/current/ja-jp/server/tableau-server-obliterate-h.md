---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f70fb2bb9bbc4999a03a5f964bbd5a7b5fbef55a1548c7b3b62ad945624edf76
title: tableau-server-obliterate スクリプトのヘルプ出力
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/ja-jp/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dff94f05073329f503f96deb847ce7c7d43f38a5e9719a520c0d8616abe99590
description: Reference for the tableau-server-obliterate script help output.
---
[メイン コンテンツに進む](#main-content)

# tableau-server-obliterate スクリプトのヘルプ出力

以下のヘルプ コンテンツは、次のコマンドを実行したときに出力されます。

`tableau-server-obliterate -h`

./tableau-server-obliterate スクリプトは、既定のディレクトリは次のとおりです。`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\` にインストールされています。

## 出力

Remove Tableau Server from this computer.

This script will stop and remove all Tableau Services from this
computer. It also removes data and configuration files. It leaves
licensing in place. It also preserves logs and backup files, which
are moved to a temp directory under the Tableau data folder. You can
force removal of these files, and licensing, using optional parameters.

This script is destructive and not reversible. It should only
be used to clean Tableau Server from a computer. For multi-node
installations, you must run the script separately on each node.

This script must be run as the Administrator.


-y          	Required. Yes, remove Tableau Server from this computer.
		Must be specified three times to confirm.
-q		Optional. Quiet mode. Windows only. Do not display
		progress UI when removing Tableau Server.
-l          	Optional. Delete licensing files and data. This command
		will attempt to deactivate licenses before deleting
		licensing data. Internet access is required for license
		deactivation. Offline deactivation is not supported.
		To deactivate license before removing Tableau Server,
		run 'tsm licenses deactivate' before running this script.
-k          	Optional. Do not copy backups to logs\_temp directory.
-g          	Optional. Do not copy logs to logs\_temp directory.
-a          	Optional. Do not copy anything to logs\_temp directory.