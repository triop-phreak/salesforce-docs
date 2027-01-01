---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101bab13697b6e2778c4d35f0becad2bdc48c22947c01d2b349e5c82a6d33f6f
title: Enable Salesforce Knowledge for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_knowledge_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_knowledge_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a85dd67d266eeb37068a8686d444ef954849d759cea40bb6339e886534f525ec
description: Before you can set up Knowledge, you must enable it in the organization.
products:
  - Health
release: "264"
---
# Enable Salesforce Knowledge for Health Cloud

Before you can set up Knowledge, you must enable it in the organization.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130038e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130038e69 ">To enable Salesforce Knowledge:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130038e69 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

Make sure you’re a Knowledge User and that you don’t have any existing custom objects named Knowledge.

1. From Setup, in the Quick Find box, enter Knowledge, and then select **Knowledge Settings**.
2. Confirm that you understand the impact of enabling Salesforce Knowledge and click Enable Salesforce Knowledge and click **OK** in the dialog box.
3. To select your general settings, click **Edit**.
    1. To enable care coordinators and internal users to edit articles without going to the Article Management tab, select Allow users to create and edit articles from the Articles tab.
    2. Select Activate Validation Status field to add a Validation Status field to all articles.
        
        This way, users can attach approved articles to questions instead of ones that haven’t gone through an approval process.
    3. Select Allow users to add external multimedia content to HTML in the standard editor to allow <iframe> elements in the standard editor to embed multimedia content from Dailymotion, Vimeo, and YouTube.
4. Select Internal App and Customer to show article summaries to customers and internal site members in the article list view.
5. Accept the default settings for Knowledge One options.
6. Choose the **Default Knowledge Base Language**. This is the language your authors will use to write most of the articles. We recommend that your default knowledge base language and your organization's language be the same.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    Current multi-language users can still use an Experience Cloud site. Salesforce Help provides more details on multi-language organizations.
7. Select **Single Language**.
8. Optionally, select Allow users to create an article from a case to let users create a draft article that is attached to the case.
9. Select the option to let users with correct privileges use the standard editor when they create articles. This lets them add links, formatting, and videos to articles.
10. Select a default article type.
11. Optionally, select the options to use profiles to create PDF files on cases and for users to share articles with public URLs.
12. Optionally, select the option to Allow agents to create an article from a reply.
    
    This lets users turn a helpful answer into an article.
    
    1. Select the default article type.
    2. Select an internal user to assign the article to so that it can be evaluated for accuracy.
13. Skip the steps to set up Chatter Questions and Knowledge Statistics.
14. Save your changes.
    
    For more information on setting up Salesforce Knowledge, see the Salesforce Knowledge Implementation Guide or search Salesforce Help.

#### See Also

- [Build Your Knowledge Base in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_parent_admin.htm&type=5&language=en_US)