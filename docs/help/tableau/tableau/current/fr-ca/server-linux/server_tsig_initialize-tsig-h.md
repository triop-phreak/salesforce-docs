---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 534cdc1da0d383f727bac96c8ea81a4b243fe1aca5c2d0cbb897e072ab929f79
title: Résultat de l’aide pour le script initialize-tsig
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_tsig_initialize-tsig-h.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_tsig_initialize-tsig-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94fb9c1e22ffbdd53e317da7bc98f7525ac0c2db395407790086d8e071f231e2
description: Reference for the initialize-tsig script help output.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résultat de l’aide pour le script initialize-tsig

Le contenu de l’aide suivant est le résultat que vous obtenez en exécutant la commande suivante :

`sudo ./initialize-tsig -h`

Le script initialize-tsm est installé sur `/opt/tableau/tableau_tsig/packages/scripts.<version_code>/`.

## Résultat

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
		

## Rubriques associées

- [Installer Tableau Server avec une passerelle indépendante](https://help.tableau.com/current/server-linux/fr-ca/server_tsig_new_install.htm)