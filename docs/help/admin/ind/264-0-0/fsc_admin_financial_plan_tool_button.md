---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8e0ea746bf81b68ea1729761cae9d8c26171688f1f991bfaf58add32111c371
title: Customize the Financial Plan FlexCard Open Planning Tool Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_plan_tool_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_plan_tool_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4da7ed90ef9a22eaca24fdbda84b5209269fef9ebd7979cb2da65e5b12409a4a
description: To give your users quick access to your financial planning tool from the FSCFinancialPlanDetails FlexCard, update the Open Planning Tool button URL in OmniStudio. Add the cloned FlexCard to the person account and household record pages.
products:
  - Financial Services
release: "264"
---
# Customize the Financial Plan FlexCard Open Planning Tool Button

To give your users quick access to your financial planning tool from the FSCFinancialPlanDetails FlexCard, update the Open Planning Tool button URL in OmniStudio. Add the cloned FlexCard to the person account and household record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55896e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55896e69 ">To use financial plans and goals, OmniScript, Omnistudio Data Mappers, FlexCards, and
              Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55896e69 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the App Launcher, select **OmniStudio**.
2. In the picklist, select **OmniStudio FlexCards**.
3. Select the **FSCFinancialPlanDetails FlexCard**.
4. To customize the Open Planning Tool button, click **Clone**.
    1. Enter a name and click **Clone**.
5. On the cloned FlexCard, customize the Open Planning Tool button on the Active and EmptyState blocks.
6. In the Action block, click the button. In the Properties plan expand the **Action** section.
    1. For Target, select a page reference type.
    2. For URL, enter the URL of the page to which to navigate.
    3. For Open Target In, select the location to open the target page.
    4. Complete these steps for the button in the EmptyState block.
    5. Activate the FlexCard.
7. Add the cloned FSCFinancialPlanDetails FlexCard to the person account and household record pages.