---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b10bc6bfab6bed9a5d46946911462865b587694adbd26611cfe9b17a1e769ac2
title: Amend Action Fails to Propagate to Fulfillment Request Lines During Decomposition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_amend_action_propogation_failure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_amend_action_propogation_failure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fec264c3d3f0cd56c5e40ee258e113c005c23c1dfdf61b75543aa150f2ead837
description: The amend supplemental action fails to propagate to the child Fulfillment Request Line (FRL) if the FRL attributes remain unchanged. This issue prevents the child FRL from inheriting the Amend action even though the parent attributes have changed.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Amend Action Fails to Propagate to Fulfillment Request Lines During Decomposition

The amend supplemental action fails to propagate to the child Fulfillment Request Line (FRL) if the FRL attributes remain unchanged. This issue prevents the child FRL from inheriting the Amend action even though the parent attributes have changed.

The Amend status populates on a Fulfillment Request Line (FRL) in these scenarios:

- FRL Attribute Change: A source Order Line Item decomposes and passes a different attribute value to an FRL.
- Supplemental Action Propagation: When a child FRL is added or modified, the Supplemental Action bubbles up and amends the parent FRL.
- Decomposition Scope Merge: When an FRL has multiple sources, where one source decomposes a new action and another cancels a decomposition, the system merges the supplemental actions. For example, a create action combined with a cancel action results in an amend status.