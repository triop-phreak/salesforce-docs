---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f9b885f923fc8a79a70cab035c55ad72dcb2a822533646739192545da3e96a
title: Generate Media Names with the Media Naming Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_media_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_media_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be6a2f1bedaf67257f12b52c98430fe18aef5abfadc7c0b80c4f266d5935d01c
description: Create consistent campaign, placement, and creative names that match your naming conventions using the Media Naming Builder. Instead of manually generating names using other third party tools, add hundreds of names instantly based on your naming convention patterns and avoid data discrepancies.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Generate Media Names with the Media Naming Builder

Create consistent campaign, placement, and creative names that match your naming conventions using the Media Naming Builder. Instead of manually generating names using other third party tools, add hundreds of names instantly based on your naming convention patterns and avoid data discrepancies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89332e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89332e38 ">To install the media naming builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89332e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

You can also install the Media Naming Builder via the Marketplace as an app. For more information, see [Media Naming Builder App](https://help.salesforce.com/s/articleView?id=mktg.dato_market_media_name_builder.htm&release=264.0.0&type=5 "Create consistent campaign, placement, and creative names that match your naming conventions using the Media Naming Builder app. Instead of manually generating names with other third-party tools, add hundreds of names instantly based on your naming convention patterns and avoid data discrepancies.").

Requirements

Before installing the Media Naming Builder, create patterns. See [Create a Naming Convention Pattern](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_naming_create.htm&release=264.0.0&type=5 "Create a naming convention pattern to deconstruct your dimension, which is in a naming convention form, and create harmonized dimensions for each segment of your naming convention. A harmonized dimension acts like any regular calculated dimension and can be used in the platform, for example in reports.").

1. On the Connect & Mix tab, select **Harmonization Center**.
2. To install the Media Naming Builder, roll over a pattern and click the **Media Naming Builder** icon.
    
    ![media\_name\_builder\_icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_media_builder.png)
    
    The Media Naming Builder installs and is ready for use.
3. Enter the required values, and build your media name. If a validation file was used when creating the pattern, select the values from the dropdown list. If not, manually enter the values.
4. Click **Add Combinations**.
    
    A list of all the combinations appears on the right-hand side. One group is created for all the combinations.
    
    ![media\_builder\_grops](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_media_builder_group.png)
5. Add more combinations as needed.
    
    If you add another combination it appears as a new group under the first one.
6. After you’re done building names, click **Export**.
    
    An Excel file of your names is created. Use caution when changing the names in the Excel file, because your changes can affect your patterns.