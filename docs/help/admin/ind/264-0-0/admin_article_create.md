---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1114207807d51ded20e7cab6a3127b64e7c722982f50e710f7fa515bf9863fae
title: Drive Learning with Protocols and Articles in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_article_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_article_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79a0f81bf40029304ed12f06d29a2ab9119dfc87d48e083f3862135b0d68004
description: Salesforce Knowledge lets you easily create and manage content and make it available to other healthcare providers and to the patient and care team members. An article can contain the protocols you use to manage conditions or can hold educational materials you send to patients. You can write, edit, publish, and archive articles using the Article Management tab or find and view published articles using the Articles tab.
products:
  - Health
release: "264"
---
# Drive Learning with Protocols and Articles in Health Cloud

Salesforce Knowledge lets you easily create and manage content and make it available to other healthcare providers and to the patient and care team members. An article can contain the protocols you use to manage conditions or can hold educational materials you send to patients. You can write, edit, publish, and archive articles using the Article Management tab or find and view published articles using the Articles tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200190e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200190e66 ">To create articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200190e66 ">
              <p>Manage Articles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Read on the article type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200190e66 ">To edit draft articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200190e66 ">
              <p>Manage Articles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read and Edit on the article type</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200190e66 ">To edit published or archived articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200190e66 ">
              <p>Manage Articles</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create, Read, and Edit on the article type</p>
            </td>

          </tr>
        </tbody>
      </table>

Authors create articles by selecting an article type, writing content, and selecting where it should be published. You create both articles and protocols from the Article Management tab, but you select a different article type depending on the content you want to create.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note It’s possible that not everyone in your organization will have the license type or permissions to create articles and protocols for your patients and care coordinators. Contact your Salesforce administrator for access to the Article Management tab. You can also make the Article Management tab visible to a user’s profile.

1. On the Article Management tab, click **New**.
2. If your organization supports multiple languages, choose the language for the article.
3. Choose an article type, enter the article title, and click **OK**.
4. Edit the article's fields, and select a validation status. If your article contains a rich text area field, you can add some formatting such as bulleted lists, links, and images.
5. Optionally, if your organization uses data categories, select the categories to associate with your article:
    
    - Click **Edit** next to a category group to open the category selection dialog box.
    - In the Available Categories list, expand the category hierarchy to select a category.
    - Click **Add** to move a selected category to the Selected Categories list.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note You can’t add both a category and its child categories to the Selected Categories list. When you add a category to an article:
        
        - Child categories in the Available Categories list are unavailable unless you remove the parent from the Selected Categories list.
        - Child categories in the Selected Categories list disappear from that list.
        
        Users searching for articles can find them by selecting an exact category or by selecting a parent or child category.
    - Click **OK**.
6. Select the audience you want to publish the article to:
    
    - Internal App: Salesforce Experience Cloud users can access articles in the Articles tab depending on their role visibility.
    - Customer: Customers can access articles if the Articles tab is available in an Experience site. Customer users inherit the role visibility of the manager on the account. The article is available only to users with Customer Community licenses or Customer Community Plus licenses.
    - Partner: Partners can access articles if the Articles tab is available in an Experience Cloud site. Partner users inherit the role visibility of the manager on the account. In an Experience Cloud site, the article is available only to users with Partner Community licenses.
    - Public Knowledge Base: Articles can be made available to anonymous users by creating a public knowledge base using the _Sample Public Knowledge Base for Salesforce Knowledge_ app from the AppExchange.
    - Your own website: Articles can be made available to users through your company website.
7. Click **Quick Save** to save your changes and remain on this page. Alternatively, click **Save** to save your changes, close the article, and go to the Article Management tab.
8. Click **Publish...** when the content is ready to be published.
9. Select Publish article(s) now or Schedule publication on to choose the date to publish the article.
10. If the article has previously been published, select the Flag as new version checkbox to make the new article icon (![New Article](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/new.gif)) display next to your article in the selected channels. Users from these channels can see that this article has been modified since the last time they’ve read it. This checkbox is not available when you publish an article for the first time, as the icon displays by default for new articles.
11. Click **OK**.
    
    Articles you scheduled for publication at a later date continue to appear in the Draft Articles filter, now with the pending icon (![Pending Publication](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/pending.gif)) next to the article title. Hover over the icon to see the publication date.