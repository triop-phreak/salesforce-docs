---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 265bcc8476fe77474e9a7a93d8e9fd72a3d8535ce2fc10f6f5299a39162268db
title: เอาต์พุตความช่วยเหลือสำหรับสคริปต์ tableau-server-obliterate
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/th-th/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d15876a39d78cd9ef90c835a362a27d7951efadd5e736c7fed80201e01d5b090
description: Reference for the tableau-server-obliterate script help output.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอาต์พุตความช่วยเหลือสำหรับสคริปต์ tableau-server-obliterate

เนื้อหาความช่วยเหลือต่อไปนี้เป็นผลลัพธ์เมื่อคุณเรียกใช้คำสั่งต่อไปนี้:

`tableau-server-obliterate -h`

สคริปต์ ./tableau-server-obliterate จะถูกติดตั้งไปยัง ตามค่าเริ่มต้น:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`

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