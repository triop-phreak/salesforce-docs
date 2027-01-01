---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79bb0ac07418a9a10bbeb10ed3f7c334412a041785977597cc1b0386923e0bff
title: Add the Claim Workflow Rules Component to the Product Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_add_wrflw_cmpont.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_add_wrflw_cmpont.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab505df11364805319dca841975ffc8b414e60408d20dec5e368ad251a2d0434
description: Use Lightning App Builder to add the Claim Workflow Lightning web component to the root product details page.
products:
  - Insurance
release: "264"
---
# Add the Claim Workflow Rules Component to the Product Details Page

Use Lightning App Builder to add the Claim Workflow Lightning web component to the root product details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d418361e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d418361e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Select a root claims product.
3. On the root claims product details page, from Setup, select **Edit Page**.
4. Add a new custom tab and give your tab a unique, descriptive label. For example, Claim Workflow Rules.
5. In Lightning App Builder, drag the Underwriting Rules component to the new tab in the page layout.
6. To choose how you want to activate the page, click **Activation**.
7. Select the APP, RECORD TYPE, AND PROFILE tab to assign the page to a combination of Lightning apps, record types, and profiles.
8. To show the Claim Workflow Rules component only for root products, set the record type scope to **Product** when adding assignments.
9. Save your changes.