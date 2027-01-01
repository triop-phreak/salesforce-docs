---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10acb2af879cd8eacfd7355f30482b70cf53e466abefad70a52ac12bbc331e0f
title: Integrate a Form Handler with a Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_form_handlers_integrate_form_handler.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_form_handlers_integrate_form_handler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e96580a487a64b9517eb2d0b96e37569df477d0c9efd33fa3164ca3d9140da4
description: After you’ve created a form handler, integrate it with an external form to track submissions in Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Integrate a Form Handler with a Form

After you’ve created a form handler, integrate it with an external form to track submissions in Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14843e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14843e41 ">To view form handler code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14843e41 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Form Handlers page.
    - In Account Engagement, select **Marketing** | **Forms** | **Form Handlers**.
    - In the Lightning app, select **Content** and then select **Form Handlers**.
2. Open the form handler you want to edit.
3. Click **View form handler code** (1), and copy the URL (2).
    
    ![form handler code button and text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_form_handlers_code.png)
4. In your form’s code, change the post URL to your form handler URL.
    
    ![post url in form code](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_form_handler_post_url.png)