---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 142a4d6bd4618922955859d1f7b20a1e5c5564d6689b64e5e92461d6b16c4162
title: Configure a Sandbox after a Refresh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_configure_a_sandbox_after_a_refresh_28582.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_a_sandbox_after_a_refresh_28582.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 833fee9c5bcced82e76fd1ad19bed34a5730db57fb72745bdf46f9974350e727
description: When you refresh a sandbox, its metadata is reset to match the org from which it was generated. Data that is normally copied when the post-install scripts run is unavailable.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure a Sandbox after a Refresh

When you refresh a sandbox, its metadata is reset to match the org from which it was generated. Data that is normally copied when the post-install scripts run is unavailable.

See Also: [Sandbox Refresh](https://help.salesforce.com/s/articleView?id=sf.data_sandbox_refresh.htm&language=en_US)

To correct the issue:

1. To restores the default configuration, re-run the post-install scripts by reinstalling the Vlocity package.
2. To restore any customizations that you made to the configuration, copy backup data from your production org using the [Vlocity Build](https://github.com/vlocityinc/vlocity_build) tool.