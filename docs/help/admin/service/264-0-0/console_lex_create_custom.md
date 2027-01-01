---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b7767a26a4a3ccdcc650edd3af0cc55f571991a85a224977fd1b8fcd4480ff2
title: Create and Edit a Custom Lightning Console App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_create_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_create_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 790a729d212f898c14763e89736ab1fc8bf6363f63b24b2b89c9d3232b9d2999
description: Create custom console apps in Lightning Experience the same way that you create other Lightning Apps. Use the App Manager in Setup to customize your app’s color and branding, add a utility bar and items, configure navigation rules, and assign the app to user profiles. You can always come back and edit your console app at any time.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Create and Edit a Custom Lightning Console App

Create custom console apps in Lightning Experience the same way that you create other Lightning Apps. Use the App Manager in Setup to customize your app’s color and branding, add a utility bar and items, configure navigation rules, and assign the app to user profiles. You can always come back and edit your console app at any time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Lightning
                console apps are available for an extra cost to users with Salesforce Platform
                user licenses for certain products. Some restrictions apply. For pricing details,
                contact your Salesforce account executive.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2584e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2584e84 ">To view apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2584e84 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2584e84 ">To manage apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2584e84 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter App, and then select **App Manager**.
2. Click **New Lightning App**, and walk through the New Lightning App wizard.
3. On the App Details and Branding page, give your app a name and description, set its primary branding color, and give it a logo.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)
    
    Tip The app description displays alongside the icon in the App Launcher. Make the description meaningful to your users.
4. On the App Options page, select **Console navigation**. If you want to use Lightning Service Setup, select **Include Service Setup**. Service Setup is available only in orgs created before Spring '26.
5. On the Utility Bar page, add any utilities that you want your console users to work with.
6. On the Select Items page, add the items you want to include in the console app.
7. On the Navigation Rules page, determine how you want records to open in your console app. Choose an object and decide whether it opens as a workspace tab or as a subtab of a related record.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_tip.png)
    
    Tip Use navigation rules to keep your console users efficient. For example, define a rule so that when a user clicks a contact, it opens as a subtab of that contact’s related account.
8. On the Assign to User Profiles page, select the profiles you want to access the console app.
9. Save your work.

#### See Also

- [Who Can Access Lightning Console Apps?](https://help.salesforce.com/s/articleView?id=service.console_lex_access.htm&release=264.0.0&type=5 "To access and use a Lightning console app, users must have the Lightning Console User permission and their profile must be added to the Lightning console app.")
- [Customize Lightning Pages for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_pages.htm&release=264.0.0&type=5 "Use the Lightning App Builder to create custom Lightning pages to ensure that your console users always have the records they need in a layout that works best for them.")
- [Customize Your Lightning Console App with Utilities](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_utilities.htm&release=264.0.0&type=5 "The utility bar is a great way to give your console users quick access to productivity tools, like softphones and History. It appears as a fixed footer in your Lightning console app and opens utilities in docked panels. Some utilities support pop-out, which lets them open in a new browser window.")
- [Lightning Experience Console Limitations](https://help.salesforce.com/s/articleView?id=service.console_lex_limitations.htm&release=264.0.0&type=5 "Learn about the limitations of the console in Lightning Experience, and which features don’t yet have parity with Salesforce Classic console apps.")