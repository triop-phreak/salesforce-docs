---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c495f2d6d291201b71f8d6cbc9629c0d7acbf7b0c933dc0af5a3cb387aa8b6a7
title: Map Fields for General Terms for Vlocity Government Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_fields_for_general_terms_for_vlocity_governmentspring22__364166.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_for_general_terms_for_vlocity_governmentspring22__364166.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f7c6ecb59bc73f9d6248b2f50bff412bb027465fa61bef14bcc17221769cc23
description: To select general terms in contracts, you must set up the field mapping.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for Vlocity Government Spring '22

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
11. Change the Destination Object to **Contract Type Term<vlocity\_ps\_\_ContractTypeTerm\_\_c>**. Repeat steps 5–9.