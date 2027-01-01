---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de3dc70fd6f00d48ac6ddf08b4445f63cec96caea9045d4362b38380a3e7950f
title: Calculation Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_calculation_procedures_514679.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_calculation_procedures_514679.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf7574e76511910259feba49894981f9abd06b9c5f745d52a9cf9d5897ac5bc2
description: "The Marine rating procedure calls the following calculation procedures:"
products:
  - Insurance
release: "264"
---
# Calculation Procedures

The Marine rating procedure calls the following calculation procedures:

- wc2-Watercraft
- wc2-WatercraftPolicyLevel

We expect that you'll create your own calculation procedure to rate vessels for your marine insurance products. You can use the wc2-Watercraft and wc2-WatercraftPolicyLevel calculation procedures as models, and make changes to them so you can see how calculation procedures work.

You can't make changes to an enabled calculation procedure. To disable a calculation procedure:

1. On the version of the calculation procedure you want to change, go to the **Details** tab.
2. Click the edit (pencil icon) next to Enabled, then uncheck the box.
3. Click **Save**.