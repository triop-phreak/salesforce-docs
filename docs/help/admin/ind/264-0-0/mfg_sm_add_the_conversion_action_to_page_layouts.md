---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3128bdbf97718febfc7409f1e5774ffeb76488b75b7285bb7934727385ede4ef
title: Add the Conversion Action to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sm_add_the_conversion_action_to_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sm_add_the_conversion_action_to_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69df7b17821e2fe37c9dc68d901a37a201c89bf7ea65c2c38742e809953ac777
description: To allow users to initiate the conversion, you must manually add the Convert Sample Request to Order action to the Sample Request record header. This makes the button visible to sales reps directly on the record they are evaluating.
products:
  - Manufacturing
release: "264"
---
# Add the Conversion Action to Page Layouts

To allow users to initiate the conversion, you must manually add the Convert Sample Request to Order action to the Sample Request record header. This makes the button visible to sales reps directly on the record they are evaluating.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117074e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117074e69 ">To customize page layouts: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117074e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select **Sample Request**.
2. Click Page Layouts and select the required layout.
3. In the palette, select **Mobile & Lightning Actions**.
4. Drag the Convert Sample Request to Order action to the Salesforce Mobile and Lightning Experience Actions section.
5. **Save your changes**.