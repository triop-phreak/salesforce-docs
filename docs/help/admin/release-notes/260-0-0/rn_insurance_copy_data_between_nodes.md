---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09bfcb493770cf8efacc7c4f30dcef0bd8abdb5234c8dcf3ae89e6dcba57d62e
title: Copy Data Between Nodes in a Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_copy_data_between_nodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_copy_data_between_nodes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0195006f098b2c00fa00b065487854ca7c9bd5188b6bfb764493fdda70aee8c
description: Gather the required data for price calculations by copying attributes to a node from its parent, child, or other related nodes. Previously, you could only aggregate numerical attributes from related nodes as a workaround but couldn’t access the text attributes. For example, when calculating the premium for collision coverage, add attributes from the product, vehicle, and driver nodes to the coverage node to compile the data for the calculation.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Copy Data Between Nodes in a Pricing Procedure

Gather the required data for price calculations by copying attributes to a node from its parent, child, or other related nodes. Previously, you could only aggregate numerical attributes from related nodes as a workaround but couldn’t access the text attributes. For example, when calculating the premium for collision coverage, add attributes from the product, vehicle, and driver nodes to the coverage node to compile the data for the calculation.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Digital Insurance where Digital Insurance Product Administration and Salesforce Pricing are enabled.

#### See Also

- [Salesforce Help: Copy Data Between Context Nodes in a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_inter_node_data_copy.htm&language=en_US)