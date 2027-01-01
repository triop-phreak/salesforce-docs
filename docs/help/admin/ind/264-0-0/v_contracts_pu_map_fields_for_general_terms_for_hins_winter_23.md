---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4f65b1eb4fa2cae4be414b168cc680d28f0fa1195cfadbbfcfe744551bdca76
title: Map Fields for General Terms for HINS Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pu_map_fields_for_general_terms_for_hins_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pu_map_fields_for_general_terms_for_hins_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cdff85b13b69c0a1a9067bfada16dc93bb29bfee5f32527f8195231b2339737
description: To select general terms in contracts, you must set up the field mapping.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for HINS Winter '23 and Later Releases

To select general terms in contracts, you must set up the field mapping.

1. Using the App Launcher, open the **Field Mapper** tab.
2. For the Source Object, select **Product<Product2>**.
3. For the Destination Object, select **Contract Term<vlocity\_ins\_\_ContractTerm\_\_c>**.
4. Click **Load Settings**.
5. Click **Add**, then click **Select**.
6. From the **Field Selection** list, select **Product ID<Id>**, then click **Save**.
7. From the list to the right of the Id field, select **Term Spec<vlocity\_ins\_\_TermSpecProduct2Id\_\_c>**.
8. Repeat the previous three steps to map the following fields:
    1. Map **Product Name<Name>** to **Term Name<Name>**
    2. Map **Attribute Default Values<vlocity\_ins\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_ins\_\_AttributedSelectedValues\_\_c>**
9. Click **Save**.
10. Change the Destination Object to **Contract Type Term<vlocity\_ins\_\_ContractTypeTerm\_\_c>**. Repeat steps 4–9.