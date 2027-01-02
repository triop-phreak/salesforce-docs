---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12b9ca998430864ceed1ba933b2130c99df42c2eeb3fe9cce08c590140c6b006
title: เอาต์พุตความช่วยเหลือสำหรับสคริปต์ tableau-server-obliterate
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec4bc35f807b444ad8aaf42f33876770578b744f9fa6ad2f9aab7ea17723ca7f
description: Reference for the tableau-server-obliterate script help output.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอาต์พุตความช่วยเหลือสำหรับสคริปต์ tableau-server-obliterate

เนื้อหาความช่วยเหลือต่อไปนี้เป็นผลลัพธ์เมื่อคุณเรียกใช้คำสั่งต่อไปนี้:

`sudo ./tableau-server-obliterate -h`

สคริปต์ ./tableau-server-obliterate จะถูกติดตั้งไปยัง `/opt/tableau/tableau_server/packages/scripts.<version_code>/`

## เอาต์พุต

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