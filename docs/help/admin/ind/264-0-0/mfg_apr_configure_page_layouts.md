---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87b3af053f9d2f5fff59682d450e5672212fb5a04e12650d26b98e861a553be2
title: Configure Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_apr_configure_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_apr_configure_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce239fb9bd3331e989ad3ae326c152a7193d5a940a3051d60ad247a52b91ed98
description: Appraisal Management uses standard related lists. Ensure that required related lists are added to page layouts.
products:
  - Manufacturing
release: "264"
---
# Configure Page Layouts

Appraisal Management uses standard related lists. Ensure that required related lists are added to page layouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112703e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112703e68 ">To configure page layouts:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112703e68 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Configure Lead, Opportunity, Account, and Case Page Layouts

- From Setup, go to **Object Manager**.
- Search for and select the object (**Lead**, **Opportunity**, **Account**, or **Case**).
- Select **Page Layouts**, and then click the primary layout name (e.g., Lead Layout).
- In the palette, click **Related Lists**.
- Drag and drop the **Appraisals** related list onto the page layout.
- Save your changes.

## Configure Appraisal Page Layout

- From Setup, go to **Object Manager**.
- Search for and select the **Appraisal** object.
- Select **Page Layouts**, and then click **Appraisal Layout**.
- In the palette, click **Related Lists**.
- Drag and drop the **Appraisal Items** and **Appraisal Adjustments** related lists onto the page layout.
- Save your changes.

## Configure Appraisal Item Page Layout

- From Setup, go to **Object Manager**.
- Search for and select the **Appraisal Item** object.
- Select **Page Layouts**, and then click **Appraisal Item Layout**.
- In the palette, click **Related Lists**.
- Drag and drop these related lists onto the page layout:
    - **Appraisal Item Add Ons**
    - **Appraisal Item Provider Valuations**
    - **Appraisal Adjustments**
- Save your changes.