---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77fe8009b8a7135869d7046ef23287f4e93995bbde78edef81c958a7c93090f0
title: Guida di output per lo script initialize-tsig
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_tsig_initialize-tsig-h.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_tsig_initialize-tsig-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb0ee6c56e211302983d44765a5369d629d58b6cf6c9e958ea51d67cb30bb92a
description: Reference for the initialize-tsig script help output.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Guida di output per lo script initialize-tsig

Il contenuto della guida seguente è l’output quando esegui il comando seguente:

`sudo ./initialize-tsig -h`

Lo script initialize-tsig viene installato in `/opt/tableau/tableau_tsig/packages/scripts.<version_code>/`.

## Output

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
		

## Argomenti correlati

- [Installare Tableau Server con Gateway indipendente](https://help.tableau.com/current/server-linux/it-it/server_tsig_new_install.htm)