---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4638dcd5a5a08092d4a69b7f4a07cebdf5ee27eba726f9b6f0bc1d454ce889b
title: When Change Sets Become Unavailable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/changesets_inbound_view_unavailable.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.changesets_inbound_view_unavailable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22eca602abd64cad1169f2bb062df8566b8a06144afbacd02147bc51ec1e93a3
description: A change set deployed from a source sandbox that you recently deleted or refreshed can temporarily appear available for deployment in the target org.
products:
  - Salesforce Platform
release: "264"
---
# When Change Sets Become Unavailable

A change set deployed from a source sandbox that you recently deleted or refreshed can temporarily appear available for deployment in the target org.

A change set is unavailable for deployment after the following events.

- The change set expires.
- The change set is deleted from the source org.
- After the change set is deployed from a source sandbox to a target org, the source sandbox is deleted or refreshed.

A delay can occur between when the source sandbox is deleted or refreshed and when the target org shows the change set as unavailable. The length of the delay depends on how long it takes internal database cleanup processes to complete. When the source sandbox is deleted or refreshed, assume that the change set is no longer available for deployment in the target org.