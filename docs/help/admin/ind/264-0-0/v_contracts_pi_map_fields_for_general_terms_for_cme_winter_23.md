---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3f254b21bb9af6d369a8b55db3abe5028a68d4dcaa56955a8649ad8bd0edd39
title: Map Fields for General Terms for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_pi_map_fields_for_general_terms_for_cme_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_pi_map_fields_for_general_terms_for_cme_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af3f9aa5cabb6c7f0727f211f017486160d2124ea780b3b6daa40a360a784387
description: Use the field mapper to set up fields for general terms.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields for General Terms for CME Winter '23 and Later Releases

Use the field mapper to set up fields for general terms.

1. Using the App Launcher, open **Field Mapper**.
2. For the Source Object, select **Product<Product2>**.
3. For the Destination Object, select **Contract Term<vlocity\_cmt\_\_ContractTerm\_\_c>**.
4. Click **Load Settings**.
5. Click **Add**, then click **Select**.
6. From the **Field Selection** list, select **Product ID<Id>**, then click **Save**.
7. From the list to the right of the Id field, select **Term Spec<vlocity\_cmt\_\_TermSpecProduct2Id\_\_c>**.
8. Repeat the previous three steps to map the following fields:
    1. Map **Product Name<Name>** to **Term Name<Name>**.
    2. Map **Attribute Default Values<vlocity\_cmt\_\_AttributeDefaultValues\_\_c>** to **Attribute Selected Values<vlocity\_cmt\_\_AttributedSelectedValues\_\_c>**.
9. Click **Save**.
10. Change the Destination Object to **Contract Type Term<vlocity\_cmt\_\_ContractTypeTerm\_\_c>**. Repeat steps 4–9.