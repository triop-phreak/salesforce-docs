---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c18bf2c5b72ab1335910aa37bc2aea328afa43278596f4e36fc966b6568e4c0f
title: Create and Deploy Field Mappings with Object Hierarchy Relationship
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_hierarchy_mapping_use_object_hierarchy_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_use_object_hierarchy_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18e9e6bf0f215993fa5bd0430500695e925eeaaee3f094ff380f88cd7dd3314
description: Use the Configure Mappings tab to create field mappings between objects, including custom ones, and deploy the mappings in your org.
products:
  - Manufacturing
release: "264"
---
# Create and Deploy Field Mappings with Object Hierarchy Relationship

Use the Configure Mappings tab to create field mappings between objects, including custom ones, and deploy the mappings in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108788e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108788e66 ">To create field mappings between objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108788e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a mapping definition record for the source to target mapping at each level in the hierarchy. Define a parent mapping to transform the header of the source object to the header of the target object. For example, Opportunity to Sales Agreement. Define child mappings to transform the child in a source object to a child in the target object. For example, Opportunity Line Item to Sales Agreement Product.

1. From App Launcher, find and select **Configure Mappings**.
    
    The Configure Mappings tab shows a list of your existing mappings.
    
    ![Existing object hierarchy mappings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/object_category_hierarchy_configure_mappings.png)
2. Click **New**.
3. Select one of these supported usage types for the mapping.
    
    - ConvertToSalesAgreement
    - ConvertToSalesAgreement
    
    The Settings Field Name is automatically generated based on the selected input and output object names. You can modify it if required.
4. In the Parent Mapping section, select the input and output objects.
5. Click **Add Row** to specify a field mapping between the input and output objects.
6. Repeat the step to specify additional mappings.
7. Select **Child Mappings** if you want to create field mappings between the child objects for the specified input and output objects.
8. Click **Add Row** to specify a field mapping between the child input and output objects.
9. Repeat the step to specify additional mappings.
    
    ![Object hierarchy mappings UI](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/object_category_hierarchy_create_mappings.png)
10. Click **Download** to download the mappings file. You can use the downloaded ZIP file to verify the mappings and fix any issues.
11. Click **Deploy** to use the ObjectHierarchyRelationship Metadata API to deploy the mappings into your org.

#### See Also

- [_Manufacturing Cloud Developer Guide_: ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/mfg_objecthierarchyrelationshipsettings_metadata_api.htm)
- [_Rebate Management Developer Guide_: ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/rebate_objecthierarchyrelationshipsettings_metadata_api.htm)