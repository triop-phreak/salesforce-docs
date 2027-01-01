---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21f2218603aca6a543407ae8336b81f156517779f12ca170d457a0ff38828f34
title: Create Visualforce Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pages_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pages_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ed0bef04b7dfe80dfea9fe1c68459dd71395b283888a409033c96770dce6840
description: You can create Visualforce pages either by using Visualforce development mode, or by creating pages in Setup.
products:
  - Salesforce Platform
release: "264"
---
# Create Visualforce Pages

You can create Visualforce pages either by using Visualforce development mode, or by creating pages in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9317e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9317e82 ">To create, edit, and set version settings for Visualforce pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9317e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To create a page using the “quick fix” tool available in Visualforce development mode:

1. In your browser, enter a URL in the following form: https://yourSalesforceOrgURL/apex/nameOfNewPage, where the value of yourSalesforceOrgURL is the URL used to access your Salesforce org (for example, MyDomainName.my.salesforce.com) and the value of nameOfNewPage is the value you want to give to the Name field on your page definition.
    
    For example, if you want to create a page called “HelloWorld” and your Salesforce organization uses the URL MyDomainName.my.salesforce.com, enter https://MyDomainName.my.salesforce.com/apex/HelloWorld.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note Page names can’t be longer than 40 characters.
2. Because the page does not yet exist, you are directed to an intermediary page from which you can create your new page. Click **Create page nameOfNewPage** to create the new page. Both the page Name and Label are assigned the nameOfNewPage value you specified in the URL.

#### See Also

- [Enable Development Mode](https://help.salesforce.com/s/articleView?id=platform.pages_dev_mode.htm&release=264.0.0&type=5 "Although you can view and edit Visualforce page definitions on the Visualforce Pages page in Setup, enabling Visualforce development mode is the best way to build Visualforce pages.")
- [View and Edit Visualforce Pages](https://help.salesforce.com/s/articleView?id=platform.pages_edit.htm&release=264.0.0&type=5 "View and edit Visualforce page details, including when it was created, when it was last modified, and the Visualforce markup associated with the page.")
- [Create Visualforce Tabs](https://help.salesforce.com/s/articleView?id=platform.pages_tabs_create.htm&release=264.0.0&type=5 "Build Visualforce tabs so that users can access Visualforce pages from within Salesforce.")

## To Create Pages in Setup:

1. From Setup, enter Visualforce Pages in the Quick Find box, then select **Visualforce Pages**.
2. Click **New**.
3. In the Name text box, enter the text that should appear in the URL as the page name. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.
4. In the Label text box, enter the text that should be used to identify the page in Setup tools, such as when defining custom tabs, or overriding standard buttons.
5. In the Name text box, enter the text that should be used to identify the page in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.
6. In the Description text box, specify an optional description of the page.
7. Select **Available for Salesforce mobile apps** to enable Visualforce tabs associated with the Visualforce page to be displayed in the Salesforce mobile app. This checkbox is available for pages set to API version 27.0 and later.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note
    
    Standard object tabs that are overridden with a Visualforce page aren’t supported in the Salesforce mobile app, even if you select the **Available for Salesforce mobile apps** option for the page. The default Salesforce app page for the object is displayed instead of the Visualforce page.
8. Select **Require CSRF protection on GET requests** to enable Cross Site Request Forgery (CSRF) protection for GET requests for the page. When checked, it protects against CSRF attacks by modifying the page to require a CSRF confirmation token, a random string of characters in the URL parameters. With every GET request, Visualforce checks the validity of this string of characters and doesn’t load the page unless the value found matches the value expected.
9. Check this box if the page performs any DML operation when it’s initially loaded. When checked, all links to this page need a CSRF token added to the URL query string parameters. This checkbox is available for pages set to API version 28.0 and later.
10. In the Visualforce Markup text box, enter Visualforce markup for the page. A single page can hold up to 1 MB of text, or approximately 1,000,000 characters.
11. Click **Version Settings** to specify the version of Visualforce and the API used with this page. You can also specify versions for any managed packages installed in your organization.
12. Click **Save** to save your changes and return to the Visualforce detail screen, or click **Quick Save** to save your changes and continue editing your page. Your Visualforce markup must be valid before you can save your page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note Though your Visualforce markup can be edited from this part of Setup, to see the results of your edits you have to navigate to the URL of your page. For that reason, most developers prefer to work with development mode enabled so they can view and edit pages in a single window.

Once your page has been created, you can access it by clicking **Preview**. You can also view it manually by entering a URL in the following form: http://yourSalesforceOrgURL/apex/nameOfNewPage, where the value of yourSalesforceOrgURL is your Salesforce organization’s URL (for example, MyDomainName.my.salesforce.com) and the value of nameOfNewPage is the value of the Name field on your page definition.