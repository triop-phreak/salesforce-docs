---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12958efc9f60bf1c0edec812b9933efc4673fe7526a016f0ed4441ebe74a5ad4
title: Map Fields for General Terms for CME Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_fields_for_general_terms_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2edb0b989ba821a6d6ed4527b1b92ece29675e360b3f66a338ee5b1377ace72a
description: Use the field mapper to set up fields for general terms.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for CME Summer '22

Use the field mapper to set up fields for general terms.

1. Using the App launcher, open **Field Mapper**.
2. Click **Load Settings**.
3. For the Source Object, select **Product<Product2>**.
4. For the Destination Object, select **Contract Term<vlocity\_cmt\_\_ContractTerm\_\_c>**.
5. Click **Load Settings**.
6. Click **Add**, then click **Select**.
7. From the **Field Selection** list, select **Product ID<Id>**, then click **Save**.
8. From the list to the right of the Id field, select **Term Spec<vlocity\_cmt\_\_TermSpecProduct2Id\_\_c>**.
9. Repeat the previous three steps to map the following fields:
    
    - Map **Product Name<Name>** to **Term Name<Name>**
    - Map **Attribute Default Values<vlocity\_cmt\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_cmt\_\_AttributedSelectedValues\_\_c>**
10. Click **Save**.
11. Change the Destination Object to **Contract Type Term<vlocity\_cmt\_\_ContractTypeTerm\_\_c>**. Repeat steps 5–9.