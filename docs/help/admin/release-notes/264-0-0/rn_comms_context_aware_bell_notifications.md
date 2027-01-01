---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2d2a63023c03bfab459697a673798c7eff9ce5eb1f1b71847b1a2c104bb8105
title: Route Users Where They Need to Be with Context-Aware Custom Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_context_aware_bell_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_context_aware_bell_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b33fb7846a814c33023a092b3ea68a3a45ed3f01bef266adc6a3bd4182af637
description: Custom notifications now carry precise navigation intent, instantly landing users on a specific destination, such as the quote summary tab, ESM summary, ESM loaction, or a custom link. Use the API to create custom notifications complete with redirect-ready metadata, cutting out manual navigation and keeping operational workflows seamless.
products:
  - Cross Cloud
release: "264"
---
# Route Users Where They Need to Be with Context-Aware Custom Notifications

Custom notifications now carry precise navigation intent, instantly landing users on a specific destination, such as the quote summary tab, ESM summary, ESM loaction, or a custom link. Use the API to create custom notifications complete with redirect-ready metadata, cutting out manual navigation and keeping operational workflows seamless.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** Send notifications through the exposed API and include metadata that identifies destination context. On click, the notification framework resolves metadata and opens the configured page or tab. Extend metadata conventions for custom use cases when implementation teams need nonstandard UI routing.