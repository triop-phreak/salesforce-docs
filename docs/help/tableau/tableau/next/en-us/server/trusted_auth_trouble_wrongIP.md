---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cb82db1d8584dcd769801e66a5b967ab7e229b0d83b5240edca0f89a83346a2
title: Attempting to Redeem the Ticket from the Wrong IP Address
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb051661f39c292ee90f0a0d91b870aada5e96014f1beed42545f33afe996698
description: Resolve ticket redemption issues from the wrong IP address.
---
[Skip to main content](#main-content)

# Attempting to Redeem the Ticket from the Wrong IP Address

When you’ve configured Tableau Server for trusted authentication, you may encounter issues with redeeming the ticket.

This issue can occur when Tableau Server is configured to enforce client IP address matching. Because the client web browser IP address is not considered by default when redeeming the ticket, make sure that the client's web browser IP address that is sent in the POST request to Tableau Server is the same as when the browser tries to retrieve the embedded view.

For example, in the Trusted Authentication diagram, if the [POST request in step 3](https://help.tableau.com/v0.0/server/en-us/trusted_auth.htm) sends the parameter `client_ip=74.125.19.147`, then the [GET request in step 5](https://help.tableau.com/v0.0/server/en-us/trusted_auth.htm) must come from that same IP address.

For more information, see [Optional: Configure Client IP Matching](https://help.tableau.com/v0.0/server/en-us/trusted_auth_optional.htm) to learn how to configure Tableau Server to enforce client IP address matching.