---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 834a4eb47233d48f0c11c828b425878318b5887c3114fe4a3704017a72fc41a6
title: Configure Field Settings for Display Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_field_settings_for_display_columns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_field_settings_for_display_columns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90f68c165487c461c497379e9768b4d3f525a1a231e9ff9f0e75d1df62e1637b
description: For any grouping object, you can configure existing Multi-Site field settings for table columns that are displayed on the group page by default, or you can add new fields to the table. To configure grouping objects, see the previous section.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Field Settings for Display Columns

For any grouping object, you can configure existing Multi-Site field settings for table columns that are displayed on the group page by default, or you can add new fields to the table. To configure grouping objects, see the previous section.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

When you create a custom field setting, only fields you have defined in the field setting are displayed. Other fields are not displayed in the column headers.

![The Service Point List has the columns listed in the text that follows.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/display_fields_lightning.png)

For example, the default set of fields that appear in the display columns for the Service Points table include:

- ServicePoint.MarketIdentifier
- Premises.StreetAddress
- Premises.PostalCode
- Premises.City
- Service Point.UtilityProvider
- Service Point.LoadProfile
- Service Point.AverageMonthlyUsage
- Service Point.VoltageLevel

Other grouping objects, such as Premises or Service Account, have different default fields.

To configure display columns using field settings:

1. Log in to Salesforce.
2. Go to Setup.
3. Search for Custom Settings In the Quick Find box and launch it.
    
    The Custom Settings page is displayed.
4. Go to Field Settings and click **Manage** to view the field settings.
    
    The Field Settings page is displayed.
    
    ![Field Settings is a subset of Custom Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/field_settings.png)
5. Click **New** to add a new field or **Edit** to modify a field that is displayed by default.
    
    The Field Settings Edit page is displayed.
6. Enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Field Settings">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254670e193">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254670e199">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p style="margin-bottom:0;">Enter the name of the grouping object field you want to add or
                    modify an existing field.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Feature</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p style="margin-bottom:0;">Enter <code>MultiServiceFields</code> for the feature
                    name.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Field Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p>Enter the API name for the field. For example, the API field
                    name for VoltageLevel field of the Service Point object is
                    <code>vlocity_cmt__VoltageLevel__c</code>.
                  </p>
                  <p style="margin-bottom:0;">You can
                    reference fields of related objects using relationship notation. For
                    example, to reference the City__c field from the Premises object on
                    the Service Point tab, specify
                    <code>vlocity_cmt__PremisesId__r.vlocity_cmt__City__c</code>. For
                    details about relationship notation, see
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Inclusion</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p style="margin-bottom:0;">When you check this option, the field is included as a column
                    in the table. When you don't check this option, this field does not
                    appear in the table.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Is Editable</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p style="margin-bottom:0;">This field is not used.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Object Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p style="margin-bottom:0;">Enter the object API name. For example, the name of the
                    Service Point object is
                    <code>vlocity_cmt__ServicePoint__c</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e193 ">
                  <p style="margin-bottom:0;">Sequence</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d254670e199 ">
                  <p style="margin-bottom:0;">Enter the sequence in which you would like the field value to
                    display.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Click **Save**.
    
    The new field is added to the Field Settings list.