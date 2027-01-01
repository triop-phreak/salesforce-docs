---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 326598ff4ccae9e7143a5b305bd5b52ff2abe81fc2efa3a1eef441fc8e6e33e3
title: SOAP API login() Disabled for Orgs Without Recent SOAP Activity (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_api_soap_login_six_months_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_soap_login_six_months_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9e3ad8e7ce0c7f3e4ff91f20988a96ebd63e2d18c35f2293476fc6445b2171f
description: As part of the phased retirement of the legacy SOAP API login() call, Salesforce is turning off SOAP login() in orgs that haven’t used it in the last six months. Turning off unused login methods reduces the ways someone can get into your org without authentication.
products:
  - Cross Cloud
release: "264"
---
# SOAP API login() Disabled for Orgs Without Recent SOAP Activity (Release Update)

As part of the phased retirement of the legacy SOAP API login() call, Salesforce is turning off SOAP login() in orgs that haven’t used it in the last six months. Turning off unused login methods reduces the ways someone can get into your org without authentication.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all API enabled editions.

**When:** This update is enforced on December 15, 2026.

**How:** In your production org, review Login History and the API Total Usage event log for SOAP login() activity. Ask integration owners and ISV vendors about jobs that run annually or only during failover and about integrations under development in sandboxes.