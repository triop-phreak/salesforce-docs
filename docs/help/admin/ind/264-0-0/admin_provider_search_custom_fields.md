---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b1398bee3cf909f0be98d8bb087a4b74e272e244bf2e2b913278e7d379b6d47
title: Use Custom Fields to Run Provider Searches
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_search_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6212c26348ee0d918aa5fb793c94b46db2cbd4175565f1f70c1bc77dc821f783
description: In addition to the standard fields in the Provider data model, you can also run searches for providers using custom fields. To use your custom fields with Provider Search, map them to custom fields in the Care Provider Searchable Field object. You can also create custom fields to set up dependent picklists to help users search more easily.
products:
  - Health
release: "264"
---
# Use Custom Fields to Run Provider Searches

In addition to the standard fields in the Provider data model, you can also run searches for providers using custom fields. To use your custom fields with Provider Search, map them to custom fields in the Care Provider Searchable Field object. You can also create custom fields to set up dependent picklists to help users search more easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199369e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199369e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199369e66 ">Data Pipelines Base User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199369e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199369e66 ">Customize Application user permission</td>

          </tr>
        </tbody>
      </table>

Consider the following when creating custom fields:

- Provider Search uses Data Pipeline definitions with Data Processing Engine to generate the searchable records.
- Enabling Data Pipelines automatically creates the Analytics Cloud Integration User profile and grants visibility to any standard or custom fields in the org.
- The Analytics Cloud Integration User profile requires Read access on all objects, fields, and custom fields used in Provider Search. If you create custom fields after enabling Data Pipelines, be sure to update field visibility for the Analytics Cloud Integration User.
- The custom fields must be in either the Healthcare Provider or Healthcare Practitioner Facility objects.
- The custom fields must be of type Text or Picklist.
- You can use up to 40 active custom field mappings in provider searches.

If you’re creating custom fields to use with dependent picklists for searches, your fields must use the same object. For example, you can create a custom field on one of the source objects used with provider search, then set up a field dependency to an existing field on the same source object. To store the data from your custom field, create a field on Care Provider Searchable Field and map the new fields. Then when you set up your Provider Search component, you can include the new field you created on the Care Provider Searchable Field object that uses the dependency.

To create a custom field for use in provider search:

1. From Object Manager, find and select **Care Provider Searchable Field**.
2. Create a text field to map to the custom field that you want to use in your searches.
    
    Make a note of the API name you set for this new field.
3. Grant visibility access to the Analytics Cloud Integration User when you create the new field.
4. In Setup, use the Quick Find box to find **Care Provider Search Config**.
5. Click **New Care Provider Search Config**.
6. Enter these values. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d199369e175-option">Field</th>

            <th style="vertical-align:bottom;text-align:left;" id="d199369e175-desc">Value</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d199369e175-option" id="d199369e188">Label</th>

            <td style="vertical-align:top;" headers="d199369e175-desc d199369e188">A label for the mapping configuration.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d199369e175-option" id="d199369e197">Name</th>

            <td style="vertical-align:top;" headers="d199369e175-desc d199369e197">The API name of the mapping configuration.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d199369e175-option" id="d199369e206">Mapped Object</th>

            <td style="vertical-align:top;" headers="d199369e175-desc d199369e206">The object that has your custom field.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can use custom fields from only
                    the Healthcare Provider and Healthcare Practitioner Facility objects.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d199369e175-option" id="d199369e217">Source Field</th>

            <td style="vertical-align:top;" headers="d199369e175-desc d199369e217">Enter the API name of the custom field you want to use.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d199369e175-option" id="d199369e227">Target Field</th>

            <td style="vertical-align:top;" headers="d199369e175-desc d199369e227">Enter the API name of the custom text field that you created in Care Provider
              Searchable Field.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For Text Area (Long) there’s a limitation of 4,000 characters and
                    anything exceeding that is truncated after the provider search sync job is finished.
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody></table>
7. Select **IsActive**.
    
    You can create up to 130 mappings, and have up to 40 active mappings at a time.
8. Save your configuration.
    
    When you add the Provider Search component to a page, you can add custom fields to the search fields under Advanced Search Fields.
9. Verify that the Analytics Cloud Integration user and system administrator have Read access to custom fields used in provider search.

#### See Also

- [_Salesforce Help_: Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)