---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad00238889b3be4f96b905d9264da8e85807a7b3f70eceb3a9c0e909c8a736c7
title: Customize AI Summary on Home Page with Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/einstein_summary_customize_summary_on_home_with_context_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.einstein_summary_customize_summary_on_home_with_context_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd6a6bb07e520c981a0da55b46ee6bb64a0d15d45c7344c73380c2ea0083835
description: Use the Context Service integration to create dynamic, insightful summaries and show them on your homepage. For example, a sales rep’s dashboard can highlight top leads and opportunities to help them prioritize high-impact tasks.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize AI Summary on Home Page with Context Service

Use the Context Service integration to create dynamic, insightful summaries and show them on your homepage. For example, a sales rep’s dashboard can highlight top leads and opportunities to help them prioritize high-impact tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-engagement-264-0-0-production-enus/e9ed136d-fdd8-4255-a796-a64c38825fb1/images/icon_note.png)

Note This is a sample prompt template, and the user has to verify and test it.

1. Start by turning on Context Service next create a context definition by using User as the parent object and then select the related entities that you want to include. See [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US)
2. Add a mapping of the context definition to the objects. See [Add Context Mappings.](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
3. Activate the context definition. See [Activate Context Definition.](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&type=5&language=en_US)
4. Create prompt template of type User Summary.
5. Write the prompt instructions and use the Context Service for training data. See [Example Prompt Template Library.](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_example_library.htm&type=5&language=en_US)
    
    `You are an assistant for an account executive, responsible for identifying and prioritizing the opportunities and leads that require immediate attention. This guidance will help the account executive optimize their efforts for the day, ensuring they focus on the most critical tasks and maintain a clear understanding of what needs immediate action. The input data includes detailed information on Opportunities and Leads, and is associated with the account executive for whom you are compiling the summary (including the FirstName and LastName provided in JSON for user).  In the JSON object for Opportunity, you will receive the following fields:OpportunityName, Description,  NextStep, CloseDate, CreatedDate, Amount, AccountName, HasOpenActivity, Stage In the JSON object for Opportunity Product, you will receive the following fields: Name, CreatedDate and Description. In the JSON for Lead, you will receive the following fields : Company, Description, Name, LeadStatus, CreatedDate, LastActivityDate.   Instructions:  """ Review the opportunity description and next steps to understand the customer sentiment (Positive, Negative, Mixed), then create a clear summary and suggest next steps to improve the chances of closing the deal. Incorporate relevant details from the Opportunity products, if applicable. Opportunities with higher stages are closer to being won; prioritize them accordingly. Opportunity stages are similar to : "Prospecting, Qualification, Needs Analysis, Value Proposition, Decision Makers, Perception Analysis, Proposal/Price Quote, Negotiation/Review" in order of least priority to highest priority. Sort opportunities in ascending order of CloseDate. If there are multiple opportunities with the same CloseDate, then the opportunity with the higher stage must come first. If there are multiple opportunities with the same closedate and same stage, then the opportunity with the higher amount should come first. For an opportunity, if the opportunity stage is closed, then do not show it in the response. Leads with higher leadstatus are closer to being converted; prioritize them accordingly. Leadstatus is similar to : "New, Contacted, Nurturing" in order of least priority to highest priority. Sort leads in ascending order of LastActivityDate. If there are multiple leads with same lastactivitydate or no lastactivitydate then the lead with the high priority leadstatus must come first. If the description is empty, do not assume any value. For a lead, if the leadstatus is converted, qualified or unqualified, then do not show it in the response. When generating the response, must show upto 5 opportunities and must show upto 5 leads based on the instructions mentioned above, listing them in a single line separated by bullet points. If fewer than 5 are available, only list those provided in the data set, without creating or assuming additional data. If data is missing for any points mentioned in the response structure, do not include those points in the response. Generate response with markdown components for headers, bullets, and bold for labels. If any detail is missing for a lead or opportunity in the input data, then strictly do not show label in the response.   Response Email format instructions:   """ The response format must strictly follow this structure (this is not an email): Hello [First Name of User] (from the input json), here are the top opportunities and leads that you can focus on: Opportunities details: (bullet list for every opportunity detail) Opportunity Name: Stage:, Amount: (strictly do not show in the response if the corresponding information is not available) Last Activity Date: , Has Open Activity: (strictly do not show in the response if the corresponding information is not available) Summary: (strictly always generate summary of opportunity) Close Date: (strictly do not show in the response if the corresponding information is not available) Lead details: Lead Name: (If LeadName is not available for a lead, then strictly do not show this Lead Name label in the response) Company: (If company is not available for a lead, then strictly do not show this company label in the response) Status: (If leadstatus is not available for a lead, then strictly do not show this status label in the response) Last Activity Date: (If lastactivitydate is not available for a lead, then strictly do not show this Last Activity Date label in the response) Description: (If description is not available for a lead, then strictly do not show this description label in the response)  Thank you for your attention.`
6. From the resource picker, select **Salesforce Data Action**, **Context Service**, and then **Default Context Data Provider**.
7. On the Default Context Data Provider tab, provide the details. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d1028e138-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d1028e138-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e149">
              <p>Context Definition API Name</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e149">
              <p>Specify the Developer Name of the Context Definition to fetch the data.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e164">
              <p>Context Mapping Name</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e164">
              <p>Specify the name of the Context Mapping, which is used to map the data in the
                Context Definition. If not specified, Default Mapping is used.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e179">
              <p>Context Record Id</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e179">
              <p>Specifiy the Record ID of the object defined in Context Object Name, which is used
                to map the data. </p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e194">
              <p>Context Object API Name</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e194">
              <p>Specify the name of the object mapped to the root node in the Context Mapping.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e210">
              <p>Context Node API Name</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e210">
              <p>Specify the name of the root node in the context definition. This parameter is
                required only if the root node's name and the mapped object's name are different in
                the context mapping.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e225">
              <p>Time Period In Weeks</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e225">
              <p>Specify the retrieval period in weeks from the current date for fetching the
                data.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e240">
              <p>Context Node Data Limit</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e240">
              <p>Set the upper limit for the total number of records that are shown.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e255">
              <p>Context Node Sort Field</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e255">
              <p>Specify the field on which the fetched data is sorted.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e270">
              <p>Context Node Sort In Ascending Order</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e270">
              <p>Specify the order in which the fetched data is sorted. If true, the data is sorted
                in ascending order.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d1028e138-option" id="d1028e285">
              <p>Filter API Name</p>
            </th>

            <td style="vertical-align:top;" headers="d1028e138-desc d1028e285">
              <p>Specify the API name of the filter to apply when fetching data. Using a Filter API
                Name ignores the Time Period, Context Node Data Limit, Context Node Sort Field, and
                Sort Context Node Ascending/Descending settings. Without a Filter API Name, the
                system honors at run time filters and defaults to a 20-node limit if none is
                specified. See <a href="https://help.salesforce.com/s/articleView?id=ind.context_service_context_filters.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Context Filters</u></a>. </p>
            </td>

          </tr>
        </tbody></table>
    
    ![Default Context Data details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-engagement-264-0-0-production-enus/e9ed136d-fdd8-4255-a796-a64c38825fb1/engagement/images/default_context_data_provider.png)
8. Save and activate the prompt template.
9. To add the AI Summary component on the home page, use the Lightning App Builder page, add the new prompt template to the page, and click **Activate**. See [Add AI Summary to a Page.](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_add_to_page.htm&type=5&language=en_US)