---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7224842f31999f06d911bbeae5ab78f97aae2494618ce8e3d82ebaf1502b2fef
title: Map Fields for General Terms for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_map_fields_for_general_terms_for_cme_winter__22_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_map_fields_for_general_terms_for_cme_winter__22_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee49190e58a5ad9cf0ad10267deec78b7ec4c0df5144f04d13a78702ff0dbb09
description: Use the field mapper to set up fields for general terms.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Map Fields for General Terms for CME Winter '22

Use the field mapper to set up fields for general terms.

1. Using the App launcher, open **Field Mapper**.
2. For the Source Object, select **Product<Product2>**.
3. For the Destination Object, select **Contract Term<vlocity\_cmt\_\_ContractTerm\_\_c>**.
4. Click **Load Settings**.
5. Click **Add**, then click **Select**.
6. From the **Field Selection** list, select **Product ID<Id>**, then click **Save**.
7. From the list to the right of the Id field, select **Term Spec<vlocity\_cmt\_\_TermSpecProduct2Id\_\_c>**.
8. Repeat the previous three steps to map the following fields:
    
    - Map **Product Name<Name>** to **Term Name<Name>**
    - Map **Attribute Default Values<vlocity\_cmt\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_cmt\_\_AttributedSelectedValues\_\_c>**
9. Click **Save**.
10. Change the Destination Object to **Contract Type Term<vlocity\_cmt\_\_ContractTypeTerm\_\_c>**. Repeat steps 4–9.