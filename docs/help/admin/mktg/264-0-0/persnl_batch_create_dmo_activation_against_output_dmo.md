---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8632fa64216324b82d092d1e38b515773345fe2c15f6e85686ac03ed36341342
title: Create DMO Activation Against a Batch Personalization Output DMO
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_batch_create_dmo_activation_against_output_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_batch_create_dmo_activation_against_output_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a2cac156173e85b4a10b681c89afe7ba242f62bde255c0adfda8b15dfac06ae
description: To send the output of a batch personalization to other systems like MCE, create a corresponding DMO activation in Data 360.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create DMO Activation Against a Batch Personalization Output DMO

To send the output of a batch personalization to other systems like MCE, create a corresponding DMO activation in Data 360.

When configuring a DMO activation against a batch personalization, keep these considerations in mind.

- Select Batch as the DMO activation type.
- To make sure all necessary data is passed to the activation target, add all attributes from the batch personalization output DMO to the activation.

For detailed instruction about creating and configuring a DMO activation in Data 360, see [Activation for Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dmo_activation.htm&type=5&language=en_US).