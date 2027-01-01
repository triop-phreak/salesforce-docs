---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7f60405d590a485b85280ac443601afa3f14297a69d904e880b82be49b5080c
title: Manage Knowledge Articles for Service Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_create_and_link_knowledge_articles_to_service_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_create_and_link_knowledge_articles_to_service_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e62e82094127c446a92f835812ca6c5656dfa5a794745c3509ba400710d58a74
description: Create and publish a knowledge article from a Service Request record, or link an existing article to the record. Service reps use linked articles while working on the request.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Knowledge Articles for Service Requests

Create and publish a knowledge article from a Service Request record, or link an existing article to the record. Service reps use linked articles while working on the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions with Unified Catalog and Salesforce Knowledge</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6089e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6089e71 ">To create, publish, and link knowledge articles for Service Request records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6089e71 ">Knowledge User license AND Unified Catalog Admin</td>

          </tr>
        </tbody>
      </table>

Before managing articles, see [Enable Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&type=5&language=en_US). In Lightning Experience, use Lightning App Builder to add the Knowledge component to the Service Request Lightning page.

Use these procedures to manage knowledge articles associated with an existing Service Request record. To suggest articles to requestors during request intake, see [Add Knowledge Articles to a Service Process](https://help.salesforce.com/s/articleView?id=ind.uc_map_knowledge_articles.htm&release=264.0.0&type=5 "Add existing knowledge articles to a service process so that requestors can review relevant information during request intake before submitting a service catalog request.").

## Create and Publish a Knowledge Article

1. In the Knowledge section of a Service Request record, click **New Article**.
2. On the New Knowledge page, enter a title and URL name.
3. Save your knowledge article.
    
    The knowledge article is created with the Draft status.
4. From the App Launcher, search for and select **Knowledge**.
5. On the Knowledge page, select the article from the Draft Articles list, and then click **Publish**.
6. Review the publication details, and then confirm publication.

The published knowledge article is ready to link to Service Request records.

## Link a Knowledge Article to a Service Request

1. Open the Service Request record to which you want to link a knowledge article.
2. In the Knowledge section, search for and select the knowledge article.
3. Open the row action menu for the article, and then select **Attach**.
    
    The article is linked to the Service Request record and appears on the Related tab of the record.
4. On the Related tab, click the article to open its record page.

The Related tab of the article record shows the linked Service Request records.