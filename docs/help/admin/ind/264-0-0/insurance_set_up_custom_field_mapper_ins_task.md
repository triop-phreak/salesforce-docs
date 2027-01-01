---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eec5eb600c55fda9b774ab80a8c702c74deb21c8a786cb44fe1d833ecbc8af0
title: Set Up Custom Field Mapper for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_custom_field_mapper_ins_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_custom_field_mapper_ins_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebc53271f92544bf108d62ca1e1b280c734cdb2a97f6cd085549ecf483caab80
description: To get Quote Line Items to display correctly, download the CustomFieldMap file from Static Resources, then install it as a DataPack.
products:
  - Insurance
release: "264"
---
# Set Up Custom Field Mapper for Insurance

To get Quote Line Items to display correctly, download the CustomFieldMap file from Static Resources, then install it as a DataPack.

1. To get the mappings used by Insurance objects and fields, download and install the CustomFieldMap file.
    1. From Setup, in the Quick Find box, enter Static Resources and then select **Static Resources**.
    2. Click **DP\_CUSTOM\_CustomFieldMap**.
    3. Right-click **View File** and select **Save Link As**.
    4. Add .JSON as an extension to the end of the filename suggested. Browse to a place on your local computer where you can find the file again easily, and then click **Save**.
    5. Back in your org, from the App Launcher, find and select **OmniStudio DataPacks**.
    6. Click the **Installed** tab.
    7. Click **Import From**, and then select **From File**.
    8. Click **Browse**, then navigate to the DP\_CUSTOM\_CustomFieldMap.JSON file on your local computer.
    9. Click **Open**, and then click **Next**.
    10. In the **Select Items to Import** window, make sure all the items are selected, and then click **Next**.
    11. Click **Next** again. When the import is complete, click **Done**.
2. Verify the custom field mappings for the Quote Line Item object.
    1. From the App Launcher, find and select **Field Mapper**.
    2. In **Source Object**, select **Product<Product2>**.
    3. In **Destination Object**, select **Quote Line Item<QuoteLineItem>**.
    4. Click **Load Settings**.
    5. Verify the mapped fields listed in the **Fields Map**.
3. Verify and add to the mapping of other fields.
    1. From the App Launcher, find and select **Field Mapper**.
    2. From the **Source Object** dropdown menu, select a **Source Object** listed in the table below.
    3. From the **Destination Object** dropdown menu, select the corresponding **Destination Object** listed in the table.
    4. Click **Load Settings**.
    5. Verify the mapped fields listed in the **Fields Map**, and add other custom field mappings as needed.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d413324e285">
                      <p style="margin-bottom:0;">Source Object</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d413324e291">
                      <p style="margin-bottom:0;">Destination Object</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e285 ">
                      <p style="margin-bottom:0;">Product&lt;Product2&gt;</p>
                    </td>

                    <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e291 ">
                      <p style="margin-bottom:0;">Quote Line Item&lt;QuoteLineItem&gt;</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e285 ">
                      <p style="margin-bottom:0;">Contract&lt;Contract&gt;</p>
                    </td>

                    <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e291 ">
                      <p style="margin-bottom:0;">Quote&lt;Quote&gt;</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e285 ">
                      <p style="margin-bottom:0;">Census Member&lt;GroupCensusMember__c&gt;</p>
                    </td>

                    <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e291 ">
                      <p style="margin-bottom:0;">Contact&lt;Contact&gt;</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e285 ">
                      <p style="margin-bottom:0;">Quote&lt;Quote&gt;</p>
                    </td>

                    <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e291 ">
                      <p style="margin-bottom:0;">Asset&lt;Asset&gt;</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Source Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e285 ">
                      <p style="margin-bottom:0;">Asset&lt;Asset&gt;</p>
                    </td>

                    <td data-label="Destination Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d413324e291 ">
                      <p style="margin-bottom:0;">Quote&lt;Quote&gt;</p>
                    </td>

                  </tr>
                </tbody>
              </table>