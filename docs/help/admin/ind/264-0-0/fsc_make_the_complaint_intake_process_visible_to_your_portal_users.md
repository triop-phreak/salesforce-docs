---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faf0f1a53f20020b702ca14728fc2f57364b077263b0d9c49da348ca8c6b6772
title: Make the Complaint Intake Process Visible to Your Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_make_the_complaint_intake_process_visible_to_your_portal_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_make_the_complaint_intake_process_visible_to_your_portal_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25e1cbceb08ba7796f73f807059269cc75cfa895cf01a6f191e62a1fcd151efe
description: Let your customers launch the complaint intake process on the Financial Services Client Portal.
products:
  - Financial Services
release: "264"
---
# Make the Complaint Intake Process Visible to Your Portal Users

Let your customers launch the complaint intake process on the Financial Services Client Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d369516e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d369516e60 ">To customize and publish a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d369516e60 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND an experience admin or publisher in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your Financial Services Client Portal site, click **Builder**.
3. Create a custom page on the portal where you want to show the Complaint Intake process.
    1. From the Pages menu on the top toolbar, click **New Page** and select **Standard Page**.
    2. Select the page layout, and click **Next**.
    3. Enter a name for the page, for example, Complaint Intake.
    4. Click **Create**.
4. Add the custom page to navigation menu.
    1. Click any of the navigation pages at the top of the portal.
    2. In the Theme Navigation Menu properties pane, click **Edit Default Navigation**.
    3. Click **Add Menu Item**.
    4. Enter a name for the menu item, for example, Raise a Complaint.
    5. For Type, select **Site Page**, and for Page, select the name of the page you created.
    6. Save your changes.
5. Add the OmniScript component.
    1. Click the components icon to open the Components panel.
    2. In the Search box, find and drag the **OmniScript** component onto to an editable area of the page.
    3. In the OmniScript properties pane, for Type, select **FSCComplaint**, and for SubType, select **Intake**.
6. Preview and publish your changes.
    
    You receive an email when your changes go live.

#### See Also

- [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&type=5&language=en_US)
- [Work with the FSC Portal Home Page](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_portal_customize_home_page.htm)
- [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US)
- [How do external Experience Cloud site members get login information?](https://help.salesforce.com/s/articleView?id=platform.faq_communities_external_member_login_info.htm&type=5&language=en_US)