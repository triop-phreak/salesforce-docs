---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cc595a4aa0b1b0d24f4859d352390172abd495386d1c350b4fe075aa516feb5
title: Map Custom Fields to Use During Gift Entry in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_map_custom_fields_to_use_during_gift_entry.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_map_custom_fields_to_use_during_gift_entry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7f3d31cb7b19b997a3f2c74d0e3ea012be2edaaa73b68e617a56196321568bf
description: Track and report on gift data by adding custom fields to the Gift Entry page. Capture additional information about gifts, such as a donor’s preferred communication method and the purpose of the gift.
products:
  - Education Cloud
release: "264"
---
# Map Custom Fields to Use During Gift Entry in Education

Track and report on gift data by adding custom fields to the Gift Entry page. Capture additional information about gifts, such as a donor’s preferred communication method and the purpose of the gift.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45061e42">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d45061e42 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d45061e42 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45061e90">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45061e93">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45061e90 ">To map custom fields:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d45061e93 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full
                  Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Before mapping fields, create up to 20 custom fields on the Gift Entry object. If you use the Gift Entry Grid, you can map up to 50 fields instead.

Custom field mapping excludes fields that are already populated during gift entry, such as Original Amount and Address.

1. From Setup, in the Quick Find box, enter Fundraising, and then under Fundraising Settings, select **Gift Entry**.
2. Click **Add Source Field**.
    
    The Select Source Fields page shows the custom fields available for selection. The page is empty if the Gift Entry object has no custom fields. If newly added custom fields don’t appear, wait 15 minutes or log out and log back in.
3. Select the fields that you want to use during gift entry, and click **Next**.
    
    Select fields that field properties don’t mark as required.
    
    The Source Field column in the Field Mapping table shows the selected custom fields.
4. Select the destination object that you want to map the source field value to.
5. Select a destination field with the same data type as the source field.
    
    Available types:
    
    - Checkbox
    - Currency
    - Date
    - Email
    - Number
    - Percent
    - Phone
    - Single Pick List
    - Text
    - Text Area
    - URL
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Two different field mappings can't use the same destination field. You can't map a source field more than once. Each mapping must use unique destination and source fields.
6. To set the order in which the fields appear during gift entry, use the arrows in the Order column.
7. To see the mapped fields on the Gift Entry setup page, save your work and refresh Salesforce.
    
    The Manage Gift Entries flow adds the mapped fields to the Additional Fields section on the gift entry form.

You can change the field mappings at any time on the Gift Entry setup page.

- Change the destination object and field mapped to the source field.
- Change the order in which the custom fields appear in the Gift Entry form.
- Add a new field mapping with the Add Source Field button.
- Delete a mapping entirely by clicking ![Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/resources-product/images/fundraising/trashcan.png) to the right of the mapping.

SEE ALSO:

- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&language=en_US)
- [Enable Fundraising](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_enable_fundraising.htm&release=264.0.0&type=5 "To use Fundraising in your org, turn on Fundraising.")
- [Fundraising Flows](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_flows.htm&release=264.0.0&type=5 "Learn about the flows that are included in Fundraising.")