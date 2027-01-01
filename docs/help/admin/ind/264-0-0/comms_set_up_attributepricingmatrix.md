---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c5f6dfb13d7bf6c3cb94e820cd5e93d4fdc80698e92412b94eda676d49bcf4
title: Set Up AttributePricingMatrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_attributepricingmatrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attributepricingmatrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 518c175fad85d63e7ec3c8a02f7c4244d10bd78cfba7f694bc46dcf268d52d38
description: The AttributePricingMatrix enables you to implement standard attribute-based pricing. This calculation matrix is pre-configured with the column headers that define the source products, the product attributes, the MRC, the NRC, and the usage prices.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up AttributePricingMatrix

The AttributePricingMatrix enables you to implement standard attribute-based pricing. This calculation matrix is pre-configured with the column headers that define the source products, the product attributes, the MRC, the NRC, and the usage prices.

The **AttributePricingMatrix** calculation matrix is part of the Attribute/Volume-Based Pricing DataPack from the Vlocity Process Library.

Before deploying the calculation matrix, you must populate it with data as described below. You can enter data manually using the user interface or import a comma-separated values (CSV) file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

If you are using Energy & Utilities Cloud, see

1. Navigate to the Vlocity Calculation Matrices tab, and find the **AttributePricingMatrix** calculation matrix that you installed from the dataPack.
2. Click **AttributePricingMatrix**.
3. Scroll to the **Vlocity Calculation Matrix Versions** related list at the bottom of the page.
4. Click **AttributePricingMatrix v1**.
5. In **Vlocity Calculation Matrix Version Detail**, click **Create New Version**.
6. Expand the **Table** related list.
7. Enter your data using the user interface in the **Enter New Data for Inputs** section, or, if you want to import a comma-separated values (CSV) file, click **Upload CSV**. When the Upload CSV window opens, click **Choose File**. Select the required file, click **Open**, then click **Upload**.
    
    ![Attribute Pricing Matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/lex_attributepricingmatrixv2.png)
    
    To include the usage pricing components in AttributePricingMatrix, you must set up Unit Price (UP) and Unit of Measurement (UOM) as headers in the pricing matrix.
8. To add the Unit Price component to the calculation matrix:
    1. Enter a **Name** for the header, for example, UP.
    2. For Header Type, select **Output** from the drop-down list.
    3. For Data Type, select **Currency** from the drop-down list.
    4. Enter a number for **Matrix Display Order**, for example, 7.
9. To add the Unit of Measurement component to the calculation matrix:
    1. Enter a **Name** for the header, for example, UOM.
    2. For Header Type, select **Output** from the drop-down list.
    3. For Data Type, select **Text** from the drop-down list.
    4. Enter a number for **Matrix Display Order**, for example, 8.
10. Click **Save Data**.
11. At the top of the page in the **Vlocity Calculation Matrix version Detail,** click **Edit**.
12. In the **Priority** box, enter 10 or a value greater than the priority on the v1 matrix that is included in the dataPack.
13. In the **Priority** box, enter 10 or a value greater than the priority on the v1 matrix that is included in the DataPack.
14. Click the checkbox next to **Enabled**.
15. Click **Save**.
16. [Reviewing the Calculation Procedures for Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_calculation_procedures_for_attribute_based_pricing.htm&release=264.0.0&type=5 "To speed your deployment, ​Salesforce Industries Communications, Media, and Energy provides preconfigured calculation procedures and matrices for attribute-based pricing.").