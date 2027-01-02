---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 299ee2a472454662907a51824432d84d418f1d0641c8294a1adcc07f8dfba866
title: Network Communication
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 954e638de88d62db0d40f029e751d695a6294a89d48c957ed7ee9880c6457586
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[Skip to main content](#main-content)

# Network Communication

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

There are three main network interfaces in Tableau Server:

- Client to Tableau Server: The client can be a web browser, Tableau Mobile, Tableau Desktop, Tableau Prep Builder, or the tsm ([Windows](https://help.tableau.com/current/server/en-us/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/tsm.htm)) and tabcmd ([Windows](https://help.tableau.com/current/server/en-us/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/tabcmd.htm)) utilities.
- Tableau Server to your database(s): To refresh data extracts or handle live database connections, Tableau Server needs to communicate with your database(s).
- Server component communication: This applies to distributed deployments only.

You should configure SSL to ensure that access to Tableau Server is secure and that sensitive information passed between the server and Tableau clients is protected on your network. For more information, visit Network Security ([Windows](https://help.tableau.com/current/server/en-us/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/security_net.htm)) and Ports ([Windows](https://help.tableau.com/current/server/en-us/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/ports.htm). To review SSL configuration examples for industry standard reference architecture, visit Part 6 of the Tableau Server Enterprise Deployment Guide, [Part 6 - Post-Installation Configuration](https://help.tableau.com/current/guides/enterprise-deployment/en-us/edg_part6.htm).

### Secure On-Prem Servers

To prevent users with publish/explore permissions from connecting to Tableau Server resources that they shouldn't have access to, complete the following steps to configure and secure your on-prem servers.

1. Create a PostgreSQL user account.
2. Name it: tbladminviews
3. Select the least privileges for Admin Views.
4. Change the Admin Views workbook templates to use tbladminviews instead of tblwgadmin.
5. Add connection IP policy to deny private (non-routable) IP addresses:
    
    1. Change connection IP default rule to Allow
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. Deny private (not-routable) IP addresses
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

All communication with Tableau Cloud is encrypted using SSL for secure transmission of data. Clients include the following: a web browser, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile, and [tabcmd utility](https://help.tableau.com/current/online/en-us/tabcmd_cmd.htm). Tableau Cloud supports TLS 1.2 and higher. A variety of encryption techniques ensure security from browser to server tier to repository and back. In addition, Tableau has many built-in security mechanisms to help prevent spoofing, hijacking, and SQL injection attacks, and it actively tests and responds to new threats with monthly updates.