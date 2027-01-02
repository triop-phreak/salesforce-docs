---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 812d4149cd93c4a1c807e9009c39071c99eea581eab2a1164d36418c1a576569
title: Tableau SCIM API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/scim-api/index.md
canonical_url: https://help.tableau.com/v0.0/api/scim-api/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: 724705ff8852801c89ab7d4af1c9053b21d3d3a4b7653e8c01d9c189eee40ceb
description: Documentation for the Tableau SCIM API
---
# Tableau SCIM API

  

**In this section:**

### Overview

System for Cross-domain Identity Management (SCIM) is an HTTP-based protocol that standardizes the automation of users and groups provisioning for cloud-based applications like Tableau Cloud. Tableau Cloud supports SCIM, enabling identity providers (IdPs) to centrally manage user identities while streamlining the process of managing users and group membership in Tableau Cloud. The IdP uses SCIM to ensure that access is granted and revoked in a timely way and Tableau Cloud is kept in sync with the provisioning assignments in the IdP. This type of integration improves security and reduces the manual work for site admins in Tableau Cloud.

After enabling SAML authentication and SCIM integration with your Tableau Cloud site, you can use the Tableau SCIM APIs to automate users and groups provisioning.

### About the SCIM API

With the Tableau SCIM API, you can manage and change user and group resources using HTTP. The SCIM API is a separate service from Tableau Cloud, with its own REST interface.

The methods described in this documentation have been developed using SCIM 2.0 and follow the SCIM standard defined in RFC 7644.

### SCIM API Requirements

To use the SCIM API, the following requirements must be met:

1. **Site admin:** Be a Tableau Cloud site admin
2. **Authentication configured:** SAML, OIDC, or Google authentication is configured and enabled on the site. For more information, see one of the following topics in the Tableau Cloud Help:
    - [Google Authentication](https://help.tableau.com/current/online/en-us/security_auth_google.htm)
    - [OpenID Connect](https://help.tableau.com/current/online/en-us/openid_auth.htm)
    - [Enable SAML Authentication on the Site](https://help.tableau.com/current/online/en-us/saml_config_site.htm)
3. **SCIM enabled:** SCIM capability is enabled on the site. For more information, see [Enable SCIM support](https://help.tableau.com/current/online/en-us/scim_config_online.htm#enable-scim-support-with-your-idp) in the Tableau Cloud Help.