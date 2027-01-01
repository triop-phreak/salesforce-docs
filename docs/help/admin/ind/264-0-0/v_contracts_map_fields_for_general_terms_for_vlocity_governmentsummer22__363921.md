---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 987119f38f0b880f290e6b61999e491fbf4efce76263a2daf6a7e0e978a92a30
title: Map Fields for General Terms for Vlocity Government Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_fields_for_general_terms_for_vlocity_governmentsummer22__363921.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_vlocity_governmentsummer22__363921.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb9c73ae1e552fb42882cab43263d0e713ecf8cf7c64246a3dde94d5c80d0e29
description: To select general terms in contracts, you must set up the field mapping.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for Vlocity Government Summer '22

To select general terms in contracts, you must set up the field mapping.

1. From the App Launcher, open the Field Mapper tab.
2. Click **Load Settings**.
3. For the Source Object, select **Product<Product2>**.
4. For the Destination Object, select **Contract Term<vlocity\_ps\_\_ContractTerm\_\_c>**.
5. Click **Load Settings**.
6. Click **Add**, then click **Select**.
7. From the **Field Selection** list, select **Product ID<Id>**, then click **Save**.
8. From the list to the right of the Id field, select **Term Spec<vlocity\_ps\_\_TermSpecProduct2Id\_\_c>**.
9. Repeat the previous three steps to map the following fields:
    
    - Map **Product Name<Name>** to **Term Name<Name>**
    - Map **Attribute Default Values<vlocity\_ins\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_ins\_\_AttributedSelectedValues\_\_c>**
10. Click **Save**.
11. Change the Destination Object to **Contract Type Term<vlocity\_ps\_\_ContractTypeTerm\_\_c>**. Repeat steps 5–10.