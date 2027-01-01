---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ac0d6ea9009dbf8242b6d95bf2cca4290403a73a186007cb1dddfc3e5394e27
title: Lapsed Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_lapsed_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_lapsed_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68c768a85558df7040ba75f9be54089f6c39de12b0eb017d486ae5323c82b395
description: Use the Lapsed Policies Data Processing Engine template to get a list of lapsed insurance policies.
products:
  - Insurance
release: "264"
---
# Lapsed Policies

Use the Lapsed Policies Data Processing Engine template to get a list of lapsed insurance policies.

Here are the key nodes used in the Data Processing Engine template:

  
| Node Name | Node Type | Description |
| --- | --- | --- |
| Insurance Policies | Data Source | The data source for insurance policies. |
| Status | Filter | Filters insurance policies that are in Lapsed status. |
| Months Since Last Modification | Formula | Calculates the number of months since the insurance policy was last modified. |
| Last Modified Date | Filter | Filters insurance policies that are modified in the last 60 days. |
| Lapsed Policies | Writeback Object | The dataset containing the list of lapsed insurance policies. |