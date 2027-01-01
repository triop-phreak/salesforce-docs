---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc76bf7bc0e161b2dfc09c7f05d31f8f3c4ab4c80d7b8e781269cb10e5ad75b3
title: Map Fields for General Terms for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_map_fields_for_general_terms_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_map_fields_for_general_terms_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d56889879307fc7a9bae1a8fa3703fc3fb174e5e12cb123320821b9a786d26cd
description: Use the field mapper to set up fields for general terms.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Map Fields for General Terms for CME Spring '22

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