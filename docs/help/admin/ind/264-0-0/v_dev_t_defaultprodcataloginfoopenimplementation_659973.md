---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6191d46c060b8644695c097a5dd8fb37abd615fa04f8782174b4d15a204e4c0
title: DefaultProdCatalogInfoOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultprodcataloginfoopenimplementation_659973.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultprodcataloginfoopenimplementation_659973.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10bea4ad710c5ac862b6f350eda7ed7ca40bf2a39df78e7742ebfa7bb0477721
description: This default implementation gets the catalog hierarchy JSON data that is stored in the Product2 table in field Product2.CategoryData__c. You can change this to get catalog data from another cache if necessary.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultProdCatalogInfoOpenImplementation

This default implementation gets the catalog hierarchy JSON data that is stored in the Product2 table in field Product2.CategoryData\_\_c. You can change this to get catalog data from another cache if necessary.

The getCatalogInfoForProduct method returns the catalog hierarchy information for a given price book entry.

**Interface**

ProdCatalogInfoOpenInterfaceProdCatalogInfoOpenInterface

**Sample Code**

See ProdCatalogInfoOpenInterfaceProdCatalogInfoOpenInterface.

**Related Implementations**

None