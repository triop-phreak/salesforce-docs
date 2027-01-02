---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8c0431380133aea94cb12d3dd27ab2aa36735b6a23e7fdf1e5927fe20004433
title: initialize-tsig 스크립트의 도움말 출력
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_tsig_initialize-tsig-h.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_tsig_initialize-tsig-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c8243d8d48192f69254fe14dc96f3fd3ec2366d221b02b92ca604b82bdf25c9
description: Reference for the initialize-tsig script help output.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# initialize-tsig 스크립트의 도움말 출력

아래 명령을 실행하면 다음과 같은 도움말 콘텐츠가 출력됩니다.

`sudo ./initialize-tsig -h`

initialize-tsig 스크립트는 `/opt/tableau/tableau_tsig/packages/scripts.<version_code>/`에 설치됩니다.

## 출력

REQUIRED
--accepteula        	Indicate that you have accepted the End User License Agreement (EULA).
			You can find a link to the EULA in /opt/tableau/tableau\_tsig/packages/docs.<version\_code>
 
-c <ts\_cluster\_location>
                	The network location of all nodes in the Tableau Server cluster. These may send
                       "housekeeping" requests to the TSIG node. The locations must be one of the forms
                       that are acceptable to Apache httpd mod\_authz\_host "Require" directive as described
                       at https://httpd.apache.org/docs/2.4/mod/mod\_authz\_host.html. Use quotes if there are
                       embedded spaces.

OPTIONAL

-i <tsig\_instance\_id>	A unique identifier for the TSIG instance. 
			Default: The computer name.

-p <tsig\_external\_port>
			Port listening for external requests. 
			Default: 80.

-t <tsig\_external\_port\_protocol>
			Protocol used for external requests. Options are "http" or "https".
			Default: "http".
 
-k <tsig\_housekeeping\_port>
			Port listening for housekeeping requests from Tableau Server. 
			Default: 21319.

-s <tsig\_housekeeping\_port\_protocol>
			Protocol used for housekeeping requests. Options are "http" or "https".
			Default: "http".

-d data-dir   		Set a custom location for the data directory
			if it's not already set. If not set, the default is
			"/var/opt/tableau/tableau\_tsig".

-f			Bypass warning messages and distribution version checks.

-g			Do not add the current user to the "tableau-tsig" group.
			Use this for easier access to log files and runtime files.

-a <username>		Name of the user to be added to the appropriate groups instead of
			the current user running the script. You cannot use both -g and -a.

-q             	Quiet, suppress output except for errors and warnings.

--unprivileged-user=<name>      	
			Name of the unprivileged account to run Tableau Server Independent Gateway.
			Default: "tableau-tsig".

--disable-account-creation             	
			Do not create groups or user accounts for Tableau Server Independent Gateway.
			However, the values in: unprivileged-user will still be used in TSIG configuration.
		

## 관련 항목

- [독립 게이트웨이로 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/server_tsig_new_install.htm)