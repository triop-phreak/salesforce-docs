---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 958c33a95bf2752bc68231fa47d2789cda204bac319d8ff8b688b3614840f035
title: Close Managed Event Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-close-managed-event-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-close-managed-event-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea275ed1bca434483033e45c9d3a92776c3554401dee74f7cd0af4d73d163e76
products:
  - Life Sciences
---

# Close Managed Event Input

Input for closing a managed event.

{% include "../../../../shared/partials/resource-disclaimers-apis.md" %}



## JSON example



```json
{
  "status": "Closed"
}
```

## Properties

|Property Name|Type|Description|Required|Available Version|
|---|---|---|---|---|
|`status`|String|The final status to set on the managed event (MngEvent). Must be one of the closed statuses that admins configure in the managed event org-level settings.|Required|69.0|
