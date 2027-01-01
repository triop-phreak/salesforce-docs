---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beca1f37ac8afb1366404e9b1a530b79089247a810341fd74a691d8a7bbf36a3
title: Validate Email Addresses on Form Submissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_forms_validate_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_forms_validate_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0567916be8330bd6cca1faad4982d1389b37c087e2ca67414a78ca0c89b2d206
description: To prevent prospects from submitting forms with invalid email addresses, set up email validation on a per-form basis.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Validate Email Addresses on Form Submissions

To prevent prospects from submitting forms with invalid email addresses, set up email validation on a per-form basis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52662e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52662e56 ">To edit a form:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52662e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Forms page.
    - In Account Engagement, select **Marketing** | **Forms** | **Forms**.
    - In the Lightning app, select **Content** | **Forms**.
2. Open the form you want to edit, and click **Edit form**.
3. Next to the email field, click the pencil icon.
4. From the Data Format dropdown, select a validation option.
    
    **Email with valid mail server** requires
    
    - Valid email address syntax
    - Live domain name
    - Receiving email server listed in DNS records
    
    **Email not from ISPs and free email providers** requires
    
    - Valid email address syntax
    - Live domain name
    - Receiving email server listed in DNS records
    - Not from a known ISP (for example, Comcast or Charter)
    - Not from a free email provider (for example, Gmail or Hotmail)
5. Click the **Advanced** tab and enter a detailed error message that displays when the prospect’s email address isn’t valid.
6. Save your work.