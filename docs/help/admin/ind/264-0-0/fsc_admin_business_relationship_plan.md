---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f123f9eb05715ec9d6198db1f177247e8e17172bee316697e48c38cc891a3e8
title: Business Relationship Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 585a88a3c86701c1f2e2beadcc748b029762c510b3067b0cc6f3a26075bbbe20
description: Use Business Relationship Plan to give your relationship team a more efficient, strategic, and collaborative approach to client planning. Business Relationship Plan captures all essential details of the client accounts, providing your relationship team the information needed to strategically prepare objective-driven client plans. With AI-powered summaries, your relationship team can easily understand the current dynamics of client relationships. Effectively manage and improve client relationships by offering customized solutions and implementing proactive engagement strategies.
products:
  - Financial Services
release: "264"
---
# Business Relationship Plan

Use Business Relationship Plan to give your relationship team a more efficient, strategic, and collaborative approach to client planning. Business Relationship Plan captures all essential details of the client accounts, providing your relationship team the information needed to strategically prepare objective-driven client plans. With AI-powered summaries, your relationship team can easily understand the current dynamics of client relationships. Effectively manage and improve client relationships by offering customized solutions and implementing proactive engagement strategies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

![Business Relationship Plans Data Model Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/business_relationship_plan/fsc_admin_business_relationship_plan_data_models.png)

To view a larger version, right-click or Ctrl+click the image and select **Open Image in New Tab**.

## Business Relationship Plans and Account Plans

Business Relationship Plans extend Salesforce Platform's Account Plan feature to meet the needs of the account planning process in Financial Services Cloud.

See [Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans.htm&language=en_US) in the Sales Cloud.

Here are the unique capabilities of the Business Relationship Plan feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73782e94">Business requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73782e97">Capabilities</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Users can select a Business Relationship Plan template based on their data
              requirements. For example, when you do account planning for a manufacturing
              customer, you must capture data such as inventory turnover ratio, average payment
              collection period, and capex budget.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Flexcard Template Selector</p>
              <p style="margin-bottom:0;">Configure the Flexcard Template Selector component
                on the Account Plan record page and apply the relevant template to fetch
                information with a single click.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Capture deviations at the account plan level as well as at the objective level
              to promptly address discrepancies.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Objectives Component</p>
              <p style="margin-bottom:0;" dir="ltr">At the broader level, view the total number of objectives, measures
                with no updates, and the number of overdue tasks. At the granular level, see the
                count of completed measures, completed tasks, inactive measures, and overdue tasks
                associated with a specific objective.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Improve customer understanding by quickly summarizing relationships for the
              accounts your users manage.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Einstein Relationship Summary</p>
              <p style="margin-bottom:0;">Use Einstein generative AI for getting comprehensive insights into the account
                dynamics of your business customers. Get a structured summary of won or lost
                opportunities, key factors behind their successes and failures, and current open
                opportunities and cases in the pipeline.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Automatically capture interaction details, such as the total number of
              interactions with the customer, last and next meeting dates, most frequently met
              stakeholders, and AI-powered summary notes for the recent five interactions held in
              the context of account plan objectives.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Einstein Interaction Summary</p>
              <p style="margin-bottom:0;">Activate Omnistudio and configure Interaction Summary Flexcard to use on-demand
                summary refresh support and get notifications to update the summary when
                underlying data changes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Create action plans to complete the tasks that are required for business
              processes associated with objectives and objective measures. Visually monitor
              progress on these tasks for better accountability and execution.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Track Objective Progress</p>
              <p style="margin-bottom:0;">Use action plan templates and action plans to quickly act on your goals both at
                the objective level and at the objective measure level. Visualize progress by
                using progress donut charts and aggregated count of overdue and completed tasks
                that are associated directly with objectives or through action plans.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Automatically track deal performance metrics in account plans by using
              financial deal data with calculation definitions.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Calculation Definitions with Financial Deals</p>
              <p style="margin-bottom:0;">Use account plan calculation definitions with financial deal records to
                automatically calculate objective measure values. Admins can create custom
                calculations that aggregate financial deal data such as transaction values
                or expected fees, giving relationship managers real-time metrics on deal
                performance within their account plans without manual updates.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e94 ">Create measures in the context of an objective and associate related records to
              each measure by using a single guided flow.</td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d73782e97 ">
              <p>Objective Measure Guided Path</p>
              <p style="margin-bottom:0;">Use a guided flow to create the measures for an objective at once, maintaining
                context throughout. Associate the relevant opportunities and cases as related
                records with the measures for the objectives that you own.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Set up Business Relationship Plan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_setup.htm&release=264.0.0&type=5)**  
    Review the steps for setting up Business Relationship Plan for Financial Services Cloud.
- **[Work with Business Relationship Plan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_end_user_work.htm&release=264.0.0&type=5)**  
    Your relationship managers can create business relationship plans by using the account plan related lists on the Account record page. From the Objectives tab on the account plan record page, relationship managers can create goals and track them by defining measures from the Account Plan Objective record page. Measures can be updated manually or calculated automatically using calculation definitions with case, opportunity, or financial deal records. Additionally, your relationship team can use the prebuilt Account Plan Lightning page in the Commercial Banking app to create relationship plans for corporate clients.
- **[Einstein Summaries for Business Relationship Plan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_einstein_summaries.htm&release=264.0.0&type=5)**  
    Enhance the efficiency of your relationship managers in their regular activities with AI-powered relationship summaries and client meeting summaries. The Summarize a Relationship prompt template fetches the relevant account plan data and generates structured insights on win-loss trends, open opportunities, and unresolved cases. Relationship managers can use these insights to create strategic business relationship plans for their clients. Relationship managers can use the Summarize an Interaction prompt template to easily get meeting minutes to understand the ongoing discussion about an account plan objective. Use the default prompt templates or customize them to suit your business needs.
- **[Measure Creation Omniscript Components for Account Plan Objectives](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_measure_omniscript.htm&release=264.0.0&type=5)**  
    Customize the Measure Creation Omniscript for account plan objectives to suit your business needs.
- **[Example: Strategic Partnership and Expansion for Acme Inc. with Business Relationship Plan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_example.htm&release=264.0.0&type=5)**  
    Acme Inc., a mid-sized company specializing in automotive parts, has partnered with Cumulus Bank for over 5 years. They rely on various banking products such as business accounts and loans. With a new CEO at the helm, Acme is gearing up for expansion and seeks advice from Cumulus Bank to align with their new business goals.