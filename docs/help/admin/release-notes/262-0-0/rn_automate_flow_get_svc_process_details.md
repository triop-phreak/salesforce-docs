---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d3086b276376ce5f9cb9e605bddccb9ecb79db4ad89e4552bdc6eff33d6eca
title: Get Service Process Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_get_svc_process_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_get_svc_process_details.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b1f21a11e5934c69ed8f54840e32d01e7f39c859417b7f339c48968b7e442b6
description: Use the Get Service Process Details flow action to retrieve attribute values and related product requests for a service process tied to a Case, Incident, or Service Request. This utility action supports fulfillment flows by making data from the product request section on the Attributes & Products tab available to downstream flow elements.
products:
  - Cross Cloud
release: "262"
---
# Get Service Process Details

Use the Get Service Process Details flow action to retrieve attribute values and related product requests for a service process tied to a Case, Incident, or Service Request. This utility action supports fulfillment flows by making data from the product request section on the Attributes & Products tab available to downstream flow elements.

**Where:** The Get Service Process Details action is available in Flow Builder when Unified Catalog is enabled.

**How:** In Flow Builder, add an Action element to your flow. In the Action field, search for your service process name or Service Process Details, and select the **Get Service Process Details** action for the service process you want. Provide the Process Type ID of the related Case, Incident, or Service Request record. Store the outputs that you need, including Related Product Requests and any custom attribute outputs defined for that service process.