---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54dd8f8dd8e1f5782e3dd7ef96c83b342000e7814eec455441e83fc4ac82563
title: High Bill Cases for Energy & Utilities Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_high_bill_cases_for_energyutilities_customers_287988.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_high_bill_cases_for_energyutilities_customers_287988.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 656947c206dd2f9ff59d8b53fca7a59489286cb6b3b955e947f5e50e714bf36b
description: Sometimes customers have questions about their utility bill—especially when it's higher than expected. Your support agents can address questions about bills using Contact Center Console.
products:
  - Energy and Utilities
release: "264"
---
# High Bill Cases for Energy & Utilities Customers

Sometimes customers have questions about their utility bill—especially when it's higher than expected. Your support agents can address questions about bills using Contact Center Console.

The Billing tab displays the current bill, the previous bill, and the bill for the same period last year graphically along with the historical bills. The Usage tab displays the consumption data over the past 18 months. An agent can review the bill amount, bill line items, consumption along with any adjustments, and compare it to the current bill. The agent can also view a list of cases raised in the past with a high bill query for a customer.

If the agent cannot resolve questions about a high bill and a further investigation is required, they can create a case to track the issue. The case is then passed to a billing specialist in the back office to investigate.

The High Bill Analysis process provides the information necessary for a front office user to resolve a high bill inquiry. The process consists of a High Bill Analysis screen with information commonly analyzed during high bill inquiries. A link to the process flow to Create a Case is available on the High Bill Analysis screen for scenarios where the high bill inquiry cannot be resolved, and further investigation is required.

1. Use the Identity Verification feature to verify the identity of the caller and launch the customer's accounts page.
2. On the customer account page, select the **Usage** tab to view a graphical representation of the energy bill consumption pattern for a selected period.
3. On the customer accounts page, select the **Billing** tab.
    
    To compare bills:
    
    - Analyze the graphical comparison of the current bill, the previous bill, and the bill for the same period the previous year.
    - View a list of bills. To view the PDF version of the bill, click **View Bill**.
    - Select the expand button on the right of the list to view a breakdown of the line item details that make up the total shown on the bill.
4. Click **High Bill Case**, to create a case for further analysis.
5. On the Create Case page, enter the relevant information:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="High Bill Case">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21606e123">
                  <p style="margin-bottom:0;">Fields</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21606e129">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e123 ">
                  <p style="margin-bottom:0;">Priority</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e129 ">
                  <p style="margin-bottom:0;">Enter the case priority. You can
                    select from <kbd>High</kbd>,
                    <kbd>Medium</kbd>, or <kbd>Low</kbd>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e123 ">
                  <p style="margin-bottom:0;">Subject</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e129 ">
                  <p style="margin-bottom:0;">Provide a meaningful subject
                    describing the customer query.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e123 ">
                  <p style="margin-bottom:0;">Description</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e129 ">
                  <p style="margin-bottom:0;">Specify a detailed description of the
                    customer query and problems.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e123 ">
                  <p style="margin-bottom:0;">Statement</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e129 ">
                  <p style="margin-bottom:0;">Select the billing statement that you
                    want to associate with the case.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e123 ">
                  <p style="margin-bottom:0;">Statement Line Item</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21606e129 ">
                  <p style="margin-bottom:0;">Select the line item for the selected
                    billing statement. This field is populated only when the
                    <strong class="uicontrol">Statement</strong> field is selected.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
6. Click **Submit**.
7. Click **Finish**.