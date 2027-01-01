---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25025ea5dcafc659de08154e8e7bd5b51c9cd641508ce9bb6448e48de87ad790
title: Set Up Einstein Generative AI for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b043b6486178a09a6235254c73d04f95d0929c4de9ee36ec7afe78a8f05601f
description: Enable Einstein generative AI and give users the required permissions to configure or access the generative AI capabilities. Add the Einstein Summary component to the record pages to embed the generative AI features in your users’ workflows. Make sure that you have the Agentforce for Public Sector add-on to use the generative AI features.
products:
  - Public Sector
release: "264"
---
# Set Up Einstein Generative AI for Public Sector

Enable Einstein generative AI and give users the required permissions to configure or access the generative AI capabilities. Add the Einstein Summary component to the record pages to embed the generative AI features in your users’ workflows. Make sure that you have the Agentforce for Public Sector add-on to use the generative AI features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Enable Einstein Generative AI for Public Sector

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33027e81">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">To set up Einstein generative AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">
                <ul>
                  <li>Context Service Admin permission set</li>

                  <li>Context Service Runtime permission set</li>

                  <li>Einstein for Service Innovations permission set</li>

                  <li>Prompt Template Manager permission set</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">To customize record pages:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">To set up Program Management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">Advanced Program Management permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">To set up Outcome Management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">Outcome Management permission set</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">To set up Grantmaking:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33027e81 ">Grantmaking Manager permission set</td>

            </tr>
          </tbody>
        </table>

1. Turn on these features.
    1. Set up [Program Management](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt.htm&language=en_US).
    2. Set up [Outcome Management](https://help.salesforce.com/s/articleView?id=ind.outcome_management_setup.htm&type=5&language=en_US).
    3. Set up [Grantmaking](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantmaking.htm&language=en_US).
2. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
3. Turn on Einstein.
4. In Setup, in the Quick Find box, enter Einstein Generative AI Settings, and then, under Public Sector Solutions, select **Einstein Generative AI Settings**.
5. Turn on Let users access Einstein generative AI features.
    
    You can now use these generative AI features: Application History Overview, Application Version Comparison, Household Overview, License Compliance Summary, and Prior Violation Report.
6. To use other generative AI features, turn on Let users access advanced Einstein Generative AI features.

## Assign Admin and User Permissions

1. Assign these permission sets to admins who configure prompt templates and add the Einstein Summary component to record pages.
    - Context Service Admin
    - Context Service Runtime
    - Einstein for Service Innovations
    - Prompt Template Manager
2. Assign these permission sets to users who access and use the Einstein generative AI features.
    - Advanced Einstein Generative AI for Public Sector
    - Context Service Admin
    - Context Service Runtime
    - Einstein for Service Innovations
    - Einstein Generative AI for Public Sector Access
    - Prompt Template User

See [View and Assign Permission Sets in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&type=5&language=en_US).

## Add Einstein Summary to a Record Page

To give users access to the built-in Einstein generative AI features, add the Einstein Summary component to the relevant record pages, and use the corresponding prompt template details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d33027e325">Einstein Generative ai feature</th>
            <th class="slds-cell-wrap" scope="col" id="d33027e328">record page</th>
            <th class="slds-cell-wrap" scope="col" id="d33027e331">prompt template details</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">
              <ul>
                <li>Application History Overview</li>

                <li>Application Version Comparison</li>

              </ul>

            </td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Individual Application</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Field Generation <p>Prompt Template: Create Application
                History Overview; Compare Application Versions</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">Board Version of Grant Application</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Individual Application</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Record Summary <p>Prompt Template: Create Board Version Application</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">Funding Award Summary</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Funding Award</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Record Summary <p>Prompt Template: Summarize Funding Award</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">Household Overview</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Person Account</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Record Summary <p>Prompt Template: Create Household Overview</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">License Compliance Summary</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Account</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Record Summary <p>Prompt Template: Summarize License Compliance</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">Notes Summary</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Account</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Record Summary <p>Prompt Template: Summarize Notes</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">Prior Violation Report</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Visit</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Field Generation <p>Prompt Template: Compile Prior Violations</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Einstein Generative ai feature" headers="d33027e325">Program Benefits Summary</td>
            <td class="slds-cell-wrap" data-label="record page" headers="d33027e328">Program</td>
            <td class="slds-cell-wrap" data-label="prompt template details" headers="d33027e331">Prompt Template Type: Record Summary <p>Prompt Template: Summarize Program and Benefits</p>
            </td>
          </tr>
        </tbody></table>

Here’s how you can add the Einstein Summary component to the Individual Application record page to set up Application History Overview and Application Version Comparison generative AI features. Similarly, add Einstein Summary to the other record pages.

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Click **New**.
3. In the page creation wizard, select **Record Page**, and then click **Next**.
4. Enter a label for the record page.
5. Search for and select **Individual Application** as the object.
    
    Depending on your generative AI feature, select the appropriate object.
6. Click **Next**.
7. To create a page prepopulated with standard components, on the Clone Salesforce Default Page tab, select **Grouped View Default**, and then click **Done**.
8. Drag the **Einstein Summary** component onto the page canvas.
9. In the Properties pane, enter a header for the component and a button label.
    
    For example, enter Get Einstein Insights as the header label and Go as the button label.
10. Specify the prompt template details.
    1. Select **Field Generation** as the prompt template type.
    2. Select **Create Application History Overview** and **Compare Application Versions** as the prompt templates available to users in Einstein Summary.
        
        Depending on your generative AI feature, specify the appropriate prompt template details.
11. Select **Create Application History Overview** and **Compare Application Versions** as the prompt templates available to users in Einstein Summary.
12. Customize the disclaimer that your users see when they access Einstein Summary.
13. Save and activate your changes.

#### See Also

- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)

## Add Fields to Record Page Layouts

For a Field Generation prompt template, users can save the AI-generated response from Einstein Summary to a record field. If the record field isn’t already included in the page layout, add it to the layout for users to view the saved responses.

Add these fields to the record page layouts.

- For Prior Violation Report, add the Inspection Overview field to the Visit page layout.
- For Application History Overview, add the Application Overview field to the Individual Application page layout.
- For Application Version Comparison, add the Application Change Overview field to the Individual Application page layout.

See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).