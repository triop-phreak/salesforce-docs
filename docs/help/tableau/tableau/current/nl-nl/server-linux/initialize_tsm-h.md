---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc96356978c23eff1b28ee40205941a55691020a67ab56a1ee0ebf3bb65457bd
title: Help-uitvoer voor het initialize-tsm-script
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/initialize_tsm-h.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/initialize_tsm-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cdec9a19b6d97b372a2e6596619f8b26690cea999e32475520a20ac0f8b479d
description: Reference for the help output of the initialize-tsm script on Tableau Server on Linux.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Help-uitvoer voor het initialize-tsm-script

De volgende Help-inhoud is de uitvoer wanneer u de volgende opdracht uitvoert:

`sudo ./initialize-tsm -h`

Het initialize-tsm-script is geïnstalleerd op `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

## Uitvoer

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
			
		

## Verwante onderwerpen

- [Hernieuwde poorttoewijzing beheren met initialize-tsm](https://help.tableau.com/current/server-linux/nl-nl/ports.htm#PortsAtInitializeTSM)
- [TSM installeren en initialiseren](https://help.tableau.com/current/server-linux/nl-nl/setup.htm)
- [Systeemgebruikers en -groepen](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm#System)
- [Datadirectory](https://help.tableau.com/current/server-linux/nl-nl/requ.htm#Data)