---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf10290acd2ed5cf4db863830ce8ddb72dd7304ae5ea1f2988f78be39e811d3d
title: Create an Expression Set for the Set Up Required Minimum Distribution Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_create_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c66b72daaea290ffb6563ce0470b205cd274961f2dadf63c5bc9c04834207b72
description: Create an expression set to read the values in the decision matrix and populate the values in the document type.
products:
  - Financial Services
release: "264"
---
# Create an Expression Set for the Set Up Required Minimum Distribution Service Process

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d333302e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d333302e57 ">To create an expression set for the Set Up Required Minimum Distribution service
              process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d333302e57 ">Customize Application</td>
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