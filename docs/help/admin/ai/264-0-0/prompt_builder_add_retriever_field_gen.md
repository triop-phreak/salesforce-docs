---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae4f70db5b5ea915a8e943491083728c68bc5250e10efc5055ad0c287a55ba1a
title: Add a Retriever to a Field Generation Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_add_retriever_field_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_retriever_field_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 702c7928d295a994a42f356e1da264621486e17488066cf3de7294ea0d2889ef
description: Add a retriever to a field generation prompt template by selecting it from the Resource field.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add a Retriever to a Field Generation Prompt Template

Add a retriever to a field generation prompt template by selecting it from the Resource field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150986e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150986e63 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150986e63 ">
              <p>Prompt Template Manager permission set</p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates</li>

              </ul>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150986e63 ">To create and manage retrievers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150986e63 ">Data Cloud permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150986e63 ">To run prompts with Einstein Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150986e63 ">Data Cloud User permission set</td>

          </tr>
        </tbody>
      </table>

This topic walks through the steps to create and preview a prompt template that uses an Einstein Search retriever to create an account description. You must create a retriever in AI Models (formerly Einstein Studio) before you can use it in a prompt template. See [Use a Custom Retriever](https://help.salesforce.com/s/articleView?id=ai.data_library_custom_retriever.htm&language=en_US) for more information. This example uses a custom retriever named ESearchAccountDescription to search through an internal knowledge store of account description information stored as unstructured data.

1. In Prompt Builder, create a prompt template and select **Field Generation** from the Prompt Template Type dropdown.
2. Enter a Prompt Template Name and Description.
3. Define a resource. In this example, we select **Account** for the Object, and **Account Description** for the Object Field.
4. Click **Next** to go to the Prompt Template Workspace.
5. In the [Example Prompt Template Library](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_use_example_library.htm&release=264.0.0&type=5 "To get started with Prompt Builder, customize one of the example prompt templates from the library."), find the Field Generation prompt template Draft an Account Description. Copy and paste this template into the Prompt Template Workspace.
    
    In the instructions, add the text, Use the following information that’s related to the account:
6. In the Prompt section, type **@** or click **Insert Resource**, click **Retrievers**, and click **Configure Retrievers +**.
7. Select the retriever you want to add to the prompt template.
8. Optionally, change retriever settings in the Template Settings side panel.
    1. **Descriptors**: Change the **Label** and **Description** for this retriever in your prompt template.
    2. **Search Text**: Focus your search by specifying additional criteria. Select a resource or specify search text.
    3. **Output Fields**: If available for the selected retriever, select one or more returned fields of data to ground your prompt.
    4. **Number of Results**: If available for the selected retriever, specify the maximum number of retrieved results.
9. Click **Apply and Insert**.
    
    After adding the retriever to the prompt template, you can customize the search parameters in the Preview Settings panel.
10. In the Preview Settings panel, click the Search Text field and type or select your query.
    
    In this example, we type `account name:` in the search text. Next, we find and select the Account Name resource in the search field. Then, we type `account industry:` in the search text and find and select Account Industry in the search field.
    
    Our final Search Text looks like this:
    
    account name: Input.Account.Name
    
    account industry: Input.Account.Industry
11. Select the Number of Results. We use 10 for this example.
12. Click **Save**.
13. Run the prompt template and see the LLM-generated description.
    1. Click the Preview Settings button.
    2. Under Inputs, search for and select an account in the Accounts search bar.
    3. In the Configure Response and Display sections, verify that Generate Response, Display Prompt, and Display Resolution are selected or deselected based on what you want to test.
    4. Click **Preview**. Review the response.

#### See Also

- [_Trailhead_: Retrieval Augmented Generation: Quick Look](https://trailhead.salesforce.com/content/learn/modules/retrieval-augmented-generation-quick-look)