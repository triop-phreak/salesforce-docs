---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66d05642bb89801fc9589aca63bcd51353ad0a2fedbd4ee709ef6fa6bc80eed7
title: Ticket Value of -1 Returned from Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/trusted_auth_trouble_1return.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/trusted_auth_trouble_1return.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82e5fddb4c7123f4fcddbe98fe60c60c112d70769a3ef0f900bf4a7d314ae370
description: Understand the -1 ticket value returned during trusted authentication.
---
[Skip to main content](#main-content)

# Ticket Value of -1 Returned from Tableau Server

Tableau Server returns -1 for the ticket value if it cannot issue the ticket as part of the trusted authentication process. Before troubleshooting this scenario, be sure to set the log level for trusted authentication to `debug` as specified in [Troubleshoot Trusted Authentication](https://help.tableau.com/current/server-linux/en-gb/trusted_auth_trouble.htm).

The exact reason for this message is written to the `vizqlserver_node*-*.log.*` files in the following folder:

`/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver`

Here are some things to confirm:

- **All web server host names or IP addresses are added to trusted hosts**
    
    The log error, '`Invalid request host: <ip_address>`' may indicate that the IP address or host name for the computer sending the POST request is not in the list of trusted hosts on Tableau Server. See [Add Trusted IP Addresses or Host Names to Tableau Server](https://help.tableau.com/current/server-linux/en-gb/trusted_auth_trustIP.htm) to learn how to add IP addresses or host names to this list.
- **IP addresses are IPv4**
    
    If you are using IP addresses to specify trusted hosts, they must be in Internet Protocol version 4 (IPv4) format. An IPv4 address looks like this: 123.456.7.890. IPv6 addresses (for example, fe12::3c4a:5eab:6789:01c%34) are not supported as a way of inputting trusted hosts.
- **Username in POST request is a valid Tableau Server user**
    
    The username you send in the POST request must be a licensed Tableau Server user. You can see a list of users by signing in to Tableau Server as an administrator.
    
    The following log errors indicate a user POST issue:
    
    - "`Missing username and/or client_ip`"
    - "`Invalid user: <username>`"
    - "`Unlicensed user is not allowed: <username>`"
    
    **Username in POST request includes domain**
    
    If Tableau Server is configured to use Local Authentication, the username that you send in the POST can be a simple string. However, if the server is configured for Active Directory you must include the domain name with the user name (domain\\username). For example, the username parameter might be: `username=dev\jsmith`. A common error log for this scenario is '`Invalid user: <username>`'.
- **Content-Type is specified**
    
    If you are designing an ASP.NET or C# application, you need to declare the content type in your HTTP request. For example:
    
    `http.setRequestHeader("Content-Type","application/x-www-form-urlencoded;charset=UTF-8")`
    
    If you do not specify content type and Tableau Server returns a -1, the log files contain the error: '`missing username and/or client_ip`'.