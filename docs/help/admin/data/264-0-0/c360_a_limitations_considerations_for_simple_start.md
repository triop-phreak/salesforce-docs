---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 419b7a5b4e89e7e5000b62b39a857f04b6e653f48059a1331d0fbaa9abed2b77
title: Limitations and Key Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_limitations_considerations_for_simple_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_limitations_considerations_for_simple_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54f4a2769a40777257ffe89f18e62d8f060c5687e7d28ca40d2e9ba8f737b223
description: "Review these limitations before you use Simple Start:"
products:
  - Data 360
release: "264"
---
# Limitations and Key Considerations

Review these limitations before you use Simple Start:

- **Availability limit:** Data 360 limits Simple Start exclusively to new orgs provisioned starting in July 2026. Existing organizations don’t receive access to this automated configuration tool.
- **Connection limit:** The automated setup operates only from your home org connection. It doesn’t support companion orgs.
- **Data space limit:** Simple Start creates all auto-synced components such as data lake objects (DLOs), data streams, and mappings only in the default data space.
- **Object support:** Data 360 automates setup for a designated list of standard CRM objects from your home org. See [Data Cloud Provisioning](https://help.salesforce.com/s/articleView?id=data.c360_a_simple_start_supported_objects.htm&language=en_US).
- **Mapping exclusions:** Simple Start provisions standard mappings but omits mappings for _CreatedBy_, _Created Date_, and _Last Modified Date_.