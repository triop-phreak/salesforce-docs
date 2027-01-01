---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9af5d82b529649b0c2c1685eaaba20ce43e7f7f91101329c339bde991abdca6
title: Set Up Service Replies for Email and Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reply_recs_service_replies_email_prompt_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reply_recs_service_replies_email_prompt_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 511ae60d7c32763aa33a169de29b025b310370c68e9e04b97bc58fd10b94cad3
description: Customize and refine your Einstein Service Replies for Email prompt template in Prompt Builder to maximize its use for service reps during case resolution.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Service Replies for Email and Prompt Builder

Customize and refine your Einstein Service Replies for Email prompt template in Prompt Builder to maximize its use for service reps during case resolution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85940e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85940e57 ">To access and run prompt templates outside Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85940e57 ">Prompt Template User permission set</td>

          </tr>
        </tbody>
      </table>

If you haven’t already [set up Service Replies for Email](https://help.salesforce.com/s/articleView?id=service.reply_recs_service_replies_email_setup.htm&language=en_US&type=5) and [turn on Service AI Grounding](https://help.salesforce.com/s/articleView?id=service.einstein_generative_ai_enable_grounding.htm&language=en_US&type=5).

The Service Replies for Email default template is there by default and always active. The prompt template name changes when you create a template.

1. To modify the Einstein Service Replies for Email template, select **Go to Prompt Builder**, and then select the Service Replies for Email default template.
    
    In the template, you see the getGrndDataServiceRepliesEmail action which finds and returns data from case and knowledge article record fields to ground generated emails on.
2. To test your template, place inputs such as a knowledge article ID or number and case to ground on. You can select from a menu of cases but must manually type in a knowledge article ID or number to ground on, because it’s a custom object. Two methods for locating your knowledge article ID or number are available.
    1. Select an article, go to the URL, and copy the ID that starts with KA and contains 18 total characters.
    2. Select the article number that contains 9 numbers.
3. (Optional) Translate your preview response into one of the preview languages: Dutch (Netherlands), English, French, German, Italian, Japanese, Portuguese (Brazilian), Spanish, Spanish (Mexican), and Swedish.
4. Select **Preview**.
5. If the response isn’t what you’re looking for and you want to add more instructions, create a template by selecting **Save As**.
6. Enter your name in the prompt template name field. The API name populates automatically. Optionally, include a template description. Then select **Save As**.
7. To further customize the default prompt template, add instructions directly in the Prompt Template Workshop field such as End the email with a quote. See [Review, Revise, and Repeat: Ensure That a Prompt Template Is Effective](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&type=5&language=en_US).
8. To save your prompt template, click **Save**, and then **Activate it**.

When you select and open a case, Einstein uses the prompt template you've crafted to generate more refined and targeted responses for your cases.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important If you replace the default grounding with a custom retriever, map the retriever to filter on the knowledge article Id field, not article number. At runtime, Service Replies for Email passes the knowledge article Id into the retriever. A retriever filtered on article number returns 0 results in the email composer, even though article number is selectable in the filter picker. Prompt Template Preview doesn’t reflect this runtime behavior. In Preview you provide the article ID or number manually, so a template that works in Preview can still return no results at runtime if its retriever is filtered on the wrong field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note When you change the default template, we can’t always provide support for any errors or issues that occur as a result.

#### See Also

- [Enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&type=5&language=en_US)