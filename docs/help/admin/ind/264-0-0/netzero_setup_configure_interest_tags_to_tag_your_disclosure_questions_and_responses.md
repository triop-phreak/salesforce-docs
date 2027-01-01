---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ae2423fe41b58ae5cd5f23de950ef1a3d8d09110f4f12a8604b26ebc6e3fabe
title: Set Up Interest Tags to Tag your Disclosure Questions and Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_configure_interest_tags_to_tag_your_disclosure_questions_and_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_configure_interest_tags_to_tag_your_disclosure_questions_and_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3a9f76269d8dbb767df59eaf2006b70f6b41fda200d51ac5d2f59a4f27b1066
description: Interest tags are used to tag a user’s disclosure questions and response preferences. Search for common interest tags to look for responses when filling out the disclosure questionnaire. Make sure that everyone in your company uses a common interest tag dictionary and records are consistently tagged with terms from that global repository.
products:
  - Net Zero
release: "264"
---
# Set Up Interest Tags to Tag your Disclosure Questions and Responses

Interest tags are used to tag a user’s disclosure questions and response preferences. Search for common interest tags to look for responses when filling out the disclosure questionnaire. Make sure that everyone in your company uses a common interest tag dictionary and records are consistently tagged with terms from that global repository.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d7159e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7159e72 ">To configure interest tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7159e72 ">Access Interest Tags for Financial Services Cloud</td>

          </tr>
        </tbody>
      </table>

1. Set up topics for each of these objects before you set up interest tags:
    
    - Assessment Question
    - Assessment Question Set
    - Assessment Question Response
    - Document Clauses
    - Document Clause Sets
    
    See [Enable Topics for Objects to Use with Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_topics_for_objects.htm&type=5&language=en_US).
2. To tag a user’s disclosure questions and response preferences, set up interest tags.
    
    See [Interest Tags](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_interest_tags.htm).
3. Add the Interest Tags Lightning component to the assessment question pages by using the edit page option so that users can easily add the appropriate tags to the records.
    
    See [Add the Interest Tags Lightning Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_add_the_interest_tags_lightning_component_to_record_pages.htm&release=264.0.0&type=5 "Add the Interest Tags lightning component to record pages so that your users can search for and assign interest tags to client records.").

- **[Add the Interest Tags Lightning Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_add_the_interest_tags_lightning_component_to_record_pages.htm&release=264.0.0&type=5)**  
    Add the Interest Tags lightning component to record pages so that your users can search for and assign interest tags to client records.