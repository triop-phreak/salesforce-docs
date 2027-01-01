---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1617cf0969b86935c78694c0f87b2bf928f412e10f9666cedf99f290bc181b87
title: "Use Case 2: Classification Data Stream Using the VLOOKUP Function"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_classifcation_use_case_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_classifcation_use_case_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 482cdbd94fae4ac3566289b2f91cd854f060e495025bce4f533e6a556eaf6a30
description: This use case looks at how to create a classification data steam with VLOOKUP.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use Case 2: Classification Data Stream Using the VLOOKUP Function

This use case looks at how to create a classification data steam with VLOOKUP.

Using a parent-child relationship isn’t always possible. Sometimes the data streams don’t have the same Entity Key mapped, which is a prerequisite for establishing a parent-child relationship. Another way to implement classifications is by using the VLOOKUP function. To update the PO Custom Attribute field, map the PO Number (Campaign Custom Attribute) within the Facebook Ads data stream using this Vlookup formula:

VLOOKUP(csv\['Campaign Key'\],\[Campaign\_Name\],\[PO\],true,true,{'Classification Data Stream'})

If both options are viable, using the parent-child method is more efficient and scalable than using the Vlookup option. This is because the Vlookup option requires a dedicated Vlookup formula in the mapping of each attribute you wish to update. Parent-child is a single configuration that automatically updates all the attributes pertaining to a matched Entity Key. Additionally, applying classifications to new data sources requires Vlookup mapping formulas in each source, making Vlookup the less favorable option in cases where your classifications apply to multiple data sources. Also, the Vlookup command is only initiated for data that was active during the data stream’s processing period. For example, if the classification data stream is updated with a new PO value for a certain Facebook campaign, and the Facebook data stream is reprocessed for the last 10 days, the new PO value isn’t updated in the Facebook data stream if this particular campaign wasn’t active within these last 10 days. Using Vlookup is more time consuming and has a higher likelihood that certain data isn’t updated.