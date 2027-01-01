---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53ecb7ffec2c586ff9deb0d3cad4ab76ae79498a39b3b50a257dcc8343a57233
title: Create an App Page with the Lightning App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_create_app_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20b66f5da63d193195a21ad49409174d62734e6040615f12ac5a7fa5ec4d3ad3
description: Create a page for an app that you can add directly into Lightning apps and the Salesforce mobile app. Your users can then easily access the objects and items that are most important in that app.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create an App Page with the Lightning App Builder

Create a page for an app that you can add directly into Lightning apps and the Salesforce mobile app. Your users can then easily access the objects and items that are most important in that app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app pages available in: both the Salesforce mobile app and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184139e89">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184139e89 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184139e89 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before creating your page, determine which components you want to include and the global actions your users need.

1. From Setup, enter App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Click **New**.
3. Select **App Page** and then click **Next**.
4. Give your app page a label, and then click **Next**.
    
    The label can be up to 80 characters.
5. Select a page template and click **Done**.
    
    If this is a mobile-only page, it doesn't matter which template you pick. If you plan to share this page between mobile and desktop users, choose the template most appropriate for desktop use. On mobile devices, the page responsively collapses into a single column.
6. If you're creating this page for mobile use, make sure to view the template preview using the Phone form factor. The regions on the template are shown in a single-column layout.
    
    ![App page preview using phone form factor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/mobile_lab_column.png)
7. Drag the components that you want onto the page.
    
    Drag components up and down to rearrange them. You can also click a component’s top or bottom border to create an insertion point (![Insertion Point Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/vab_insertion_point.png)) for the next component.
    
    To increase mobile adoption, we recommend adding the top features that your users use most frequently. For example, the Recent Items component can take them back into the records that they were working with. Also, the List View components can be set to show open tasks to improve productivity in the mobile app.
    
    Remember that screen space and bandwidth are precious on mobile, so try to limit each page to 4 or 5 components at most. If you overload the page with features, it can be slow and harder to use.
    
    See [Tips for Creating Mobile App Pages in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_mobile_guidance.htm&release=264.0.0&type=5 "Here are some best practices for building a mobile app page using the App Builder. For a consistent experience across devices, use the Lightning App Builder to preview your record and app pages.").
8. Click each component on the page to configure its properties.
9. Click in the empty area of the canvas or on the **Page** link in the breadcrumb to configure the page properties.
    
    The Description field is limited to 255 characters. The API Name field is limited to 80 characters, but if you have a namespaced org, we recommend using fewer than 65 characters. When you create a Lightning page, the API name is derived from the first 40 characters of the label that you give the page.
10. In the page properties, click **Select** to add global actions to your page.
    
    Global actions help your users perform tasks easily from the app page, like log a call, create a new case or event, and so on.
    
    Actions you select appear on the page’s action bar and in the highlights panel at the top of the page in Lightning Experience. An app page is the only type of Lightning page that you can add actions to in this way. Other Lightning pages derive their actions from the object and global page layouts.
11. Click **Save** when you’re done editing your page.

To give your users access to the app page, you must [activate it](https://help.salesforce.com/s/articleView?id=platform.lightning_page_getting_into_salesforce1.htm&release=264.0.0&type=5 "To make your custom app page available to users, you must activate it. You can also rename the Lightning page tab, adjust its visibility, and set its position in the navigation list. The Lightning App Builder’s activation feature makes this process easy."). You can limit the page to mobile users during the page activation process. After activation, you can add the page to any Lightning App in the App Manager for your users to personalize. If your Lightning App is available on both desktop and mobile, you can use the same page across both. Or create a Lightning App specifically for your mobile users, and add it to the navigation there.

#### See Also

- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&release=264.0.0&type=5 "The Lightning App Builder is a point-and-click tool that makes it easy to create custom pages for the Salesforce mobile app and Lightning Experience, giving your users what they need all in one place. The Lightning App Builder is also a one-stop shop for configuring Lightning apps.")