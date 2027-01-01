---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dde3fadd67dc47a31a0c80af4192cc8e1e3c60e0dd0075020dbac6e07ddba58f
title: Considerations for Send Time Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_considerations_for_send_time_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_considerations_for_send_time_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c2a4f6ac4515672c2cb5be6cb1a671c2212f3c243c73972aebb1b7a7d8472f4
description: Before setting up send time attributes in Unified Messaging, get to know how it works.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Considerations for Send Time Attributes

Before setting up send time attributes in Unified Messaging, get to know how it works.

- Define up to 50 send time attributes across all channels and business units. To add another attribute after 50, delete one that is not in use.
- If a send time attribute isn't connected to a data source, then Marketing Cloud Next tries to match the attribute name to a field with the same name in any data source.
    
    - If an attribute is matched to a field name, then the field value is included at send.
    - If the attribute isn't matched to a field name, then the attribute isn't included in the send.
    
    For example if you create a send time attribute 'accountnumber’ but don't connect it to a data source, then Marketing Cloud Next maps it to the Account Number field.
    
    Matching of names is case insensitive.
- A flow can have different attributes connected to different data sources.
- When a send time attribute is added to a flow and the flow is activated, deleting the attribute doesn't remove the attribute from the flow. A flow stores its configuration after it is activated and keeps that configuration until it is deactivated.
- Deleting an attribute doesn’t remove attribute values from sends that are already completed.