---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6de0ca0ec5c634d73fe7ec128dce260aa2a011c6ac646fd31b344a55ae80735e
title: Cross Cloud Trust for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cross_cloud_trust_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cross_cloud_trust_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bc59d66b9352b2a9d198607a474d63c13b90ec8dfbfc6c7eef440e17bf22c86
description: Use tenant groups to configure and manage trust setup across clouds and services.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Cross Cloud Trust for B2C Commerce

Use tenant groups to configure and manage trust setup across clouds and services.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Cross Cloud Trust preference settings are empty until the two-way handshake completes. Salesforce tenants can’t initiate this handshake, so the settings are empty.

An anchor tenant creates a tenant group. For B2C Commerce, the anchor tenant is always a Salesforce tenant, called a supertenant. The supertenant owns the tenant group and its memberships. Salesforce creates supertenants and tenant groups.

A Salesforce supertenant can add a B2C Commerce realm as a member of its tenant group. To simplify creating data sharing policies, tenant group members can share data among themselves without configuring various one-way trust relationships.

Salesforce also adds members to and removes members from the tenant group. Salesforce initiates a two-way handshake with B2C Commerce to add it to a tenant group. This two-way handshake involves the B2C Commerce cross-cloud tenant group provisioning service. Each B2C Commerce tenant can be a member of only one tenant group.

View the cross-cloud tenant group settings in **Administration** | **Global Preferences** | **Cross Cloud Trust** in the **Tenant Group** tab. View the peer tenants and integrations that your B2C Commerce instance trusts in the **Peer to Peer** tab.

- **[Disconnect a Cross-Cloud Tenant Group for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_disconnect_cross_cloud_tenant_group.htm&release=264.0.0&type=5)**  
    To disconnect a cross-cloud tenant group, clear the tenant group information from the B2C Commerce database.