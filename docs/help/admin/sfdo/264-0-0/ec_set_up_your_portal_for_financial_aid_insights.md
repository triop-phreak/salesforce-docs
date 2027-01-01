---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eadf3867ec6c36afb3a26141d32a290e9754813e2f14ca9968a6389b9a395c6c
title: Set Up Your Portal for Financial Aid Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_your_portal_for_financial_aid_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_portal_for_financial_aid_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c3363695fb69e61f9ef6def672dfd37d8a5afe80be27e9cc8fab76728d70877
description: Provide all Experience Cloud users with self-service answers to financial aid questions and the ability to submit inquiries. For authenticated students, deliver clear financial aid data and integrate external systems to perform financial aid actions.
products:
  - Education
release: "264"
---
# Set Up Your Portal for Financial Aid Insights

Provide all Experience Cloud users with self-service answers to financial aid questions and the ability to submit inquiries. For authenticated students, deliver clear financial aid data and integrate external systems to perform financial aid actions.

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

 
| User Permissions Needed |   |
| --- | --- |
| To update the Experience Cloud site and configure components: | Education Cloud Full Access |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important The Financial Aid agent and portal components for unauthenticated users require Data Cloud guest and portal user access. Verify that this feature is available in your org before you configure Experience Cloud portal access.

## Configure the Financial Aid Year Filter

The Financial Aid Year Filter component is a required component on any page that includes other financial aid components. It acts as a data provider, fetching and distributing data to all other financial aid components on the page, and lets users select different financial aid award years.

Before you begin, set up a screen flow to enable students to submit inquiries, if needed. You can clone and configure the Submit Inquiry flow. For more information, see [Inquiry and Opportunity Management](https://help.salesforce.com/s/articleView?id=sfdo.ec_inquiry_and_opportunity_management.htm&type=5&language=en_US).

1. In Experience Builder, create a new page for applicants and students to access the financial aid components.
2. Drag the **Financial Aid Year Filter** component onto the page.
    
    You can add only one instance of the component to each page.
3. Select the component to open the design attributes panel.
4. To let users submit inquiries directly from the portal, select **Show help button**.
    
    This field isn't supported on the Person Account record page.
5. Enter a custom **Help Button Label**.
6. In the **Help Button Flow API Name** field, enter the API name of the screen flow to run when a user clicks the help button.
    
    For example, you can clone and select the Submit Inquiry flow.
7. Optionally, select **Show external link button** and configure the **External Link Button URL** to let applicants navigate directly to your external financial aid management system.

## Configure Financial Aid Information Components for Students

You can add any combination of optional financial aid components to your page. The components automatically connect to the Financial Aid Year Filter component, which loads the student's data.

1. In Experience Builder, drag any of these components onto your page.
    
    You can arrange them in tabs or accordions for better organization.
    
    - Financial Aid Highlights
    - Financial Aid Overview
    - Financial Aid Checklist
    - Financial Aid Applications
    - Financial Aid Awards
    - Financial Aid Disbursements
    
    For details about how each component displays data and calculates totals, see [Financial Aid Components](https://help.salesforce.com/s/articleView?id=sfdo.ec_financial_aid_components.htm&release=264.0.0&type=5 "Learn how the financial aid components display data and calculate totals for students, prospects, and staff.").
2. For any component with an external link, configure the **Show external link button**, **External Link Button Label**, and **External Link Button URL** attributes to navigate to your external systems.

## Configure Financial Aid FAQs

Enable current students to access financial aid FAQs, and let the Financial Aid agent answer questions from your articles.

1. Create Knowledge articles to answer questions about financial aid policies and processes, and other frequently asked questions.
2. Expose these articles in your portal.
3. To let the Financial Aid agent answer questions from your articles, associate a Knowledge Data Library with the agent.
    
    For how to create and populate a Knowledge Data Library, see [Enrich Agent Responses with a Data Library](https://help.salesforce.com/s/articleView?id=ai.copilot_data_library.htm&language=en_US).