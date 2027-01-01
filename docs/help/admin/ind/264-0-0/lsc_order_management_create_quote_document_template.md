---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 685773c1d56042b44557ff27e0b86730ecb1fb8c63f57744f2f8442253993fb2
title: Create a Quote Document Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_quote_document_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_quote_document_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14230726bb8c573b6410627736c0b568633d25ec8b8f426c8c9d0f6efefec8aa
description: Add a digital signature component to your quote document template so field reps can capture a customer's signature at the point of sale.
products:
  - Life Sciences
release: "264"
---
# Create a Quote Document Template

Add a digital signature component to your quote document template so field reps can capture a customer's signature at the point of sale.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d183376e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d183376e66 ">To create a quote document template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d183376e66 ">
              <p>Life Sciences Commercial Admin</p>
              <p style="margin-bottom:0;">Document Builder
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create Default as a picklist value for the Digital Signature object for the Signature Type field
    
    See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).
2. From Setup, in the Quick Find box, find and select **Document Builder**.
3. Click **\+ New Template**.
4. Enter a name.
5. Select **Quote** for Object, and click **Next**.
6. Select **Default Quote Template**, and click **Done**.
7. Delete the existing signature component, and drag the **Life Sciences Flexi Signature** component on the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Drop the component before the footer so it doesn't appear on every page. To show it on every page instead, drop it in the footer.
8. In the Signature Type field, select a signature type as **Default**.
9. Save and activate your changes.

Create a quick action on the Quote page to generate PDFs using this template. See [Add a Custom Action to a Page Layout](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_add_to_page_layout.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The quick action available for Revenue Cloud users to create PDFs doesn’t generate PDFs for Life Sciences Cloud quoted orders.