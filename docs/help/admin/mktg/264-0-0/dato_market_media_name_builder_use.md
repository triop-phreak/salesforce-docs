---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46dc71339af8fb8caa970547c4cd4653d6bffedbf8661167b221a192e5a3279e
title: Use the Media Naming Builder App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_media_name_builder_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_media_name_builder_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1ec5eb05d73e0c8981491c94c9fe66fd41b7d8273ff73f038414b59d6924df
description: After the Media Naming Builder app installs, you can use it to create hundreds of names based on naming convention patterns.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use the Media Naming Builder App

After the Media Naming Builder app installs, you can use it to create hundreds of names based on naming convention patterns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33624e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33624e38 ">To view installed Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33624e38 ">Admin, Power User, and Viewer</td>

          </tr>
        </tbody>
      </table>

You must have a naming convention pattern in your workspace in order to use this app. If you uploaded a validation file when creating your pattern you can choose from a list of values when creating your names. For more information, see [Create a Naming Convention Pattern](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_center_naming_create.htm&release=264.0.0&type=5 "Create a naming convention pattern to deconstruct your dimension, which is in a naming convention form, and create harmonized dimensions for each segment of your naming convention. A harmonized dimension acts like any regular calculated dimension and can be used in the platform, for example in reports.").

1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **Media Naming Builder** app.
3. To create media names, select the values from the dropdown list or manually enter the values.
4. Click **Add Combinations**.
    
    A list of all the combinations appears on the right-hand side. One group is created for all the combinations.
    
    ![media\_name\_group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_media_builder_group.png)
5. Add more combinations as needed.
    
    If you add another combination it appears as a new group under the first one.
6. After you’re done building names, click **Export**.
    
    An Excel file of your names is created. Use caution when changing the names in the Excel file, because your changes can affect your patterns.