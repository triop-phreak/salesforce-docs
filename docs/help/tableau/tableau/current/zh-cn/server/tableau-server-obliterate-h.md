---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1670d4766782de93c3866aa6ca64b7e0e7e5769f201a924c7b1d2fa6cff9823
title: Tableau-server-obliterate 脚本的帮助输出
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/zh-cn/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12085e5a5bd72dd4aedc33537985d80a263d27a6f1bd02d47c14030e94f867c2
description: Reference for the tableau-server-obliterate script help output.
---
[跳转到主要内容](#main-content)

# Tableau-server-obliterate 脚本的帮助输出

以下帮助内容是运行以下命令时的输出：

`tableau-server-obliterate -h`

./tableau-server-obliterate 脚本将安装到 默认情况下：`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`。

## 输出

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