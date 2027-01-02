---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4442bbe69c52eda70029995bfba06b707ec89313a902f13944e7c98c38a7509d
title: tableau-server-obliterate スクリプトのヘルプ出力
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed9297d5c9f4acaf491a18b83683fbfdc663c6c7ba05b15e4ad9926b60aa0bea
description: Reference for the tableau-server-obliterate script help output.
---
[メイン コンテンツに進む](#main-content)

# tableau-server-obliterate スクリプトのヘルプ出力

以下のヘルプ コンテンツは、次のコマンドを実行したときに出力されます。

`sudo ./tableau-server-obliterate -h`

./tableau-server-obliterate スクリプトは、`/opt/tableau/tableau_server/packages/scripts.<version_code>/` にインストールされています。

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

This script must be run as the root user.


-y          	Required. Yes, remove Tableau Server from this computer.
		Must be specified three times to confirm.
-l          	Optional. Delete licensing files and data. This command
		will attempt to deactivate licenses before deleting
		licensing data. Internet access is required for license
		deactivation. Offline deactivation is not supported.
		To deactivate license before removing Tableau Server,
		run 'tsm licenses deactivate' before running this script.
-k          	Optional. Do not copy backups to logs\_temp directory.
-g          	Optional. Do not copy logs to logs\_temp directory.
-a          	Optional. Do not copy anything to logs\_temp directory.