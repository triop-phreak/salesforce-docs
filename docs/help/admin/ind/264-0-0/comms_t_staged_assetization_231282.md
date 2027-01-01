---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97ff1f80dc0ba0a411f3fb15812954227d1c63075b3ca0f320e5a85fb9310eef
title: Staged Assetization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_staged_assetization_231282.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_staged_assetization_231282.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d8c965fdab28ff1f6a75de7244ef557fd4696938e554b2a5946e43ced13552
description: Staged Assetization means that top-level order items and their children can complete assetization even when other top-level order items in the same order are still in process.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Staged Assetization

Staged Assetization means that top-level order items and their children can complete assetization even when other top-level order items in the same order are still in process.

This is particularly important for long running orders that can take hours, days, weeks or months.

For example, there may be a long running IP-VPN order that has many sites. Some sites complete in days while others take weeks or longer to complete. Once a site is done, the service provider can start billing for it and CSRs can see that the customer is being billed, giving them complete information during customer interactions.

As another example, a customer has ordered mobile service and cable TV. The order for mobile service finishes quickly, but for TV, the service provider needs to schedule a technician to go to the customer’s home, which could take a week. In that time the customer decides to add voicemail to their mobile service. Because the mobile service has been assetized, the service provider can add the voicemail without waiting for the TV order to finish.

The fulfillment designer can model the appropriate assetization calls at design time as long as they can determine when to call this function. For example, do not model an assetize call at a particular point in the flow if there is a dependent service that has not yet completed.