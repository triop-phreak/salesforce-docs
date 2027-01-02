---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8158e02932b8b444c19cd5dcde5e75bef302d617ba33117c2e51758d824843d0
title: upgrade-tsm 指令碼的說明輸出
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/upgrade_tsm-h.md
canonical_url: https://help.tableau.com/current/server/zh-tw/upgrade_tsm-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93fce2f70fede33003389bb75ba43b75ea26680c4effe5682a65b9b8c4c40c49
description: Reference for the upgrade-tsm script help output.
---
[跳至主要內容](#main-content)

# upgrade-tsm 指令碼的說明輸出

以下說明內容是執行以下命令時的輸出：

`upgrade-tsm.cmd -h`

upgrade-tsm 指令碼將安裝到 `Tableau\Tableau Server\Packages\scripts.<version_code>` 中。

## 輸出

Usage:
upgrade-tsm \[optional parameters\]
					Perform upgrade using the specified parameters.

Global Parameters
-u, --username <USER>
					TSM administrator user name. Current user will be assumed if not provided.

-p, --password <PASSWORD>
					TSM administrator password. You will be prompted for a password if upgrading
					from a version prior to 2019.2 and the password is not provided.

-sp,--service-runas-password <PASSWORD>
					Service runas user password. You will be prompted for password if not set
					and non-default runas user is configured.

Optional Parameters
--trust-admin-controller-cert
					Do not validate the server certificate.

--no-prompt
					Suppress script prompts. You will only be prompted for missing required
					parameters, for example, if you specify a user name but not a password. If the
					script needs to stop or restart Tableau Server it will do so without warning
					or prompting. Use this if you automate the upgrade, for example, with a script.

--skip-preflight-check
					Skip the preflight check. This option should only be used if you are sure
					the preflight check is failing in error.

--external-repository-config-file=<filename>
					Required if upgrading from a Tableau Server to a version of Tableau Server
					that uses a later major version of PostgreSQL and is configured to use an
					external repository. The filename is a configuration file describing a new
					instance of the external repository. The new repository should use the same
					type of external service as the current external repository, but with the
					supported version of PostgreSQL.
			
--external-repository-cert-file=<filename>
					Required if upgrading from a Tableau Server to a version of Tableau Server
					that uses a later major version of PostgreSQL and is configured to use an
					external repository. The filename is a SSL certificate file for the new
					external repository. The new repository should use the same type
					of external service as the current external repository, but with the
					supported version of PostgreSQL.