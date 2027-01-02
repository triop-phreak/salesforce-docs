---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d97de1c89b46688d567e4f54a40817f79050ce358ae675837511023052622a5d
title: 說明 tableau-server-obliterate 指令碼的輸出
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/zh-tw/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff68f4cd348cc5e82d8a328de0d16017812538a70b78c27c363789dbeeee3145
description: Reference for the tableau-server-obliterate script help output.
---
[跳至主要內容](#main-content)

# 說明 tableau-server-obliterate 指令碼的輸出

以下說明內容是執行以下命令時的輸出：

`tableau-server-obliterate -h`

./tableau-server-obliterate 指令碼會安裝至 預設情況下：`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`。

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