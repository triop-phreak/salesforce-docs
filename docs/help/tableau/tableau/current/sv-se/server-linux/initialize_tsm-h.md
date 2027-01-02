---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5bb2dd1e731c3022e88d02170bb9eaccbdeff8ea0906725d1d41b8cfbd38ef1
title: Hjälputdata för skriptet initialize-tsm
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/initialize_tsm-h.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/initialize_tsm-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a104dce978c2fff72700b9a9d36627c3279a72141daa28af71a0b8b147858cd0
description: Reference for the help output of the initialize-tsm script on Tableau Server on Linux.
---
[Hoppa till huvudinnehåll](#main-content)

# Hjälputdata för skriptet initialize-tsm

Följande hjälpinnehåll blir resulterande utdata när du kör följande kommando:

`sudo ./initialize-tsm -h`

Skriptet initialize-tsm installeras i `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

## Utdata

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
			
		

## Relaterade ämnen

- [Styra ommappning av portar med initialize-tsm](https://help.tableau.com/current/server-linux/sv-se/ports.htm#PortsAtInitializeTSM)
- [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm)
- [Systemanvändare och grupper](https://help.tableau.com/current/server-linux/sv-se/plan_identity_store.htm#System)
- [Datakatalog](https://help.tableau.com/current/server-linux/sv-se/requ.htm#Data)