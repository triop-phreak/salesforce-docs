---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79fb3d04fdadb79f1c9ea0440a6102940ea3876511b4cc9c5027efe0fc4c0024
title: Help Output for initialize-tsig Script
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/server_tsig_initialize-tsig-h.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/server_tsig_initialize-tsig-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7a5d40e91a5587317c551874ce5d8002a93640c6782e94f24f93c4594a511e7
description: Reference for the initialize-tsig script help output.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Help Output for initialize-tsig Script

The following help content is the output when you run the following command:

`sudo ./initialize-tsig -h`

The initialize-tsig script is installed to `/opt/tableau/tableau_tsig/packages/scripts.<version_code>/`.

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
		

## Related topics

- [Install Tableau Server with Independent Gateway](https://help.tableau.com/v0.0/server-linux/en-gb/server_tsig_new_install.htm)