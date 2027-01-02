---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70358f6885ed88e27ec07919711e0e1245d035b5e7f7ecf1fba2438f919e5fb9
title: vlocity_tmf__ProductPublishEvent__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620_outbound/product_publish_event_object.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/product_publish_event_object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30dd4781b26f91c6e8580af6d83781da8341328c7f4cdacf1b74501d47b1d0e2
products:
  - Communications
---
# vlocity_tmf\_\_ProductPublishEvent\_\_c

This object represents a publishing event that performs a create or update action of product from source system to target system. This object is available in API version 61.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(),
retrieve(), undelete(), update(), upsert().

## Special Access Rules

- Org Permission check: Industries CPQ
- User Custom Permission check: vlocity_tmf.TMF 620 Outbound (available OOB in the CME package)
- Add on license: Industry API Addon

## Fields

| Field                                             | Details <div style="width:290px"></div>                                                                                                                                                                                                                                                                        |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| vlocity_tmf\_\_ActionName\_\_c                    | **Type**<br>picklist<br><br>**Properties**<br>Create, Filter, Group, Nillable, Restricted picklist, Sort, Update<br><br>**Description**<br>The name of the action performed by the event in the target system. For example, to create or update a product.<br><br>Possible values are:<br>• Create<br>• Update |
| vlocity_tmf\_\_ErrorInformation\_\_c              | **Type**<br>textarea<br><br>**Properties**<br>Create, Nillable, Update<br><br>**Description**<br>The error log about the failed action.                                                                                                                                                                        |
| vlocity_tmf\_\_Product\_\_c                       | **Type**<br>reference<br><br>**Properties**<br>Create, Filter, Group, Nillable, Sort, Update<br><br>**Description**<br>The product that's associated with the event.<br>This field is a relationship field.<br><br>**Relationship Name**<br>vlocity_tmf**Product**r<br><br>**Refers To**<br>Product2           |
| vlocity_tmf\_\_SourceSystemEventDateTime\_\_c     | **Type**<br>dateTime<br><br>**Properties**<br>Create, Filter, Nillable, Sort, Update<br><br>**Description**<br>The date and time of the action that's performed on the source system for the product.                                                                                                          |
| vlocity_tmf\_\_Status\_\_c                        | **Type**<br>picklist<br><br>**Properties**<br>Create, Filter, Group, Nillable, Restricted picklist, Sort, Update<br><br>**Description**<br>Specifies the status of the event.<br>Possible values are:<br><br>• Failed<br><br>• Pending<br><br>• Success                                                        |
| vlocity_tmf\_\_TargetSystemEventDateTime\_\_c     | **Type**<br>dateTime<br><br>**Properties**<br>Create, Filter, Nillable, Sort, Update<br><br>**Description**<br>The date and time of the action that's performed on the target system for the product.                                                                                                          |
| vlocity_tmf\_\_TargetSystemName\_\_c              | **Type**<br>string<br><br>**Properties**<br>Create, Filter, Group, idLookup, Nillable, Sort, Update<br><br>**Description**<br>The name of the target system where the action is performed.                                                                                                                     |
| vlocity_tmf\_\_TargetSystemProductIdentifier\_\_c | **Type**<br>string<br><br>**Properties**<br>Create, Filter, Group, idLookup, Nillable, Sort, Update<br><br>**Description**<br>The identifier of the product in the target system where the action is performed.                                                                                                |
