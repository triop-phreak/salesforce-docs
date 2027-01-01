---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d033337e385c6bbbf2bb4864c86a121147b85a08b210fe7437b03c79c09079
title: CRM Connector Language Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_connector_language_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_language_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59be74ea2516a25995b1f524de7f50b749139e3b44144af97c049e50ef7885df
description: Keep these considerations in mind when using the CRM connector.
products:
  - Data 360
release: "264"
---
# CRM Connector Language Behavior

Keep these considerations in mind when using the CRM connector.

The Platform Integration User's language is updated to the new language when the default organization language is changed.

The default language set at the organization level determines the results of a knowledge article query.

Source field names default to the language the object uses. When adding source fields during data stream creation, make sure that the default language matches the object's language. If the languages don't match, the fields won't be available for selection.