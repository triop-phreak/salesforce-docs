---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85aa21e5406c1975b37f57e380229a7668401c605da327ea30793a369f86c3ff
title: Create an Intelligent Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_intelligent_context_create_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16a579dcef676230f117e7e33c6f3a5b68a3dedf4c370f16d7f0e556774f92bd
description: Create an Intelligent Context that helps your agents better understand your queries and respond to them precisely. Select your use case, add sample data, review validation questions, check answer quality, and activate.
products:
  - Data 360
release: "264"
---
# Create an Intelligent Context

Create an Intelligent Context that helps your agents better understand your queries and respond to them precisely. Select your use case, add sample data, review validation questions, check answer quality, and activate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19900e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19900e61 ">To create an intelligent context:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19900e61 "><a name="c360_a_intelligent_context_create_configuration__ul_lm1_dwg_5cc"><!-- --></a>
              <ul id="c360_a_intelligent_context_create_configuration__ul_lm1_dwg_5cc">
                <li>Permission set:<a name="c360_a_intelligent_context_create_configuration__ul_mm1_dwg_5cc"><!-- --></a>
                  <ul id="c360_a_intelligent_context_create_configuration__ul_mm1_dwg_5cc">
                    <li>Data Cloud Architect</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5) in your org.
- Make sure that your org has Data 360 licenses. Intelligent Context isn't available with Customer Data Platform licenses.
- Pick a sample that best represents the queries your users get. Intelligent Context adapts to your sample, so results are quick, contextual, and use fewer credits. After you activate, add the rest of your content.

Intelligent context saves your progress as a draft. To continue later, open the draft from the intelligent context list view.

#### See Also

- [Intelligent Context in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&release=264.0.0&type=5 "Intelligent Context is a guided setup in Data 360 that turns your structured and unstructured data into a search index configuration for your agents. It generates validation questions and scores answer quality, so you review results before you activate.")
- [Billing Considerations for Intelligent Context](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_intelligent_context.htm&release=264.0.0&type=5 "Use of Intelligent Context impacts the consumption of credits in these usage types.")

## Get Started

1. In **Data 360**, go to **Process & Enrich**, and then select **Intelligent Context**.
2. Select **New Configuration**. If asked, confirm to open in a new tab.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning If you change an earlier step, such as your use case or data, the following steps reset, and you complete them again.

## Choose Your Use Case

Your use case guides how intelligent context processes your data and which validation questions it generates.

1. Select the option closest to your goal. If you select **Something Else**, describe what your intelligent context does.
2. Click **Next**.

## Add Data

Add either files or Salesforce data to an intelligent context, not both. To switch between them, remove the data you added first.

1. Add your sample data.
    - To upload files, select **On My Computer**, and then upload up to 30 files, up to 20 MB each. To see supported formats, check **File requirements**.
    - To use Salesforce data, select **In Salesforce**. Select a data space, search for the object that holds your knowledge articles, CRM records, or Data 360 data, and then select up to 30 records as your sample.
2. Click **Next**.
    
    Intelligent Context generates validation questions from your data. This process usually takes about 90 seconds.

## Review Your Validation Questions

After intelligent context generates your validation questions, make sure that the questions reflect your business priorities and the expected answers are correct. Tuning against incorrect answers leads to poor search results.

1. Review each question and expected answer. To change one, select the edit icon. To remove one, select delete.
2. If a question shows **No supporting source**, add the supporting data in the previous step, or keep the question as is.
3. To add questions, click **Add Questions**, and then select **Generate 10 More**, **Import from a File**, or **Write Your Own**. To import, use a CSV file with up to 100 questions, with each question in the first column and its answer in the second.
4. Click **Next**. Every question needs an expected answer before you continue. Use 10 or more questions so the set represents your data.

## Test and Configure Your Intelligent Context

Intelligent Context tries different configurations and keeps the one with the most accurate answers.

1. Select the **View what we tried** dropdown to track progress while you wait.
2. Review the quality level, which is the percentage of validation questions that your intelligent context answers correctly. Users generally activate at High Quality, 80% or higher.
3. To test your intelligent context, select **Ask a test question** and enter your question in the Agentforce panel.
4. Go to **Intelligent Context Settings** and edit the various processing strategies and models, and then click **Apply and Validate**. Review what's being tried while Intelligent Context accommodates your changes.
5. When your desired quality is reached, click **Next**.

## Activate Your Intelligent Context

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note After you activate, you can't reconfigure the settings. You can still add data and connect the intelligent context to agents. To change the settings, clone the intelligent context, edit the draft copy, and activate it. Or delete the intelligent context and create a new one. Each new activation processes and indexes your data again, which [consumes credits](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_intelligent_context.htm&release=264.0.0&type=5 "Use of Intelligent Context impacts the consumption of credits in these usage types.").

1. Enter a unique name and a description, so people and agents can find your intelligent context.
2. To change where your intelligent context lives, expand **Advanced Settings**, and select a data space. Only users with access to the selected data space can use the intelligent context.
3. Click **Activate**, and then confirm.
    
    Intelligent Context indexes your data with your chosen settings. You can leave the page while it activates.