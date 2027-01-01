---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6df63b2b8c0e96dc5cbbbca1abdb93e4fc55ae64af3630f97ef83ca33ee9aa82
title: Configure the Sidebar Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_sidebar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_sidebar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9405f39f03921883f2ebfef208279efc87b062d64f25678d2994ce3c1cc7a8cc
description: The sidebar helps your field users to navigate visit activities, such as Samples and Discussions. Sidebar menu items correspond to related lists on the Visit object.
products:
  - Life Sciences
release: "264"
---
# Configure the Sidebar Menu

The sidebar helps your field users to navigate visit activities, such as Samples and Discussions. Sidebar menu items correspond to related lists on the Visit object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124064e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124064e68 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124064e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124064e68 ">Modify visit page layouts and Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124064e68 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124064e68 ">Rename tabs and labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124064e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Recommendations menu appears automatically at the top if recommendations exist. You don't need to add it to the layout.

Selecting the **Capture only samples and marketing items per attendee** visit setting hides the Product Detailing menu on the Attendee Visit Engagement page, and detailed products and messages apply to all attendees. Users can still see Samples, Direct to Practitioner, and Marketing Items sidebar menus and capture information per attendee.

1. From the object management settings for visits, go to **Page Layouts** and edit the layout for your field users.
2. Add the related lists corresponding to the features that you want in the sidebar. The order of related lists determines the sidebar order.
    
    1. Content: Add Presentation Forums.
    2. Product Details: Add Provider Visit Product Detailings.
    3. Samples: Add Product Disbursements.
    4. Direct to Practitioner: Add Provider Visit Requested Samples.
    5. Marketing Items: Add Provider Visit Marketing Items.
    6. Attendees: Add Child Visits (labeled Attendees).
        
        In the sidebar, selecting an attendee adds or removes them from the visit. The Attendees section on the Visit Engagement page shows actions and a static, non-configurable set of fields for each selected attendee.
        
        - Record type icon
        - Full name
        - Record type subtitle
        - Invitation email status (Remote Engagement visits only)
        - **Attendee Visit** button to open the child visit in the Attendee Visit Engagement page
        - An actions menu with configured actions, such as Last Visit and Send Email
    7. Custom Objects: Add any custom object that has a lookup to the Visit object. Make sure that the lookup field API name includes Visit\_\_c. Variants such as Visit\_ID\_\_c aren't supported and prevent custom object records from saving.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The sidebar supports only the standard objects listed here. You can't add other standard objects via lookup fields.
3. If needed, rename the related list labels. For example, rename Product Disbursements as Samples.
    1. From Setup, use the Quick Find box to find and select **Rename Tabs and Labels**.
    2. Edit the label for the related list.