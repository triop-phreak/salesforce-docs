---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c68fae34a3081ad3d831894e30ebe7fc39cb11d736dab7a02651ab142337cb30
title: Install Bridge
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/en-us/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f376f0b9c709e2edfae0aacf2dc226695c318c8725a7a3b82e77d99033aeda3c
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Install Bridge

Tableau Bridge is software that you can install and use in conjunction with Tableau Cloud. Always install the latest version of Bridge to take advantage of the latest security and feature updates.

Tableau Bridge is available for Windows installations and Linux for Docker containers.

**Note**: Support for single use refresh tokens (sometimes called one-time use refresh tokens, rolling refresh tokens, or refresh token rotation) for OAuth connections was added in Tableau Cloud with the 2025.2 (Summer 2025) release and added in Tableau Server with the 2025.3 release if the IDP of the data source provider supports it. These are not yet supported on Tableau Bridge connections to Tableau Cloud. If you use the external OAuth configuration for the connection, please see the [OAuth Configuration and Usage documentation](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth Config docs") in GitHub for more information.

## Before installing Bridge

You do not need a product key to use Bridge. Use of Bridge is subject to your End User License Agreement (EULA). Users of Bridge must be authorized users of Tableau Cloud.

You can find all available versions on the [Tableau Bridge](https://www.tableau.com/support/releases/bridge) Product Download and Release Notes page.

### Network access

Because Bridge facilitates connections between your private network data and Tableau Cloud, it requires the ability to make outbound connections through the internet. After the initial outbound connection, communication is bidirectional.

#### Required ports

Tableau Bridge uses port 443 to make outbound internet requests to Tableau Cloud and port 80 for certificate validation.

### Tableau with MFA

Bridge supports multi-factor authentication (MFA). For more information about Tableau with MFA, see [About multi-factor authentication and Tableau Cloud](https://help.tableau.com/current/online/en-us/security_auth.htm#mfa_requirement).

### Database drivers

Bridge uses Tableau connectors to connect to different databases to maintain data freshness. Some of those connectors require drivers to communicate with the databases.

To get drivers for connectors that the client supports, go to the [Driver Download](http://www.tableau.com/support/drivers) page on the Tableau website. Make sure to filter the list for the operating system and use the instructions listed for the data source.

## Other articles in this section