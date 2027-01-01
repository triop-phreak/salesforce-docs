---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2a49ed4e1874e2135cef98efc5a23e78069b53aed1b231dac4c424470a2ac52
title: Create a Pricing Matrix Omnistudio Data Mapper of Type Load (JSON)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_matrix_dataraptor_of_type_load_json_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_of_type_load_json_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a32091b8e3b8c3c590279f1f3e10cb138c3267c4c21f6a205e798394e74e2a4
description: The second step in creating a pricing matrix is creating a Data Mapper of type Load(JSON). The Data Mapper uses generated values from the calculation procedure and puts it into the order item or other object. The example in this topic uses the OneTimeTotal field with the nonrecurring charge value on the line item object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Matrix Omnistudio Data Mapper of Type Load (JSON)

The second step in creating a pricing matrix is creating a Data Mapper of type Load(JSON). The Data Mapper uses generated values from the calculation procedure and puts it into the order item or other object. The example in this topic uses the OneTimeTotal field with the nonrecurring charge value on the line item object.

Before You Begin

[Create a Pricing Matrix Omnistudio Data Mapper Extract (JSON)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_extract__json_.htm&release=264.0.0&type=5 "To create a pricing matrix, first create a Data Mapper of type Extract (JSON).")

In the JSON input structure, ID is equal to the extract object ID and Unit Price, also known as the calculated price, is equal to the result output in the calculation procedure.

Including the effective one time total field reflects the price in the summary header.

1. From the Vlocity Data Mapper tab, click **New**.
2. In the **Interface Name** box, enter SaveCalculationResult.
3. From the **Interface Type** list, select **Load(JSON)**.
4. In the **JSON** field enter the following:
    
    ```
    {
    "ID": null,
    "UnitPrice": null
    }
    ```
    
    In the Data Mappings table, ID and UnitPrice appear.
5. From the **Creation Sequence** list, select one of the following items:
    
    - **OrderItem**
    - **OpportunityLineItem**
    - **QuoteLineItem**
6. In the Data Mappings table, select **ID**.
7. From the **Domain Object** list, select the object you added in step 5.
8. From the **Domain Object Field** list, select **Id**.
9. In the Data Mappings table, select **Unit Price**.
10. From the **Domain Object** list, select the object you added in step 5.
11. From the **Domain Object Field** list, select the one time total field, for example **vlocity\_cmt\_\_OneTimeTotal\_\_c**.
12. In the Data Mappings table, click **New Mapping**.
13. From the **Mapping Detail** list, select **UnitPrice**.
14. From the **Domain Object** list, select the object you added in step 5.
15. From the **Domain Object Field** list, select the effective one time total field, for example, **vlocity\_cmt\_\_EffectiveOneTimeTotal\_\_c**.

After you are done creating the Data Mapper of type Load (JSON), create a calculation matrix.

![Calculation Matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_dataraptor_loadjson_pricingmatrix.jpg)