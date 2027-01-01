---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e84851e8f2850a50736a0b850df1d7b1812e6c168c33748dfd455497c0bf2c73
title: Governance with Lifecycle Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_governance_with_lifecycle_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_governance_with_lifecycle_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d37e08f67fe3fde1e9fb6c8318085ec9935114834cb76c94c6f47180d1fbc56d
description: Governance isn't a separate build phase. It's an org-level control that applies as your work moves toward production.
products:
  - Platform
release: "264"
---
# Governance with Lifecycle Center

Governance isn't a separate build phase. It's an org-level control that applies as your work moves toward production.

With Lifecycle Center, you authenticate into your governance org so the change and release controls your organization has set apply to what you build in Builder Central.

If your org uses governance and governance setup isn't finished, Builder Central stops you before a new project is created. When you start a project, Builder Central checks whether your org's governance is connected. If it isn't, you're prompted to finish setting up governance, and Builder Central sends you back to Salesforce to complete it in DX Inspector. After governance setup is complete, return to Builder Central and start your project again. Orgs that don't use this kind of governance aren't affected.