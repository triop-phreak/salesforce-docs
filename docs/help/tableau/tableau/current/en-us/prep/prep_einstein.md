---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daee9ca63418692972e2277640b72442320ec0d4285c249ab3188a14fb601d5f
title: Build Tableau Prep flows with Tableau Agent
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_einstein.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1681fa905de8739af5a70c889e93cc976e81b768a5a9c41bf606aa3ce99742c5
description: Build Tableau Prep flows using Tableau Agent generative AI.
---
[Skip to main content](#main-content)

# Build Tableau Prep flows with Tableau Agent

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

_Supported in Tableau Prep Builder and Tableau Prep Web Authoring in Tableau Cloud version 2025.2 and later, and Tableau Server version 2025.3 and later._

Tableau Agent in Tableau Prep is a generative AI feature that can help you clean and transform your data. In prior releases, you could use Tableau Agent to help you create calculated fields as you built your flow. Starting in version 2025.2, you can use Tableau Agent to help you clean your data and build your flow, as well as get help creating calculated fields. This feature is available in Tableau Prep Builder and Tableau Prep Web Authoring in Tableau Cloud and Tableau Server (version 2025.3 and later).

To use Tableau Agent, simply describe what you want to do using natural language like "Split the flight Details field into separate fields for flight, date, class, and price", or "Change the Order date field values to month." Tableau Agent returns a summary about how to accomplish your task, and a suggested set of steps you can apply to your flow, even creating calculations if they are needed.

![Tableau Agent in Tableau Prep showing a plan to clean data in a flow.](/tableau/current/en-us/prep/en-us/Img/prep_en_plan_superstore.png)

As the human at the helm, you can review the suggested steps, and apply each one individually or apply all the steps in the plan. Tableau Agent performs the steps for you, building out your flow and adding the changes to the Changes pane. You can manually interact with any changes Tableau Agent makes, such as editing a calculation or using Undo or Redo, so you're always in control of your flow.

![Tableau Agent in Tableau Prep showing applied steps and changes.](/tableau/current/en-us/prep/en-us/Img/prep_en_plan_superstore_applied.png)

Tableau Agent can perform a single action, for example creating a calculated field, or more complex actions that require multiple steps. Depending on what actions are needed to complete the task, Tableau Agent will either show you the single action that you can review and apply, or return a plan when more complex actions and multiple steps are required. Tableau Agent has a 10 step maximum. If the action requires more than 10 steps to complete, break up your request into multiple questions.

Tableau Agent supports English (en\_US) and a subset of other languages. When using Tableau Agent in Tableau Cloud or Tableau Server (version 2025.3 and later), the language used in the generative AI response is based on the Language set in your My Account Settings. If the setting in your My Account Settings is set to Unspecified, the browser language setting is used instead.

When using Tableau Agent in Tableau Desktop and Tableau Prep Builder, the language used in the generative AI response is based on the language selected in the Help > Choose Language menu. For more information about supported languages, see [AI in Tableau supported languages and locales](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#supported_language).

## Tableau Agent and Trust

Tableau Agent in Tableau Cloud, is built on top of the [Einstein Trust Layer](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust_layer.htm) and inherits all of its security, governance, and Trust capabilities. As you interact with Tableau Agent, neither your data nor your conversations that are sent to the Large Language Model (LLM) are saved to the LLM, and no customer data is ever used to train the model. When you make a request in Tableau Prep, the request is sent to a prompt template created by Tableau. The prompt template requests the LLM to create a plan or set of steps to accomplish your task so that you can review the suggested steps that Tableau Agent returns before applying them to your flow.

Tableau Agent only works with the data sources your flow is connected to, and in the case of Tableau Prep, only the table data for the step that is selected is sent to the prompt and LLM, not all of the data in your flow.

Tableau Agent isn’t aware of any other Tableau data sources, so it can’t suggest relevant content, answer data lineage questions, or answer general-knowledge questions. User-defined policies for row and column level security are respected. The data a user has access to while using Tableau Agent conforms to any row or column-level security policies that you have in place.

When you first open Tableau Agent, it indexes your data to understand the context. This helps Tableau Agent return relevant results based on your questions and your data source. The information it indexes includes column names and data type and 5 sample rows from the table referenced in the flow step.

The Einstein Trust Layer can be used to mask Personally Identifying Information (PII) before it is sent to the LLM using pattern-based data masking. Using machine learning and pattern matching techniques, PII in requests are replaced with generic tokens and then unmasked with original values in the response. For more information about how to configure data masking, see [Select What Data to Mask](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) in the Salesforce help. For an additional layer of protection, the Einstein Trust Layer guarantees that after the request and response are processed by the LLM, the LLM forgets both the request and the response.

If you're using Tableau Agent in Tableau Server (version 2025.3 and later), it doesn't use the Einstein Trust Layer. Instead you connect directly to your Large Language Model provider. For more information, see [AI in Tableau and Trust](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm).

## Tableau Agent billing considerations

When you turn on and use AI in Tableau features, this usage is unmetered, meaning that AI in Tableau features no longer consume credits. This is a change from previous releases.

- Starting in October 2025, AI in Tableau no longer consumes Einstein Request credits for AI usage.
- Starting in October 2026, Audit and Feedback no longer consumes Flex or Data 360 Data Services credits.

When connecting to Tableau Agent in Tableau Server, you’ll use your own LLM provider instance. Any AI tokens will be billed depending on your agreement with your LLM provider, not by Salesforce.

For more information, see [Billing and Consumption for AI in Tableau](https://help.tableau.com/current/tableau/en-us/tableau_gai_usage.htm).

## Tableau Agent for Tableau Prep supported actions

Tableau Agent doesn't have access to all of Tableau Prep's features‌ — ‌yet, but you can still interact with your flow to perform these actions manually. For example, Tableau Agent currently can only build out a flow linearly. If you need to branch your flow, you'll need to do this manually.

Below is the list of transformation actions Tableau Agent can currently support. For information about Tableau Agent limitations, see [Tableau Agent for Tableau Prep limitations](#Tableau) later in this topic.

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Transformation Action
                    </th>
                            <th>Supported by Tableau Agent
                    </th>
                        </tr>
                        <tr>
                            <td>
                                <p><a href="https://help.tableau.com/current/prep/en-us/prep_explore.htm" class="xref">Examine Your Data</a>
                                </p>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>Filter data</p>
                                        <ul>
                                            <li>
                                                <p>Create filter calculations (as part of a flow plan)</p>
                                            </li>
                                            <li>
                                                <p>Filter null values</p>
                                            </li>
                                            <li>
                                                <p>Filter Values by Datetime Range</p>
                                            </li>
                                            <li>
                                                <p>Filter Values by Relative Date Filter</p>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <p>Remove fields</p>
                                    </li>
                                    <li>
                                        <p>Change data types</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/prep/en-us/prep_clean.htm" class="xref">Clean and Shape Data</a>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>Quick cleaning operations</p>
                                        <ul>
                                            <li>
                                                <p>Make Uppercase</p>
                                            </li>
                                            <li>
                                                <p>Make Lowercase</p>
                                            </li>
                                            <li>
                                                <p>Make Titlecase</p>
                                            </li>
                                            <li>
                                                <p>Remove All Spaces</p>
                                            </li>
                                            <li>
                                                <p>Remove Extra Spaces</p>
                                            </li>
                                            <li>
                                                <p>Remove Letters</p>
                                            </li>
                                            <li>
                                                <p>Remove Numbers</p>
                                            </li>
                                            <li>
                                                <p>Remove All Punctuation</p>
                                            </li>
                                            <li>
                                                <p>Trim Spaces</p>
                                            </li>
                                        </ul>
                                    </li>
                                    <li>
                                        <p>Create calculations (individually or as part of a flow plan)</p>
                                    </li>
                                    <li>
                                        <p>Rename fields</p>
                                    </li>
                                    <li>
                                        <p>Convert date format</p>
                                    </li>
                                    <li>
                                        <p>Split values</p>
                                    </li>
                                    <li>
                                        <p>Identify duplicate rows</p>
                                    </li>
                                    <li>
                                        <p>Fill gaps in sequential data</p>
                                        <ul>
                                            <li>
                                                <p>Create <span class="uicontrol">New Rows</span> step to generate the missing rows and set configuration options</p>
                                            </li>
                                        </ul>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/prep/en-us/prep_pivot.htm" class="xref">Pivot Your Data</a>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>Pivot columns to rows</p>
                                    </li>
                                    <li>
                                        <p>Pivot rows to columns</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><a href="https://help.tableau.com/current/prep/en-us/prep_combine.htm" class="xref">Aggregate, Join, or Union Data</a>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>Create aggregation steps</p>
                                    </li>
                                    <li>
                                        <p>Aggregate and group values as part of the aggregation step</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Get started with Tableau Agent

Tableau Agent is available through a conversation pane in the web authoring environment of a Tableau Cloud site or Tableau Server site (starting in version 2025.3), or in Tableau Prep Builder when you are signed into a Tableau Cloud site or Tableau Server site that is configured to enable Tableau Agent.

To access Tableau Agent:

- **Tableau Cloud**: Sign into a Tableau Cloud site that has Tableau+ and a connection to a Salesforce org with Einstein generative AI set up to use Tableau Agent in Tableau Prep. You must also have permissions to access Tableau Agent. For more information, see [Turn On AI in Tableau for Your Site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm).
    
    - If you don't have Tableau+ but want to try Tableau Agent, you can [sign up](https://www.tableau.com/products/trial) for a Tableau Cloud free trial which now includes Tableau Agent features.
- **Tableau Server** (version 2025.3 and later): Sign into a Tableau Server site with AI in Tableau configured and turned on for Tableau Prep. For more information, see [Turn On AI in Your Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).
    
    **Note**: Starting in version 2026.3, if Tableau Server connects to an LLM provider via a custom gateway and uses OAuth authentication, you will need to first open a Tableau workbook on the web where Tableau Agent is turned on, launch Tableau Agent and follow the prompts to sign into your LLM gateway. Then you can navigate back to Tableau Prep to use Tableau Agent.
- **Tableau Prep Builder**: Sign into either a Tableau Cloud site with Tableau+ or a Tableau Server site. AI in Tableau must also be turned on for Tableau Prep.

Tableau Agent can't connect to your data sources, bring in more data for you, optimize sampling, or create Input steps. So start by connecting to your data and bringing the tables you want to work with into the Flow canvas.

### Try Tableau Agent in Tableau Prep for free

_Supported in Tableau Prep Builder and Tableau Prep Web Authoring in Tableau Cloud version 2026.3.1 and later._

If you don’t have Tableau+, but have an existing Tableau Cloud site, you can try Tableau Agent in Tableau Prep for free. Try AI is a 60-day free trial that enables you to explore building flows and transforming your data in Tableau Cloud using all of the same features available to non-trial users described in this topic.

By default, Tableau Agent in Tableau Prep is available for all users on your site. If you want only a subset of your users to be able to test Tableau Agent in Tableau Prep, you can limit access to specific user groups.

Outside of the trial, Tableau Agent in Tableau Prep requires a Tableau+ license edition. After the trial ends, contact your sales representative to purchase a Tableau+ license edition to continue access.

Try AI is the only way to test Tableau Agent in Tableau Prep on an existing Tableau site. Try AI doesn't provide access to other AI in Tableau features, such as Tableau Agent in web authoring or Tableau Agent in Tableau Dashboards. The only way to test those AI in Tableau features is with a trial of a new Tableau Cloud site. For more information, see [Turn on AI in Tableau with a Tableau Cloud new site trial](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#GenAI_trial).

For more information about turning on Try AI for Tableau Prep, see [Try Tableau Agent on an existing site](https://help.tableau.com/current/online/en-us/setup_tabAI_site_setting.htm#try-tableau-agent--on-an-existing-site).

![Tableau Prep flow showing Tableau Agent with the free trial banner showing remaining time left in trial.](/tableau/current/en-us/prep/en-us/Img/prep_en_tab_agent_try_AI.png)

### Launch Tableau Agent

You can launch Tableau Agent from the toolbar in Tableau Prep Builder, from Tableau Prep Web Authoring in Tableau Cloud or Tableau Server (version 2025.3 and later), or from the calculation dialog. For more information about launching Tableau Agent from the calculation dialog, see [Create Calculated Fields with Tableau Agent](#Create) in this topic.

1. In the flow pane, select the Tableau Agent icon from the toolbar next to Alerts.
    
    **Note**: If you don't see the icon, make sure you're signed into a Tableau Cloud site (Server > Sign in in Tableau Prep Builder) or Tableau Server site and AI in Tableau for Prep is turned on. Tableau Cloud requires Tableau+ and you also must have permissions to use Tableau Agent.
    
    ![The Tableau Prep flow pane showing the Tableau Agent icon](/tableau/current/en-us/prep/en-us/Img/prep_en_tab_agent_icon.png)
2. When the pane opens, select Got It to acknowledge the disclaimer and get started. You may need to scroll down to see the button.
    
    ![The Tableau Prep Flow page showing the Tableau Agent pane.](/tableau/current/en-us/prep/en-us/Img/prep_en_tab_agent_launch.png)

### Clean and prepare data with Tableau Agent

_The example in this section uses data from a challenge by [Preppin Data](https://www.preppindata.com/challenges)._

Tableau Agent isn't an open-ended chatbot‌. It only works within your data set and performs a specific set of actions around cleaning and transforming the data in your flow. For example, Tableau Agent can help you split fields, pivot, or aggregate your data, but it can't answer open-ended questions like "Tell me about this flow" or "Tell me more about the Orders table."

**Note**: Currently, Tableau Agent can't run the flow or schedule it to run, create output steps, or help with certain types of steps, like Join, Union, Script or Prediction steps. For more information, see [Tableau Agent for Tableau Prep limitations](#Tableau).

1. In the flow pane, select the step where you want Tableau Agent to apply the cleaning action. Select an Input, cleaning, or other supported step type.
    
    Currently, Tableau Agent works on a step specific basis, so you'll need to first select the step where you want to perform an action. If you want to perform cleaning operations on tables that exists in separate steps, you'll need to do this one step at a time.
2. In the Tableau Agent pane, describe the action you want Tableau Agent to help with.
    
    ![A Tableau Prep flow with the Tableau Agent pane open showing a requested action.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_request.png)
    
    > [!TIP]
    > 
    > To get the best results from Tableau Agent be specific in your request and provide as much detail as possible to help Tableau Agent understand the context. In this example, our field value uses two different delimiters. By including this information in the request "**Can you split the Flight Details field so I have separate fields for Date, Flight Number, From, To, Class, and Price? In the Flight Details field, the "from" and "to" data is shown with a dash. For example "Tokyo-New York".** Tableau Agent can better understand the request and suggest the correct actions.
3. When your request is ready, click the arrow in the text box to pass it to Tableau Agent. Tableau Agent indexes the data in your selected step to evaluate your request against the data. Then the request is passed to a prompt template, which is then passed to the LLM to process and return a plan.
4. Review the steps in the plan by expanding each step.
    
    ![Tableau Prep flow showing the Tableau Agent pane returnign a plan to split a field.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_plan.png)
5. Click Apply to apply each step individually, or click Apply All and Tableau Agent will apply all of the steps in the plan.
    
    ![A Tableau Prep flow with the Tableau Agent pane open showing all plan steps applied.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_plan_apply_all.png)
6. Evaluate the output to make sure that Tableau Agent did what you expected. A green check mark appears next to each step that was completed successfully. You can evaluate and modify any changes listed in the Changes pane, as well as update the description added to the step in the flow pane.
7. Continue to ask Tableau Agent to help you clean your data, then add an Output step to complete your flow.
    
    ![A Tableau Prep flow with Tableau Agent open showing the next request and action response.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_plan_next_request.png)

## Create Calculated Fields with Tableau Agent

_Supported in Tableau Prep Web Authoring in Tableau Cloud, Tableau Server version 2025.3 and later, and Tableau Prep Builder version 2025.2 and later._

Creating calculated fields is easier than ever with Tableau Agent. Launch Tableau Agent from the Calculation dialog, then just describe a calculation, and Tableau Agent will create the formula, allowing you to add powerful calculated fields to your Prep flows with a single click. Previously, creating formulas for calculated fields required an understanding of objects and fields, available functions, and various limitations based on data types, formula types, and more.

Tableau Agent greatly simplifies the task of creating custom functions. Now both technical and non-technical users can easily create calculations using plain language. With the ability to quickly and efficiently create both row-level and summary formula fields from natural language descriptions, you can perform data preparation, making it easier and faster to combine, shape, and clean data for analysis.

## Create Calculated Fields

**Note**: Starting in 2025.2, when you ask Tableau Agent for help with a calculation, it will open a conversation pane for you to ask questions instead of enabling you to ask questions directly in the Calculation dialog.

1. Click on a clean step in the Flow pane.
2. In the Profile pane toolbar, click Create Calculated Field, or in a profile card or data grid, click the More options![](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
    
    ![The Tableau Prep Calculation dialog showing the Create with Tableau Agent button.](/tableau/current/en-us/prep/en-us/Img/prep_en_calc_agent_256.png)
3. Click Create with Tableau Agent. The calculation dialog will close and the Tableau Agent pane opens.
4. In the Conversation pane, select Got It to acknowledge the disclaimer and get started.
    
    ![Tableau Prep flow page with the Tableau Agent pane and welcome message showing.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_pane_welcome.png)
5. Because you opened Tableau Agent from the calculation dialog, it is already populated with your intent. In the Tableau Agent text box, describe the calculation that you want. Provide as much detail as possible to get the best results.
    
    ![Tableau Prep flow showing the Tableau Agent with a request for a calculation.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_dialog_request.png)
6. When your request is ready, click the arrow in the text box to pass it to Tableau Agent.
    
    ![Tableau Prep flow showing Tableau Agent with a response to a calculation request.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_dialog_response.png)
    
    **Note**: If Tableau Agent can’t provide a valid calculation, you can provide feedback.
7. Evaluate the output to make sure that it’s what you want. Click Edit to open the calculation dialog and customize the calculation manually and apply it, or click Apply and Tableau Agent adds the calculation to your flow.
    
    ![Tableau Prep flow with Tableau Agent applying a new calculated field.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_dialog_applied.png)

### Calculation Examples

**Note**: Sometimes Tableau Agent will show you the suggested calculation in the Tableau Agent pane for you t review and apply, and sometimes, it will only show a summary description that you can apply and then review and edit in the Changes pane.

#### Example Calculation 1:

Prompt: _Write a calculation to find the name of the month for orders in the Order Date field._

![Tableau Agent pane showing a suggested calculation to extract the month name from the order date field.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_ex1.png)

![The calculation dialog showing the resulting calculation from Tableau Agent.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_dialog_result_ex1.png)

![](/tableau/current/en-us/prep/en-us/Img/prep_en_calc_month.png)

#### Example Calculation 2:

Prompt: _Write a calculation to limit the values in the Quantity field by a maximum value of 10._

![Tableau Agent showing a suggested calculation to limit the values in the Quantity field to a mximum of 10. ](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_ex2.png)

In this example, an additional prompt is added to refine the calculations to keep values that are above the threshold.

Prompt: _If the quantity is above the 10, replace it with the text "Above threshold" and keep the original values._

![Tableau Agent showing an iteration of the prompt to refine the calculation results.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_ex3.png)

![The result from Tableau Agent applying the refined calculation for Limited Quantity.](/tableau/current/en-us/prep/en-us/Img/prep_en_agent_calc_result_ex3.png)

## Tips for getting the best results

Tableau Agent does its best to understand your intent and your data. But it’s still learning. Use the following tips to help Tableau Agent do its best and deliver great results for you.

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tip</th>
                            <th>Problem</th>
                            <th>What to Do</th>
                        </tr>
                        <tr>
                            <td><b>Be explicit with your intent</b>
                            </td>
                            <td>Tableau Agent does its best to infer your intent, but it might not always get it right.

</td>
                            <td>If you know you want Tableau Agent to split a field, tell it which fields you want it to create. Alternatively, if you want Tableau Agent to create a calculation, try starting your request with the phrase “Create a calc that...”</td>
                        </tr>
                        <tr>
                            <td><b>Hide irrelevant fields</b>
                            </td>
                            <td>Similarly named fields in your data set can be confusing to Tableau Agent.</td>
                            <td>Hide fields you don’t need and Tableau Agent won’t use these hidden fields.</td>
                        </tr>
                        <tr>
                            <td><b>Be careful with synonyms</b>
                            </td>
                            <td>Tableau Agent does a good job of understanding common synonyms. For example, it would know that “titles” and “films” could apply to a field called “movies.” However, it doesn’t know about any of your company specific terminology or acronyms that you may use.</td>
                            <td>Refer to the specific fields you’re interested in to help Tableau Agent be more accurate.</td>
                        </tr>
                        <tr>
                            <td><b>Use specific terminology in your requests</b>
                            </td>
                            <td>Tableau Agent can scan your data source for the field names and data in those fields, but it doesn't truly understand the data the way a human can.</td>
                            <td>The more descriptive you are in your request, the better Tableau Agent is at providing the right answer.</td>
                        </tr>
                        <tr>
                            <td><b>Break down complex tasks</b>
                            </td>
                            <td>Tableau Agent can create a stepped plan, but it might struggle to complete multiple complex tasks in one big plan.</td>
                            <td>
                                <p>Break down your tasks into parts and iterate.  For example:</p>
                                <ul>
                                    <li>
                                        <p>&lt;Task 1&gt; "Split my Flight field into "Flight", "Date", "Price", and "Destination".</p>
                                    </li>
                                    <li>
                                        <p>&lt;Task 2&gt; "Change the data type for "Price" to decimal and the "Date" field to Date and Time"</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><b>Only asks questions about your data</b>
                            </td>
                            <td>Tableau Agent isn’t a general-purpose chatbot. It can’t answer consulting questions like “how should I clean my data?” or general questions like “which cat breed makes the best pet?”</td>
                            <td>Ask questions targeted at performing specific cleaning actions on your data and iterating on the results.</td>
                        </tr>
                    </tbody>
                </table>

## Help Tableau Agent Improve

Tableau Agent is still learning. For example, some calculations created by Tableau Agent won’t be written the way you expected. When this happens, your feedback about what’s wrong helps Tableau Agent continue to improve it's cleaning operations, and building increasingly accurate calculations.

![](/tableau/current/en-us/prep/en-us/Img/prep_en_calc_feedback.png)

## Tableau Agent for Tableau Prep limitations

Tableau provides powerful tools for the human analyst, and Tableau Agent is no different. AI in Tableau isn't meant to replace analysts and data explorers; it's here to give you a boost. Your participation in the process is crucial.

### Types of analysis

Tableau Agent can't yet manage consultative type questions, like "What does this flow do?", "Can you explain this calculation?" or help you troubleshoot your flow, like "How do I fix this error?" Instead ask it to help you perform specific cleaning tasks, like "Extract the bank code from the Transaction code." or 'Sum the transactions per bank per month."

### Unsupported features

Currently, Tableau Agent can support many of the common cleaning operations that you need. But it's just getting started. Here are some of the operations that it can't yet support. However, you can always interact with the flow and perform any of these tasks manually.

- Choose a data source for you or add data to the flow like Input unions
- Do data modeling such as Joins and Unions
- Support some step types like Predictions, Scripts, and Output steps
- Provide a response that requires analyzing more than 1 step in the flow
- Branch the flow. Currently Tableau Agent can only create linear steps.
- Optimize your flow (help with data sampling or performance)
- Support some features (parameters, recommendations, pivot using wildcard search, etc.)
- Run or schedule your flow
- Support all languages. Tableau Agent supports English (en\_US) and a subset of other languages. If your data source field names and values are not in the same language as your user language settings or not the same as the language you are interacting with Agent in, use the exact field name and values in your requests. For information about the languages Tableau Agent currently supports, see [AI in Tableau supported languages and locales](https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm#supported_language).