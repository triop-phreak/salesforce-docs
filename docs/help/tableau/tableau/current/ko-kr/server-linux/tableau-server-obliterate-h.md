---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 888e12dccb68f8204f4bb78052733379191db6217cad96cff52571ef34eead24
title: tableau-server-obliterate 스크립트의 도움말 출력
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d23e3f85fc6ef96560f811401b40ea317af8a0258c3d8c31a4f0872e67074811
description: Reference for the tableau-server-obliterate script help output.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tableau-server-obliterate 스크립트의 도움말 출력

아래 명령을 실행하면 다음과 같은 도움말 콘텐츠가 출력됩니다.

`sudo ./tableau-server-obliterate -h`

./tableau-server-obliterate 스크립트는 `/opt/tableau/tableau_server/packages/scripts.<version_code>/`에 설치됩니다.

## 출력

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