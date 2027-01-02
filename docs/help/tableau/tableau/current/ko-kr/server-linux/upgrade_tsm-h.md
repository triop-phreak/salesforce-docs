---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6920f3853ec1e0fbd7046a8bc6f3fc8e461b3fe8e0f556631fc1a51e3741ea56
title: upgrade-tsm 스크립트의 도움말 출력
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/upgrade_tsm-h.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/upgrade_tsm-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a437f272050dc46d43062445a695d5ccfc3bae312a54e6b65f039aa9ba807f6
description: Reference for the upgrade-tsm script help output.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# upgrade-tsm 스크립트의 도움말 출력

아래 명령을 실행하면 다음과 같은 도움말 콘텐츠가 출력됩니다.

`sudo ./upgrade-tsm -h`

upgrade-tsm 스크립트는 `/opt/tableau/tableau_server/packages/scripts.<version_code>/`에 설치됩니다.

## 출력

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