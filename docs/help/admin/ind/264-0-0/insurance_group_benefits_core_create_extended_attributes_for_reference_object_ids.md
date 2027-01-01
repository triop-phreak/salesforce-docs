---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6434366f8917a7f90da1a353f6ea64d7d7d321180f032a2ef53954e68b331048
title: Create Extended Attributes for Reference Object IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_extended_attributes_for_reference_object_ids.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_extended_attributes_for_reference_object_ids.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 247e012e8e0d19dc02ee83f91fd6a57df2186db37e14d627b35e8f8aed0208ad
description: For each extended attribute that you configure, create an additional extended attribute in the same product or product classification for the Id field of every unique sObject or custom object referenced in that configuration. For example, if you use the Contact and Group Census Member objects to reference the State and Age fields in the Member product classification, create two more extended attributes in the same classification, one for Contact and one for Group Census Member, to reference their Id fields.
products:
  - Insurance
release: "264"
---
# Create Extended Attributes for Reference Object IDs

For each extended attribute that you configure, create an additional extended attribute in the same product or product classification for the Id field of every unique sObject or custom object referenced in that configuration. For example, if you use the Contact and Group Census Member objects to reference the State and Age fields in the Member product classification, create two more extended attributes in the same classification, one for Contact and one for Group Census Member, to reference their Id fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178449e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178449e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178449e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

The extended attribute for the Id field renders a standard lookup field in the configurator user interface and loads all available Contact and Group Census Member records for selection.

1. Create an attribute definition of data type text.
    
    Ensure that the code for the attribute definition is same as the API name of the sObject or custom object.
2. Associate the attribute to the product classification.
3. Configure the attribute in the assigned attribute for product classification to update reference object and reference field name. Reference field name will be the Id of the sObject or custom object.
4. Clear Read Only so users can select the record during quote configuration.
5. Save your changes.

Repeat the procedure for each object in the table to add the required Id attributes.

    
| Attribute Definition | DataType | Code | Attribute Category | product classification |
| --- | --- | --- | --- | --- |
| Group Census Member | Text | GroupCensusMember | Basic Information | Member |
| Group Summary | Text | GrpCensusGrpClassSummary | Summary Reference Record | Group Summary |