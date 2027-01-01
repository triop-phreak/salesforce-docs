---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b26e02c52c492aeeb1949ba0e3b7a4b2c65a3b95691c702bc4326f88ca3d97c
title: Okta Usage Estimation for Security Mesh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_security_mesh_okta_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_security_mesh_okta_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5fad970ca9315a48969193b90a0bf1cea8e4b0f4bf1ea16517bd751624c810e
description: Understand how Okta System Log events and Okta user counts contribute to data ingestion volume in Security Mesh before you configure the Okta connector.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Okta Usage Estimation for Security Mesh

Understand how Okta System Log events and Okta user counts contribute to data ingestion volume in Security Mesh before you configure the Okta connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Security Center license and Data 360</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The estimation process calculates event and user counts only, not cost or consumption credits. For pricing details or to understand how volume affects your credits, check your contract or contact your Salesforce account executive.

Two Okta objects drive usage in Security Mesh:

- **Okta System Log:** System Log events generate most of your ingestion volume. The Security Mesh Okta connector ingests every event in the Okta System Log. As a result, the System Log event count equals the number of events that flow into Security Mesh.
- **Okta Users:** User profiles change less often than sign-in events, so the user count represents a smaller, slower-changing portion of overall volume.