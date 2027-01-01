---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72922ad727c8f3bad5484e57a00deec37c647cf6e589ecc8c9b9bffae23b7f9d
title: Improve Security for Client Secrets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mce_parent_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_security.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5870dfdf5fdf8dc389dbc7ffafbbac632eef313a75a65ee30ec1ab9d5a74884
description: Align your API integrations with good security practices by rotating your client secrets regularly.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Security for Client Secrets

Align your API integrations with good security practices by rotating your client secrets regularly.

**Where:** These changes apply to Marketing Cloud Engagement Pro, Corporate, and Enterprise editions.

## Updated Expiration Policy for Client Secrets for API Integrations

Beginning March 23, 2026, all client secrets for API integrations have a 180-day expiration period, which begins when you generate the secret. Client secrets generated before this date expire on September 30, 2026. Newly generated client secrets contain 64 characters and begin with `SFMC_`. To view expiration dates for your client secrets, see the summary table on the Installed Packages page in Setup.

SEE ALSO | _Marketing Cloud Engagement APIs and Programmatic Languages_: [Rotate an OAuth 2.0 Secret](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/rotate-oauth2-secret.html)