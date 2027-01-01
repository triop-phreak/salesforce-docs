---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c18c773cad155b094157b50d06a4a0b1b09a2d6635fbe18edf69c8d6c77b142
title: Add the Product Attribute Processing Definition Component to the Product Details Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_prd_att_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_prd_att_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff5edc0acae7bccc0fd7aed5789f4f79a7c850a04cf7a94f607097618eafc42f
description: Use Lightning App Builder to add the Product Attribute Processing Definition Lightning web component to the policy root product details page.
products:
  - Insurance
release: "264"
---
# Add the Product Attribute Processing Definition Component to the Product Details Page

Use Lightning App Builder to add the Product Attribute Processing Definition Lightning web component to the policy root product details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139018e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d139018e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Product Catalog Management**.
2. Select a policy root product.
3. On the root product details page, from Setup, select **Edit Page**.
4. To add a tab, click **Add Tab** in the Tabs component properties.
5. Customize a tab by clicking it in the properties pane. You can select a different standard label, or click **Custom** and enter the tab name you want.
6. From the Components pane to the left, in the **Search** field, enter Product Attribute Processing Definition.
7. To add the component to a tab, select the tab on the canvas, and then drop the component directly below it.
8. Click **Save**.
9. Click **Activation**.
10. In the Activation window that opens, to choose whether you want to Assign or Remove your org as default, follow the prompts. You can also leave it as is.
11. Save your changes.
12. To exit the Lightning App Builder and return to your Record page, click the back arrow.