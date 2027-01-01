---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476b16d674915ef7ccab187aeefdda91c18b165eaa8602a38013a397efcccec3
title: Mapping Org IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_mapping_org_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_mapping_org_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62c67c5be0f22982dd48f3928f641e5116ff72e8ae0d69d31d666a0a020375c
description: The internal organization ID is commonly referred to as the Salesforce.com Organization ID or simply the Org ID. It’s a reference ID to the business unit or other internal organization that owns the data record and is a standard audit field for every standard DMO. However, this reference ID value is not populated by the CRM connector.
products:
  - Data 360
release: "264"
---
# Mapping Org IDs

The internal organization ID is commonly referred to as the Salesforce.com Organization ID or simply the Org ID. It’s a reference ID to the business unit or other internal organization that owns the data record and is a standard audit field for every standard DMO. However, this reference ID value is not populated by the CRM connector.

- The Internal Organization ID is not mapped automatically for CRM sources:
    - It is also not mapped for CRM connected or remote orgs.
    - For other sources it is meant to be sub-scope or tenant ID and can be queried or searched.
- Data Source and Data Source Object are system fields and the mapping is managed by the system.
    - For the home org:
        - Data Source has a static value of "Salesforce\_Home" and can be queried or searched.
        - Data Source Object gets a value of the source Object name and can be queried or searched.
    - For connected or remote orgs:
        - Data Source gets a static value of "Salesforce\_{OrgId}" and can be queried or searched.
        - Data Source Object has a value of the source Object name and can be queried or searched.