---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16fa8df3de14ab92c4d0ed4481f9d10a20c5c1abfdf16cdfe67d9aa1b7ea6d81
title: Configure Dependent Picklists for Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_dependent_picklists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_dependent_picklists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fcfc54ed317b156ae56a2ab3a4385fff019329b21daaa61b3c6ddbeb960bea6
description: Filter the picklist values that field users see during visits based on a controlling field value. Configure standard field dependencies so that dependent picklist fields show only relevant options when users select a controlling field value. Users see fewer irrelevant options and can log information more efficiently.
products:
  - Life Sciences
release: "264"
---
# Configure Dependent Picklists for Visits

Filter the picklist values that field users see during visits based on a controlling field value. Configure standard field dependencies so that dependent picklist fields show only relevant options when users select a controlling field value. Users see fewer irrelevant options and can log information more efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210342e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210342e66 ">To configure field dependencies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210342e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you configure dependent picklists, make sure that the picklist fields you want to use as controlling and dependent fields exist on the object.

These areas of the Visit Engagement page support dependent picklists:

- Visit header (provider visit object)
- Provider visit product discussions
- Custom objects related to the visit

Dependent picklists use a controlling field to filter the values available in one or more dependent fields. The controlling field can be a checkbox or a single-select picklist, while the dependent field can be a single-select or multi-select picklist.

Dependent picklist filtering works alongside [record-type-based picklist restrictions](https://help.salesforce.com/s/articleView?id=platform.editing_picklists_for_record_types_and_business_processes.htm&language=en_US). If a record type limits the available picklist values, field dependencies filter within that restricted set.

1. From the object management settings for the object where you want to configure the dependency, go to **Fields & Relationships**.
2. Select **Field Dependencies**.
3. Click **New**.
4. Select the controlling field and the dependent field.
5. Click **Continue**.
6. In the dependency matrix, select which dependent values are available for each controlling field value.
    
    Each column represents a controlling field value. Each row represents a dependent field value. Include a value in the column to make it available when that controlling value is selected.
7. Save your changes.
8. To sync changes to the Life Sciences Cloud mobile app, generate the metadata cache for the objects that you added dependencies to. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US).

When a user selects a value in the controlling field, the dependent picklist shows only the values mapped to that selection. If the controlling field has no value selected, users can't select a value in the dependent field. If the user changes the controlling field value, the dependent field resets only when the previously selected value is no longer valid for the new controlling field value.

#### See Also

- [Define a Dependent Picklist](https://help.salesforce.com/s/articleView?id=platform.fields_defining_field_dependencies.htm&language=en_US)
- [Use the Field Dependency Matrix](https://help.salesforce.com/s/articleView?id=platform.fields_using_the_field_dependency_matrix.htm&language=en_US)