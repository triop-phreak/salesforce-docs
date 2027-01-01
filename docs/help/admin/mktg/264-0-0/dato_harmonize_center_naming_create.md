---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82e6b3590169291836df7c02dc1737b1310e5d735dfad2053cbdbe36574d8ee5
title: Create a Naming Convention Pattern
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_center_naming_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_naming_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bac90ab1b33750bb1a3cfe5e9f641b07070898488e87b8ed1f49e9cddd8f6dd9
description: Create a naming convention pattern to deconstruct your dimension, which is in a naming convention form, and create harmonized dimensions for each segment of your naming convention. A harmonized dimension acts like any regular calculated dimension and can be used in the platform, for example in reports.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Naming Convention Pattern

Create a naming convention pattern to deconstruct your dimension, which is in a naming convention form, and create harmonized dimensions for each segment of your naming convention. A harmonized dimension acts like any regular calculated dimension and can be used in the platform, for example in reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56340e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56340e38 ">To create naming convention patterns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56340e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Harmonization Center**, and then **Patterns**.
2. Click **Add New**.
3. Define the general details:
    1. Enter a descriptive name so you can easily identify the pattern later.
    2. Select the **Source Dimension** that holds the pattern you want to deconstruct.
    3. To filter by a certain data source or data stream, click **Add Filter**.
    4. Select **List** to include current data streams.
    5. Select **Contains** to include future data streams.
    6. Select the structure that best suits your naming convention, or select **Manual Setup** to manually create a naming structure from scratch. Then, enter the number of positions and delimiters.
    7. Click **Apply**.
4. Construct your pattern.
    
    ![Construct patterns panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_patterns.png)
    
    1. Marketing Cloud Intelligence breaks down the original values of the source dimension according to the naming structure (1).
    2. Navigate to each position and type in the name of the new harmonized dimension or select one from the dropdown (2).
    3. The **Extract** toggle is turned on by default. A harmonized dimension is created for each position after the pattern is created. If you don’t need harmonized dimensions, for example for a serial number, then turn off the toggle (3).
    4. To change the delimiter, enter the required delimiter (4).
    5. Click **Add Position** and continue selecting the dimensions (5). For example, if your naming convention contains an additional position.
    6. **Structure Compliant** is on by default. Extractions occur for dimension values that adhere to this pattern's exact structure. For example, dimensions that have the same number of positions as the dimension that you’re creating this pattern for (6). This toggle has different results depending on the pattern type. For more detailed information, see [Multi Delimiter Patterns and Structure Compliance](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_multidelimiter.htm&release=264.0.0&type=5 "A multi-delimiter pattern contains different types of delimiters in a pattern, such as an underscore, colon, and comma. Structure compliance determines how and when extractions take place. With a single delimiter pattern, an extraction occurs only for dimension values that adhere to the pattern’s exact structure. For example, dimensions that have the same number of positions as the dimension that you’re currently creating this pattern for. When working with multi-delimiter patterns, the logic is different.").
5. Click **Done**.
    
    New harmonized dimensions are created according to how you defined the extraction when creating harmonized dimensions. For example, if we look at this naming convention: Product\_TargetAudience\_Offer\_PlacementType\_CreativeType.
    
    When breaking it down, you get 5 positions, where each position produces a harmonized dimension. In this image, the naming convention pattern produced 5 different harmonized dimensions: Product, Target Audience, Offer, Placement Type, and Creative Type.
    
    ![harmonize naming convention pattern example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_example.png)