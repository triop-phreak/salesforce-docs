---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f521c952d29a024d0eb1fd5a169d602867f1a29037428509a5854e658386b3c6
title: Share Article URLs in Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_agent_public_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_agent_public_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7a56dbf33153ba58cad4218e6a6a4141ed180280f4c7d78783ceab202927195
description: Insert links to articles from a Salesforce or Experience Cloud site into the case feed. In Lightning Experience, you can share article URLs in emails, social posts, and chat and messaging conversations. In Salesforce Classic, you can send article URLs in the email, social, and Experience Cloud publishers.
products:
  - Service Cloud
release: "264"
---
# Share Article URLs in Channels

Insert links to articles from a Salesforce or Experience Cloud site into the case feed. In Lightning Experience, you can share article URLs in emails, social posts, and chat and messaging conversations. In Salesforce Classic, you can send article URLs in the email, social, and Experience Cloud publishers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16670e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16670e56 ">To share article links in the case feed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16670e56 ">
              <p>Edit on Case</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read on Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

To share Salesforce or Experience Cloud site URLs for articles in the case feed, the Knowledge component must be in your Ligntning page or, in Salesforce Classic, in the Service Console. You must also have either a Salesforce Site or an Experience Cloud site configured.

Your org must have the relevant channel configured, such as email, social, or chat.

1. From the Knowledge component or articles related list, select one of these actions:
    
    1. To insert URLs in Salesforce Classic, select **Attach and share article** or **Share article** for the Salesforce or Experience Cloud site you want. Email is the default action, but you can switch to the social or Experience Cloud action in the case feed before inserting the URL.
    2. To insert URLs in emails Lightning Experience, select **Insert URL into Email** and then choose the Salesforce or Experience Cloud site.
    3. To insert URLs in chat and messaging conversations in Lightning Experience, select **Insert URL into Conversation** and then choose the Salesforce or Experience Cloud site.
    4. To insert URLs into social feeds in Lightning Experience, select **Insert URL into Social Post** and then choose the Salesforce or Experience Cloud site.
    
    The article link is inserted at the cursor position.
2. Click **Insert URL**.

Keep these considerations in mind:

- Articles must be published. These actions aren’t available for draft and archived articles.
- Articles must be shared publicly, meaning they are visible in the Public Knowledge Base, or to customers or partners.
- You can post an article link from any Salesforce or Experience Cloud site in the selected list, even if the article isn’t visible in the Salesforce or Experience Cloud site or if the customer doesn’t have access. The support reps must confirm that the article is available in the Salesforce or Experience Cloud site before sharing it with the customer.
- If the article wasn’t attached to the case previously, using these actions adds it to the related list.