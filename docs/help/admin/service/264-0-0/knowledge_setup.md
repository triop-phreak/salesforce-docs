---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d4dd12b27d72db2b0c3ab4f3163368e220071e416e235312609651b1f90da28
title: Build Your Knowledge Base in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00342e2c1327e867aece70ef3879b270c8c78691d16c6b791afa29c245c0aa48
description: Create a library of knowledge articles in Salesforce Classic. Before you get started, assign Knowledge User licenses to yourself and your team.
products:
  - Service Cloud
release: "264"
---
# Build Your Knowledge Base in Salesforce Classic

Create a library of knowledge articles in Salesforce Classic. Before you get started, assign Knowledge User licenses to yourself and your team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18254e59">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18254e59 ">To enable Salesforce Knowledge:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18254e59 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important

To maintain access to Knowledge, you or your admin must run the [Lightning Knowledge Migration Tool](https://help.salesforce.com/s/articleView?id=service.knowledge_migration_tool.htm&type=5&language=en_US) before June 1, 2025. All orgs are required to migrate from Classic Knowledge to Lightning Knowledge.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Not sure if you heard… Knowledge is available in Lightning Experience! To save yourself time and enjoy the full power of the Salesforce platform, we recommend getting started with [Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_parent_admin.htm&release=264.0.0&type=5 "Manage your knowledge base in Lightning Experience. With Lightning Knowledge, you get the benefits of standard objects that work like other Salesforce objects."). Going forward, new features are available exclusively in Lightning Knowledge.

To ensure that your organization has Knowledge User licenses, from Setup, enter Company in the Quick Find box, then select **Company Information**. Knowledge User licenses are listed near the bottom of the page, in the Feature Licenses related list.

To ensure that you are a Salesforce Knowledge user, from your personal settings, enter Personal in the Quick Find box, then select **Personal Information**. The Knowledge User checkbox is in the second column of the User Detail section.

To enable Salesforce Knowledge, from Setup, enter Knowledge in the Quick Find box, then select **Knowledge Settings**. Confirm that you want to enable Salesforce Knowledge and click **Enable Knowledge**. If your org doesn’t have an article type, a default article type is created.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you enabled Knowledge before Spring ’16 you must create an article type first. After the Spring ‘16 release, you no longer need to create an article type first.

- **[Plan Your Knowledge Base in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.knowledge_customizing.htm&release=264.0.0&type=5)**  
    It's important that you consider your individual company’s needs while you develop a strategy for capturing and publishing your support team’s expertise. With a robust knowledge base, customers receive service faster or even solve their own issues.
- **[Knowledge Article Types](https://help.salesforce.com/s/articleView?id=service.knowledge_article_types_manage.htm&release=264.0.0&type=5)**  
    Article types, such as FAQs and Tutorials, provide the format and structure to control how an article displays for each audience, known as a channel. For each article type you can create custom fields, customize the layout by adding or removing sections and fields, and choose a template for each channel. You can also create workflow rules and approval processes to help your organization track and manage article creation and publication.
- **[Classic Knowledge User Access](https://help.salesforce.com/s/articleView?id=service.knowledge_setup_users.htm&release=264.0.0&type=5)**  
    Specify which support reps in your company are Classic Knowledge users and give them access to article actions. Create user profiles with the user permissions they need, and then assign them to these profiles.
- **[Set Up the Knowledge One Widget](https://help.salesforce.com/s/articleView?id=service.knowledge_widget_setup.htm&release=264.0.0&type=5)**  
    Knowledge One is available as a widget that you can plug in to the Salesforce Console for Service or Salesforce Console for Sales. If you are using the Knowledge tab, you get the same easy-to-use interface for articles and external sources on cases and within the Salesforce Console for Service. You can search, send, and create articles, all without leaving the case.
- **[Articles or Knowledge Tab](https://help.salesforce.com/s/articleView?id=service.knowledge_articles.htm&release=264.0.0&type=5)**  
    Find out which Salesforce Knowledge tab you are using and what you can do on each.
- **[Example Apex for Submitting Articles from Cases](https://help.salesforce.com/s/articleView?id=service.knowledge_caseclose_apex.htm&release=264.0.0&type=5)**  
    If your organization allows customer-support reps to create Salesforce Knowledge articles while closing a case, you can use Apex to pre-populate fields on draft articles. To do so, create an Apex class and assign it to the case article type using the example below as a guide.
- **[Use Videos from Any Provider with a Custom Visualforce Page](https://help.salesforce.com/s/articleView?id=service.knowledge_admin_tricks_examples_videos.htm&release=264.0.0&type=5)**  
    Using a custom Visualforce page and the HTML editor, you can insert videos from any provider into your Salesforce Knowledge articles.

#### See Also

- [Salesforce Knowledge Help and Resources](https://help.salesforce.com/s/articleView?id=service.knowledge_map.htm&release=264.0.0&type=5 "Find the information you need about Salesforce Knowledge. Explore help documentation, developer documentation, and Trailhead modules.")
- [Salesforce Knowledge Guide (Classic)](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_knowledge_implementation_guide.pdf)