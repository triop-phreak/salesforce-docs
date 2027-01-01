---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc2de01f58756791688f2f5e5879e2c9fa4f67aeeb18cabf64d8aafbf2eb57a8
title: Map Fields for General Terms for Vlocity Government Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_map_fields_for_general_terms_for_vlocity_government_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_map_fields_for_general_terms_for_vlocity_government_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45d0f4739d3802b49121f5dcab8f6193742447e581bfc6cf634bbc0741968475
description: To select general terms in contracts, you must set up the field mapping.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for Vlocity Government Winter '23 and Later Releases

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
    1. Map **Product Name<Name>** to **Term Name<Name>**
    2. Map **Attribute Default Values<vlocity\_ps\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_ps\_\_AttributedSelectedValues\_\_c>**
10. Click **Save**.
11. Change the Destination Object to **Contract Type Term<vlocity\_ps\_\_ContractTypeTerm\_\_c>**. Repeat steps 5–10.