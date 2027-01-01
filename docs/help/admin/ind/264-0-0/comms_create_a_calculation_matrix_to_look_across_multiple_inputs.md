---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccb02858a07a02981ecb7a8da442f9f9cc426ca902d1079e5feb9c863e8b94a9
title: Create a Calculation Matrix to Look Across Multiple Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_calculation_matrix_to_look_across_multiple_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_calculation_matrix_to_look_across_multiple_inputs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b33997b3650e04eee1452ecf98a786b7307b647554941cfe90615d1d7c2ac56d
description: Use a calculation matrix to perform a lookup across multiple inputs and return the corresponding output. In calculation matrices, headers are inputs or outputs—at least one output must be defined. Input column data types must exactly match the incoming data types or the lookup won’t work. Input rows must be unique and resolve to a single output.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Calculation Matrix to Look Across Multiple Inputs

Use a calculation matrix to perform a lookup across multiple inputs and return the corresponding output. In calculation matrices, headers are inputs or outputs—at least one output must be defined. Input column data types must exactly match the incoming data types or the lookup won’t work. Input rows must be unique and resolve to a single output.

You can use a calculation matrix in a pricing matrix as well. For more information about pricing matrices, see [Setting Up Pricing Matrices Using the PricingRulesImplementation](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_pricing_matrices_using_the_pricingrulesimplementation.htm&release=264.0.0&type=5 "This topic is for deployments using the PricingRulesImplementation and/or ​Salesforce Industries Communications, Media, and Energy Releases 15 and earlier.").

In the example used in this procedure, the Life Insurance Pricing Matrix takes the ZIP code, Age, and Smoker input to calculate a life insurance rate.

![Pricing Matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_lifeinsurancepricingmatrix.png)

1. On the **Vlocity Calculation Matrices** tab, click **New**.
2. In the **Calculation Matrix Name** box, enter the name for the calculation matrix.For example, Life Insurance Pricing Matrix.
3. Click **Save**.
4. On the Vlocity Calculation Matrix page, scroll down to the Vlocity Calculation Matrix Versions list.
5. Click the matrix version name.
6. In the **Table** section, click **Add Header**.
7. Enter the following information:
    
    - **Name** is the column header name.
    - **Header Type** defines the column mapping. Select **Input** if the column obtains data for the calculation. Select **Output** if the column returns data from the calculation.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        Input column names must match the Omnistudio Data Mapper input bundle names.
    
    - **Data Type** specifies the type of data stored in the column—**Text**, **Number**, **Currency**, **Percent**, **Boolean**, **Number Range**, **Text Range**.
    - **Matrix Display Order** defines the column number, or sequence.
    
    ![Add Header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_calculationmatrix_table.png)
8. Repeat steps 7 and 8 to define all of the columns.
    
    ![Table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_calculationmatrix_table_currency.png)
9. Click **Save Data**.
    
    Now, you enter the data into the matrix.
10. Click **Edit Data**.
11. In each box, enter the appropriate data.
    
    ![Edit Data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_calculationmatrix_zipcode.png)
12. When you are finished, click **Save Data**.

In the image below, the fields circled in green are input fields. The field in blue is an output field.

**Life Insurance Matrix**

![Life Insurance Matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_lifeinsurancematrix.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

Starting in the CME Summer '18 release, the following limits are supported:

- Input and output rows: 12,752 total characters (max)
- Columns: Approximately 500 (max) depending on amount of data in columns.
- Rows displayed: 2000 (max)