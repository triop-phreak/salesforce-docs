---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 321cbb9d83397cb6bfa43e677ce6f2d15f0de199177a78d4a925f5f0a7b69200
title: Create an Expression Set for the Update Profile Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_an_expression_set_for_the_update_profile_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_an_expression_set_for_the_update_profile_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c87e838c77dcdc1cb655d00139e5614324ce72a716bec7cbbe82588060daa53
description: Create an expression set to read the values in the decision matrix and populate the values in the document type.
products:
  - Financial Services
release: "264"
---
# Create an Expression Set for the Update Profile Service Process

Create an expression set to read the values in the decision matrix and populate the values in the document type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171823e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171823e57 ">To create an expression set for the Update Profile service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171823e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Business Rules Engine**.
2. In the Omnistudio app, from the navigation bar, select **Expression Sets**.
3. Click **New**.
4. Enter GetAllDocumentTypes as the name, and select **Default** as the usage type.
5. Save your changes.
6. In Expression Set Versions, click the version name.
7. Open the expression set in the Expression Set Builder.
    1. Click the **Elements** icon.
    2. Drag the Lookup Table element onto the expression set canvas.
    3. In Search Lookup Table, select **GetAllRequiredDocumentType**.
8. Set the properties for the expression set.
    1. Click the Settings icon.
    2. Enter a start date and time and an end date and time for the expression set.
    3. Enter a rank number.
9. Set the element details for the expression set.
    1. Click the element details icon.
    2. Select **Include in Output**.
10. Save and activate the expression set.