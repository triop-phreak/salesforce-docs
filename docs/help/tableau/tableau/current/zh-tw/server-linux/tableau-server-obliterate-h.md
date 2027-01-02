---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9325e7bfb93e5df13e59c4d34c3ee82e3be4a2bcacabec326393e4c38e8e470d
title: 說明 tableau-server-obliterate 指令碼的輸出
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71681e3f0bcddc6492a4e0daaf2a185e21eed40f2c87d6492a8efaffb40b3fe7
description: Reference for the tableau-server-obliterate script help output.
---
[跳至主要內容](#main-content)

# 說明 tableau-server-obliterate 指令碼的輸出

以下說明內容是執行以下命令時的輸出：

`sudo ./tableau-server-obliterate -h`

./tableau-server-obliterate 指令碼會安裝至 `/opt/tableau/tableau_server/packages/scripts.<version_code>/`。

## 輸出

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