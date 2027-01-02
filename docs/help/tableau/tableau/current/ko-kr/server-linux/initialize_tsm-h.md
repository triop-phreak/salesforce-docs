---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8b490eb52da27dc56ae1859de8c2dad33e2d8baf537e7cd916265f7288a176e
title: initialize-tsm 스크립트의 도움말 출력
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/initialize_tsm-h.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/initialize_tsm-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8e275c825980030d011d29570b37ab94da1c1d7afb2c1658c28109e775d4617
description: Reference for the help output of the initialize-tsm script on Tableau Server on Linux.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# initialize-tsm 스크립트의 도움말 출력

아래 명령을 실행하면 다음과 같은 도움말 콘텐츠가 출력됩니다.

`sudo ./initialize-tsm -h`

initialize-tsm 스크립트는 `/opt/tableau/tableau_server/packages/scripts.<version_code>/`에 설치됩니다.

## 출력

REQUIRED
--accepteula        	Indicate that you have accepted the End User License Agreement (EULA).
			You can find the EULA in /opt/tableau/tableau\_server/packages/docs.<version\_code>

OPTIONAL
-c config-name     	Set the service configuration name.
			If not set, the default is "tabsvc".

-d data-directory   	Set a custom location for the data directory
			if it's not already set. If not set, the default is
			"/var/opt/tableau/tableau\_server".

-b bootstrap-file      Optional. Location of the bootstrap file downloaded from the Tableau Services Manager
			on existing node. Must be provided to join existing Tableau Server cluster.

-u username            Name of the user with admin privileges on existing Tableau Services Manager.
			Required if -b option specified.

-p password            Password for the Tableau Services Manager admin user.
Note: This option was removed beginning in version 2021.3.0 to improve script security.

-f          		Bypass warning messages.

-g                     Do NOT add the current user to the "tsmadmin" administrative
			group, used for default access to Tableau Services Manager, or
			to the "tableau" group, used for easier access to log files.
	
-a username            The provided username will be used as the user to be added
			to the appropriate groups, instead of the user running this
			script. Providing both -a and -g is not allowed.

-q             		Quiet, suppress output except for errors and warnings.

-i coordinationservice-client-port      Client port for the coordination service

-e coordinationservice-peer-port        Peer port for the coordination service

-m coordinationservice-leader-port      Leader port for the coordination service
			
-t licenseservice-vendordaemon-port     Vendor daemon port for the licensing service

-n agent-filetransfer-port              Filetransfer port for the agent service

-o controller-port                      Https port for the controller service

-l port-range-min                       Lower port bound for automatic selection

-r port-range-max                       Upper port bound for automatic selection

--disable-port-remapping                Disable automatic port selection

--unprivileged-user=<value>      	Name of the unprivileged account to run Tableau Server.
Default: "tableau".

--tsm-authorized-group=<value>  	Name of the group(s) that allows authorization to access Tableau Services Manager.
Default: "tsmadmin".

--disable-account-creation             	Do not create groups or user accounts for Server and TSM authorization.
					However, the values in: unprivileged-user and tsm-authorized-group will still be used
					in TSM configuration.

--http\_proxy=<value>                    Http forward proxy for Tableau Server. Its value should be http://<proxy\_address>:<proxy\_port>/
					 For example, --http\_proxy=http://1.2.3.4:3128/ or --http\_proxy=http://example.com:3128/

--https\_proxy=<value>                   Https forward proxy for Tableau Server. Its value should be http://<proxy\_address>:<proxy\_port>/
								For example, --https\_proxy=http://1.2.3.4:3128/ or --https\_proxy=http://example.com:3128/
								Take care to use http when you specify the URL for the https\_proxy environmental variable.
								Do not specify the https protocol for the value of the https\_proxy environmental variable.

--no\_proxy=<value>			Environment variable that directs certain URLs to bypass the forward proxy. For example,				
					--no\_proxy=localhost,127.0.0.1,localaddress,.localdomain.com
			
--\[no-\]activation-service              Specify whether the Tableau authorization-to-run (ATR) service should be used to activate Tableau Server.
					This option is ideal for cloud-based or virtual environments, but is available to anyone who
					can activate their copy of Tableau Server online. Selecting ATR for product activation is a permanent
					choice that cannot be undone later. If no option is specified, the Tableau authorization-to-run (ATR) service will be used to activate Tableau Server.
			
		

## 관련 항목

- [initialize-tsm을 사용하여 포트 재매핑 제어](https://help.tableau.com/current/server-linux/ko-kr/ports.htm#PortsAtInitializeTSM)
- [TSM 설치 및 초기화](https://help.tableau.com/current/server-linux/ko-kr/setup.htm)
- [시스템 사용자 및 그룹](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm#System)
- [데이터 디렉터리](https://help.tableau.com/current/server-linux/ko-kr/requ.htm#Data)