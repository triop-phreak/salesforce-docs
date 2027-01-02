---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c6e99457a9eb410aebbf203e0ac31b30be9ccd569aa9d2dd1c29c45b6dc1805
title: upgrade-tsm Script の出力ヒント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/upgrade_tsm-h.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/upgrade_tsm-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11bfbf3c59924d40d857fe4df81b9b4773f06678685675e767b7e0cc3165a3e1
description: Reference for the upgrade-tsm script help output.
---
[メイン コンテンツに進む](#main-content)

# upgrade-tsm Script の出力ヒント

以下のヘルプ コンテンツは、次のコマンドを実行したときに出力されます。

`sudo ./upgrade-tsm -h`

upgrade-tsm script は、`/opt/tableau/tableau_server/packages/scripts.<version_code>/` にインストールされています。

## 出力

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