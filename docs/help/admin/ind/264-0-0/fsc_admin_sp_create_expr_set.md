---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd1ff223f811da28af7e3b185a44b821009a9d4512d3fab52fd8e5bd2f86cd33
title: Create an Expression Set for Service Process Document Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_create_expr_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_create_expr_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02fa161181f7325ffcc07fb039d9f9ebc22aa9bd0a6157c3e3cc21f7343cb611
description: Connect your intake form to your business rules to automatically find and show your users the exact documents needed for the requested service.
products:
  - Financial Services
release: "264"
---
# Create an Expression Set for Service Process Document Types

Connect your intake form to your business rules to automatically find and show your users the exact documents needed for the requested service.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181561e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181561e75 ">To create an expression set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181561e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The expression set connects the service process intake form with the decision matrix. When a user runs the service process, the process calls this expression set. The expression set then queries the GetAllRequiredDocumentTypes matrix to find the specific documents required for that service. Create and activate the decision matrix before you perform this task.

Perform this task only if you setting up these service processes that require document validation:

- Update Profile
- Manage Credit Limit
- Set Up Required Minimum Distribution
- Address Update

1. From the App Launcher, find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Expression Sets**.
3. Click **New**.
4. Enter GetAllDocumentTypes as the name, and select **Default** as the usage type.
5. Save your changes.
6. In the Expression Set Versions, click the version name.
7. Open the expression set in the Expression Set Builder.
    1. Click **Elements** icon.
    2. Drag the Lookup Table element to the expression set canvas.
    3. In the Search Lookup Table box, select **GetAllRequiredDocumentType**.
8. Set the properties for the expression set.
    1. Click the Settings icon.
    2. Enter a start date time and an end date time for the expression set.
    3. Enter a rank number.
9. Set the element details for the expression set.
    1. Click the element details icon.
    2. Select **Include in Output**.
10. Save and activate the expression set.

#### See Also

- [_Salesforce Help:_ Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&language=en_US)