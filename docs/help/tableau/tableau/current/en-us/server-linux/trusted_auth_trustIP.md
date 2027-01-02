---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 730c6fe2069e7bac914d86d29c664e6fc8a00f31416abfa8bff823918801a28f
title: Add Trusted IP Addresses or Host Names to Tableau Server
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/trusted_auth_trustIP.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/trusted_auth_trustIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2b7c00ac138a7ea972134be4bb30e53311964ecdc38899a12d966f60bd26ecc
description: Add trusted IP addresses or host names to Tableau Server.
---
[Skip to main content](#main-content)

# Add Trusted IP Addresses or Host Names to Tableau Server

The first step in setting up trusted authentication is to configure Tableau Server to recognize and trust requests from one or more web servers:

1. Open TSM in a browser:
    
    https://<server\_name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/en-us/sign_in_tsm.htm).
2. Click User Identity & Access on the Configuration tab and then click Trusted Authentication.
3. Under Trusted Authentication, for each trusted host, enter the name or IP address and then click Add:
    
    ![Configure trusted authentication screenshot](/tableau/current/en-us/server-linux/en-us/Img/tsm-ui-trustedauth.png)
    
    **Notes:**  
    The values you specify completely overwrite any previous setting. Therefore, you must include the full list of hosts if you want to amend an existing list.  
      
    Static IP addresses are required: The web servers you specify must use static IP addresses, even if you use host names.  
      
    If you have one or more proxy servers between the computer that is requesting the trusted ticket (one of those configured in Step 2 as shown at [Trusted Authentication](https://help.tableau.com/current/server-linux/en-us/trusted_auth.htm)) and Tableau Server, you also need to add them as trusted gateways using the `tsm configuration set gateway.trusted` option. See [Configuring Proxies and Load Balancers for Tableau Server](https://help.tableau.com/current/server-linux/en-us/proxy.htm) for steps.
4. Enter a value in Token Length (Optional).
    
    The token length determines the number of characters in each trusted ticket. The default setting of 24 characters provides 144 bits of randomness. The value can be set to any integer between 9 and 255, inclusive.
5. Click Save Pending Changes after you've entered your configuration information.
6. Click Pending Changes at the top of the page:
    
    ![Tableau Server Manager toolbar indicating that there are pending changes.](/tableau/current/en-us/server-linux/en-us/Img/tsm-ui-pending-changes-btn.png)
7. Click Apply Changes and Restart.

1. Enter the following command:
    
    tsm authentication trusted configure -th <trusted IP address or host name>
    
    In the command above, `<trusted IP address>` should be a comma-separated list of the IPv4 addresses or host names of your web server(s), with each host name or IP address in quotes.
    
    **Note**:  The values you specify completely overwrite any previous setting. Therefore, you must include the full list of hosts in the `tsm authentication trusted configure -th` command. (You cannot amend the list of hosts by running the `tsm authentication trusted configure -th` command repeatedly.)
    
    For example:
    
    tsm authentication trusted configure -th "192.168.1.101", "192.168.1.102", "192.168.1.103" 
    
    or
    
    tsm authentication trusted configure -th "webserv1", "webserv2", "webserv3" 
    
    **Notes:**  
    Each host name or IP address in the list must be in double-quotes, followed by a comma and one space after each comma.  
    The web servers you specify must use static IP addresses, even if you use host names.
2. If you have one or more proxy servers between the computer that is requesting the trusted ticket (one of those configured in Step 2 as shown at [Trusted Authentication](https://help.tableau.com/current/server-linux/en-us/trusted_auth.htm)) and Tableau Server, you also need to add them as trusted gateways using the `tsm configuration set gateway.trusted` option. See [Configuring Proxies and Load Balancers for Tableau Server](https://help.tableau.com/current/server-linux/en-us/proxy.htm) for steps.
3. Type the following command to save the changes to all the server configuration files:
    
    tsm pending-changes apply
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).
    
    There are other optional trusted authentication configurations (legacy support, logging, and timeout settings) that you can make by passing a json file to Tableau Server. See [trustedAuthenticationSettings Entity](https://help.tableau.com/current/server-linux/en-us/entity_trusted_auth.htm).

Next, you need to [configure your web server to receive tickets from Tableau Server](https://help.tableau.com/current/server-linux/en-us/trusted_auth_webrequ.htm).