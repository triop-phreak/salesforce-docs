---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a581aa7aab50078171a251592ec6a54cf150fb60784344e2d70efffbe6fed2c
title: Data Spaces and the Guided Transfer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_data_spaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_data_spaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f33d4e569d6d546ce76ad8c8dc6ab0122520fc77cab98e9139414240736f803
description: During a guided transfer, you choose the Data 360 data space that stores your Marketing Cloud Personalization dataset’s records. The default data space uses shared Data 360 objects, and other data spaces use prefixed objects that are isolated from each other.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Data Spaces and the Guided Transfer

During a guided transfer, you choose the Data 360 data space that stores your Marketing Cloud Personalization dataset’s records. The default data space uses shared Data 360 objects, and other data spaces use prefixed objects that are isolated from each other.

 
| Data Space | Objects and Naming |
| --- | --- |
| Default data space | The deployment uses the standard shared Data 360 objects, such as `ssot__Individual__dlm`, and doesn’t add a prefix to object names. |
| Other data spaces | The deployment adds the data space prefix to the objects it creates. For example, in a data space with the prefix `bbb`, the deployment creates `bbb_Individual__dlm`. Objects in a non-default data space are isolated from objects in every other data space. |

If you connect more than one Marketing Cloud Personalization dataset to the same org, deploy each dataset into its own data space to keep their data models separate.

To deploy into a data space other than the default, create the data space in Data 360 before you start.

#### See Also

- [_Salesforce Help:_ Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US)