---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18e723673a19e2bdca3eacde80890fd58c18b1d0c86e5df0be383d3e44822e91
title: Map Fields for General Terms for HINS Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_fields_for_general_terms_for_hins_summer22_357641.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_hins_summer22_357641.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50e009bfb3382f8c987c31545e877a921ae0046ae84190ba995b0b8657d337d3
description: To select general terms in contracts, you must set up the field mapping.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for HINS Summer '22

To select general terms in contracts, you must set up the field mapping.

1. Using the App Launcher, open the **Field Mapper** tab.
2. Click **Load Settings**.
3. For the Source Object, select **Product<Product2>**.
4. For the Destination Object, select **Contract Term<vlocity\_ins\_\_ContractTerm\_\_c>**.
5. Click **Load Settings**.
6. Click **Add**, then click **Select**.
7. From the **Field Selection** list, select **Product ID<Id>**, then click **Save**.
8. From the list to the right of the Id field, select **Term Spec<vlocity\_ins\_\_TermSpecProduct2Id\_\_c>**.
9. Repeat the previous three steps to map the following fields:
    
    - Map **Product Name<Name>** to **Term Name<Name>**
    - Map **Attribute Default Values<vlocity\_ins\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_ins\_\_AttributedSelectedValues\_\_c>**
10. Click **Save**.
11. Change the Destination Object to **Contract Type Term<vlocity\_ins\_\_ContractTypeTerm\_\_c>**. Repeat steps 5–10.