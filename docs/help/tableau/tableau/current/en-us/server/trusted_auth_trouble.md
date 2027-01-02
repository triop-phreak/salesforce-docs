---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b88e73ff0da39ba9971590e2a1978d678d14a9f325315b7292dacbacae6483e0
title: Troubleshoot Trusted Authentication
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server/en-us/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a4059d229799fec837278e31e16a21d03ddea2996d605276b36bdfb54fc42f3
description: Troubleshoot common trusted authentication issues.
---
[Skip to main content](#main-content)

# Troubleshoot Trusted Authentication

This section includes some common issues and errors you might encounter when you're configuring trusted authentication.

A common source for trusted authentication errors are misconfiguration with a proxy server or load balancer. If your Tableau Server operates behind a reverse proxy server or a load balancer, see [Configure Tableau Server to work with a reverse proxy server and/or load balancer](https://help.tableau.com/current/server/en-us/proxy.htm#Configur) and [Add a Load Balancer](https://help.tableau.com/current/server/en-us/distrib_lb.htm).

Trusted authentication information is written to `ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver\vizql-*.log`.

To increase the logging level from `info` to `debug`, run the following commands:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

To test your trusted authentication deployment, see [Test Trusted Authentication](https://help.tableau.com/current/server/en-us/trusted_auth_testing.htm).

### See also

For more troubleshooting information for specific errors, see the following topics accessible from the **Other articles in this section** below:

Request for ticket by web server

- Ticket Value of -1 Returned from Tableau Server
- HTTP 401 - Not Authorized
- HTTP 404 - File Not Found
- Invalid User (SharePoint or C#)

**Viewer redeeming ticket**

- Attempting to Redeem the Ticket from the Wrong IP Address
- Cookie Restriction Error

Navigating between several embedded views

- An error occurred communicating with the server (403)

## Other articles in this section