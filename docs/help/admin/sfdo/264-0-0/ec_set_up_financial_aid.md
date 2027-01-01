---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ddb92d2899011c4aa8d92191222ba99987835440247da27553ea2dcc7037c5
title: Set Up Financial Aid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_financial_aid.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_financial_aid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee7b22684761e384b9ba291ba9275f959b775e0cbd77e3eac730b5b67c3be45f
description: Give students, applicants, and prospects a personalized view of their financial aid, and let the Financial Aid agent answer their questions.
products:
  - Education
release: "264"
---
# Set Up Financial Aid

Give students, applicants, and prospects a personalized view of their financial aid, and let the Financial Aid agent answer their questions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with with these enabled licenses and add-ons:
              </p>
              <ul>
                <li>Education Cloud license</li>

                <li>Agentforce for Education add-on license</li>

                <li>Data 360 as part of an Agentforce add-on or as a standalone license</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Financial aid has three parts to set up: your financial aid data in Data 360, the components that display that data in an Experience Cloud portal and on the Person Account record page, and the Financial Aid agent that answers questions about it. Set them up in this order, because the components and the agent both read from your data.

1. Map your financial aid data in Data 360.
    
    This data comes from your external financial aid management system and maps to the financial aid Data Model Objects, with a data stream for every object. See [Set Up Data 360 for Education: Financial Aid](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_360_for_education_financial_aid.htm&release=264.0.0&type=5 "Set up the Data 360 and Agentforce for Education elements required to ingest and map your external financial aid management system data. Your data grounds the Financial Aid agent and powers the financial aid Lightning web components, so both can provide personalized, accurate information about a student's financial aid package. Complete these tasks in order."). For the objects, their relationships, and the fields to map, see [Financial Aid Data Model Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_financial_aid_data_model_objects.htm&release=264.0.0&type=5 "Map your external financial aid management system data to the Salesforce financial aid Data Model Objects (DMOs) to model the financial aid lifecycle from application to disbursement.").
2. Set up the portal for students and prospects.
    
    The financial aid components on an Experience Cloud site show students and prospects their own data. See [Set Up Your Portal for Financial Aid Insights](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_portal_for_financial_aid_insights.htm&release=264.0.0&type=5 "Provide all Experience Cloud users with self-service answers to financial aid questions and the ability to submit inquiries. For authenticated students, deliver clear financial aid data and integrate external systems to perform financial aid actions.").
3. Set up the Person Account record page for staff.
    
    The same components on the Person Account record page show staff a student's data in Salesforce. See [Set Up the Account Record Page](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_account_record_page.htm&release=264.0.0&type=5 "Configure record pages for the Account object in Education Cloud."). For how each component displays data and calculates totals, see [Financial Aid Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_financial_aid_components.htm&release=264.0.0&type=5 "Learn how the financial aid components display data and calculate totals for students, prospects, and staff.").
4. Set up the Financial Aid agent.
    
    The agent answers questions about a student's financial aid status, requirements, and awards from the same data. See [Set Up the Financial Aid Agent](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_financial_aid_agent.htm&release=264.0.0&type=5 "Configure the Financial Aid Agent to display personalized financial aid information to students and prospects using Data 360 and Agentforce. Complete these tasks in order."). For what the agent does, see [Financial Aid Agent for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_financial_aid_agent_for_agentforce_education.htm&release=264.0.0&type=5 "Use the Financial Aid Agent to assist prospective students, applicants, and current students with inquiries related to their financial aid. The agent provides immediate and accurate responses to help students understand their financial aid status, requirements, and awards.").