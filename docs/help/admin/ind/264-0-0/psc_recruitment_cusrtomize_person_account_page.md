---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6af94b4d4e7a24b6d517911f677587b686dc75307f7c02e3ed1d272963b098b3
title: Customize the Person Account Page to Show Employee Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_cusrtomize_person_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_cusrtomize_person_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b908882588d4d20729e1ddb8586451c4d2d6b617b0cda47fb16b0d8e7a8be42
description: Add the Employee Profile Card and Employee Details components to the Person Account record page. These components provide your HR specialists quick access to employee information.
products:
  - Public Sector
release: "264"
---
# Customize the Person Account Page to Show Employee Information

Add the Employee Profile Card and Employee Details components to the Person Account record page. These components provide your HR specialists quick access to employee information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35813e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35813e60 ">To customize the Person Account record page for Talent Recruitment
              Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35813e60 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Talent Recruitment Management Specialist Access</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Edit the Person Account record page in Lightning App Builder.
2. Click **Change** to select a new template for the page.
3. Select **Header and Left Sidebar**.
4. Click **Next**, and then click **Done**.
5. From the Components tab, drag the **Employee Profile Card** component to the left sidebar, above the Activity and Chatter components. The component shows information from the person account and employee compact layouts. Customize these layouts based on the details that you want to show your users.
6. On the page canvas, select the Tabs component, and in the component properties panel, click **Add Tab**.
7. Click the newly added tab, and select Custom in the Tab Label dropdown list.
8. Enter Employee Overview in the Custom Label field, and then click **Done**.
9. From the Components tab, drag the **Employee Details** component to the Employee Overview tab.
10. Save your changes.
11. Click **Activate**.
12. Click the **App, Record Type, and Profile** tab, and then click **Assign to Apps, Record Types, and Profiles**.
13. Select the **Talent Recruitment Management** app to display the person account record page, and then click **Next**.
14. The desktop and phone form factors are selected by default. Click **Next**.
15. Select the Person Account record type, and click **Next**.
16. Select the profiles to show the record page to.
    
    For example, select **HR User** and **System Administrator**, and then click **Next**.
17. Save your changes.

#### See Also

- [Edit Person Account Layout in Lightning Experience](https://help.salesforce.com/s/articleView?id=000382397&type=1&language=en_US)