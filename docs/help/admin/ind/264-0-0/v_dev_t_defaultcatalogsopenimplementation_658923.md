---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ade0cbbf8514c6bda62ec07ac9af92f530db47070e37efa5cdc6b160c6586830
title: DefaultCatalogsOpenImplementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_defaultcatalogsopenimplementation_658923.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_defaultcatalogsopenimplementation_658923.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 969b7cb5f955f3b58306c861ccf2fdd82e5a351417c626566823c1f1e58ac36a
description: DefaultCatalogsOpenImplementation currently has one method—getChildCatalogIds—that gets all the child catalog IDs of a parent catalog ID. This default implementation gets all child catalogs that have a Catalogrelatonship__c with the given parent catalog. You may want to modify the set of child catalogs that is returned, such as filtering out catalogs with zero products, or filtering based on other variables.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# DefaultCatalogsOpenImplementation

DefaultCatalogsOpenImplementation currently has one method—getChildCatalogIds—that gets all the child catalog IDs of a parent catalog ID. This default implementation gets all child catalogs that have a Catalogrelatonship\_\_c with the given parent catalog. You may want to modify the set of child catalogs that is returned, such as filtering out catalogs with zero products, or filtering based on other variables.

**Interface**

CatalogsOpenInterfaceCatalogsOpenInterface

**Sample Code**

See CatalogsOpenInterfaceCatalogsOpenInterface.

**Related Implementations**

None