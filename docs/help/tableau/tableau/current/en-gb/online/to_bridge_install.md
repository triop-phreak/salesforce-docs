---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bda184ab9276cdaa7d65b940646ec5f80d9216f7c22e0c34cea60cc1cff88535
title: Install Bridge
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/en-gb/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f734fc31c6faf7f79bcb0fe014a08c94b3f82b3b2dc7769abb9e43bdb8f9c248
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Install Bridge

Tableau Bridge is software that you can install and use in conjunction with Tableau Cloud. Always install the latest version of Bridge to take advantage of the latest security and feature updates.

Tableau Bridge is available for Windows installations and Linux for Docker containers.

**Note**: Support for single use refresh tokens (sometimes called one-time use refresh tokens, rolling refresh tokens or refresh token rotation) for OAuth connections was added in Tableau Cloud with the 2025.2 (Summer 2025) release and added in Tableau Server with the 2025.3 release if the IDP of the data source provider supports it. These are not yet supported on Tableau Bridge connections to Tableau Cloud. If you use the external OAuth configuration for the connection, please see the [OAuth Configuration and Usage documentation](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth Config docs") in GitHub for more information.

## Before installing Bridge

You do not need a product key to use Bridge. Use of Bridge is subject to your End User Licence Agreement (EULA). Users of Bridge must be authorised users of Tableau Cloud.

You can find all available versions on the [Tableau Bridge](https://www.tableau.com/en-gb/support/releases/bridge) Product Download and Release Notes page.

### Network access

Because Bridge facilitates connections between your private network data and Tableau Cloud, it requires the ability to make outbound connections through the internet. After the initial outbound connection, communication is bidirectional.

#### Required ports

Tableau Bridge uses port 443 to make outbound internet requests to Tableau Cloud and port 80 for certificate validation.

### Tableau with MFA

Bridge supports multi-factor authentication (MFA). For more information about Tableau with MFA, see [About multi-factor authentication and Tableau Cloud](https://help.tableau.com/current/online/en-gb/security_auth.htm#mfa_requirement).

### Database drivers

Bridge uses Tableau connectors to connect to different databases to maintain data freshness. Some of those connectors require drivers to communicate with the databases.

To get drivers for connectors that the client supports, go to the [Driver Download](http://www.tableau.com/en-gb/support/drivers) page on the Tableau website. Make sure to filter the list for the operating system and use the instructions listed for the data source.

## Other articles in this section