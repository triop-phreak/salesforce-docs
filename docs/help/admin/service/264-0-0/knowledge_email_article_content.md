---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c3f0237dfa6e6bcaffd52ce9b8878c78dcd10a9a9188735b77221dcc285c266
title: Set Up Actions to Insert Articles to Case Publishers in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_email_article_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_email_article_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff77050333883fcbc0233d6d6a3dd92667ebe63a14229744257827291c2682ec
description: When using Knowledge in Salesforce Classic, support reps can send an article’s content embedded in the body of the email, a social post, or the Experience Cloud site publisher. Create a communication channel mapping to choose which article fields are included for each article type. Instead of sending a URL, your customers can then access the information without going to a website. Support reps can send articles that are not published publicly without rewriting or copying an internal article. By using permissions, admins can let specific support reps choose which internal articles to share externally while others can send only published, external articles.
products:
  - Service Cloud
release: "264"
---
# Set Up Actions to Insert Articles to Case Publishers in Salesforce Classic

When using Knowledge in Salesforce Classic, support reps can send an article’s content embedded in the body of the email, a social post, or the Experience Cloud site publisher. Create a communication channel mapping to choose which article fields are included for each article type. Instead of sending a URL, your customers can then access the information without going to a website. Support reps can send articles that are not published publicly without rewriting or copying an internal article. By using permissions, admins can let specific support reps choose which internal articles to share externally while others can send only published, external articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104463e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104463e63 ">To administer Salesforce Knowledge and create, edit, and delete page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104463e63 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104463e63 ">To send article content in emails in Classic Knowledge:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104463e63 ">
              <p style="margin-bottom:0;">Edit on cases AND read on Knowledge articles</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104463e63 ">To send internal content in emails in Classic Knowledge:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104463e63 ">
              <p>Enable <strong class="uicontrol">Share internal Knowledge articles externally</strong></p>
              <p>AND</p>
              <p style="margin-bottom:0;">Enable <strong class="uicontrol">Attaching articles inline</strong></p>
            </td>

          </tr>
        </tbody>
      </table>

Email-to-case must be enabled. The case page layout has the SendEmail action. An HTML Body or Text field must be in the SendEmail layout.

1. From the object management settings for cases, go to Page Layouts.
2. How you access the Case Feed Settings page depends on what kind of page layout you're working with.
    
    - For a layout in the Case Page Layouts section, click **Edit**, and then click **Feed View** in the page layout editor.
    - For a layout in the Page Layouts for Case Feed Users section, click the down arrow and choose Edit feed view. (This section appears only for organizations created before Spring '14.)
    
    If you've already opted to use the advanced page layout editor to configure the publisher for a layout, choose Edit detail view to add, change, or remove actions.
3. Under Articles Tool Settings, select **Enable attaching articles inline**.
4. (Optional) Under Administrative Permissions, select **Share internal Knowledge articles, externally**.
5. Click **Save**.
6. From Setup, enter Knowledge Article Types in the Quick Find box, then select **Knowledge Article Types**.
7. Click the label or name of the article type you want to share via email.
8. Under Communication Channel Mappings, click **New** or **Edit**.
9. Enter a label and name.
10. Add **Email** to the Selected Channels list.
11. Add the fields to include in the body of an email.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note You can’t include smart links in the email, and the following fields are not supported:
    
    - ArticleType
    - isDeleted
    - Language
    - MultiPicklist
    - Picklist
    - Publication Status
    - Source
    - Validation Status
12. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example

While solving customer cases, support reps with the permission can insert article content into the body of an email. Anywhere support reps can attach articles to cases, such as the Knowledge One sidebar in the Salesforce Console, the Articles list in the case feed, the Article widget, or the suggested articles in a Knowledge One search, they can email any article of that type within the body of an email by selecting **Email article with HTML** in the action dropdown. The article content is inserted at top of email thread or wherever the support rep left their cursor. When an article has been emailed, an envelope icon appears to the left of the title. When the article has files that exceed the 10-mb attachment limit, support reps are asked to select which files to attach and retry sending the email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If rich text is not enabled on your case feed layout for the article type, only article text is embedded into the email and the action changes to **Email article text only**.

#### See Also

- [Article Type Page Layouts](https://help.salesforce.com/s/articleView?id=service.knowledge_article_layouts_create.htm&release=264.0.0&type=5 "Article-type layouts determine which fields support rep can view and edit when entering data for an article. They also determine which sections appear when users view articles. The article-type template defines the format of the article, for example whether layout sections display as subtabs or as a single page with links. You can apply a layout per profile per article type. Therefore, you can display more sensitive fields of the same article to only those support reps with the correct profile.")
- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")