---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58bfd7de2dfa8454dc8bf35dc679119cbe4dc693d649c75bf7a1a10189ba78c5
title: Explore Account Details in Large Account Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_large_account_sales_management_accounts_pageoverview_for_energyutilities_298315.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_large_account_sales_management_accounts_pageoverview_for_energyutilities_298315.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 407fff226092a390f53cdbabc7653ded619cdd4029a674d187d8d15dfae3045a
description: The Large Account Sales Management Accounts page gives a detailed view of the customer accounts assigned to an agent. The Accounts page consists of multiple panels and tabs which provide a personalized view of each customer that includes leads, opportunities, quotes, digital conversations, interactions or related records, and more.
products:
  - Energy and Utilities
release: "264"
---
# Explore Account Details in Large Account Sales Management

The Large Account Sales Management Accounts page gives a detailed view of the customer accounts assigned to an agent. The Accounts page consists of multiple panels and tabs which provide a personalized view of each customer that includes leads, opportunities, quotes, digital conversations, interactions or related records, and more.

## Home Page Panels

The summary panel of the Large Account Sales Management Home page provides key customer account details, for example, the Imperial Motors account.

![Left account pane provides a summary of customer account details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/account_left_pane.png)

This panel includes:

- The customer's account type. For a B2B customer, Business is displayed.
- Account hierarchy listing the parent and child relationships between the related accounts. You can click on any account to navigate to the related account details page.
- The customer's primary contact, service address, email, and phone number.
- List of all the customer's contacts.
- A map of the customer's address. Salesforce Industries has integrated the Google Maps API into the Console to enable this feature. If the customer relocates to a new house, the map updates with the new address information.
- The Customer Story section provides information about customer conversations, related case tickets, open opportunities, and more. It pulls data from different components such as cases, activities, opportunities, and tracking services within the customer account and displays that information. For example, you can view a list of all open opportunities related to the customer account in the Customer Story section.

The Action tab lists the current actions assigned to the agent. Agents can also self-assign an action by clicking **Add**. The History tab lists the previous or completed assigned actions.

## Opportunities Tab

The Opportunities tab displays the open opportunities, and quotes associated with the business account.

![The Opportunities tab lists all the opportunities related to the selected business account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/account_opportunities_quotes_tab.png)

The Opportunities table lists all the opportunities along with their stage, close date, and assigned agent. The stage of an opportunity can be--Prospecting, Qualification, Needs Analysis, Value Proposition, Id. Decision Makers, Perception/Analysis, Proposal/Price Quote, or Negotiation/Review. Opportunities that are closed are not displayed in this list.

Click the opportunity name to open the Opportunity record page. This customized record page provides a detailed view of the opportunity and enables the agents to perform various custom and standard actions. To learn more about the Large Account Sales Management Opportunity record page, see [Manage Opportunities for Energy & Utilities](https://help.salesforce.com/s/articleView?id=ind.energy_t_manage_opportunities_for_energyutilities_298420.htm&release=264.0.0&type=5 "Opportunities are a record of potential, won, and lost deals. The Large Account Sales Management application helps you track and manage the information stored for each opportunity record. In addition to standard Salesforce functionality, Large Account Sales Management application provides customized workflows for the Energy & Utilities industry. These workflows assist sales agents to upload site data, group sites, and proceed with multi-site quoting, helping you to provide a personalized experience to your utility customers.").

The Quotes table details all the quotes associated with the customer account. For each quote, you can view the percentage of margin, total quote revenue, term duration of the quote, and the current status.

Click the quote name to open the standard Quote record page. This record page provides a detailed view of the quote, and the agents can perform standard Salesforce actions such as configuring the quote, changing the record type, and so on.

## Contracts Tab

The Contracts tab displays all contracts currently associated with the selected business account. Click on a contract to display the details on a standard Salesforce Contract record page.

![The Contracts tab displays all contracts currently associated with the selected business account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_express_contracts_tab.png)

## Service Points Tab

The Service Point tab lists all the service points associated with the customer account. For each service point, details such as Service Point ID, Address, Average Usage, and Load Profile are provided.

![The Service Point tab lists all the service points associated with the customer account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/account_service_points.png)

## Relationships Tab

The Relationship tab provides details about the relationships the customer has with other account holders. It displays a business account hierarchy with the current customer account as the starting point. It then drills down to list open opportunities and generated quotes associated with an account or a sub-account. Each of the boxes displayed in the hierarchy is color-coded to identify the object that it represents.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Default Color Codes for Relationship Graph Objects">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40644e187">
              <p style="margin-bottom:0;">Color</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40644e193">
              <p style="margin-bottom:0;">Object Represented</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d40644e187 ">
              <p style="margin-bottom:0;">White</p>
            </td>

            <td data-label="Object Represented" class="slds-cell-wrap" style="vertical-align:top;" headers="d40644e193 ">
              <p style="margin-bottom:0;">Accounts or sub-accounts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d40644e187 ">
              <p style="margin-bottom:0;">Pink</p>
            </td>

            <td data-label="Object Represented" class="slds-cell-wrap" style="vertical-align:top;" headers="d40644e193 ">
              <p style="margin-bottom:0;">Open opportunities</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Color" class="slds-cell-wrap" style="vertical-align:top;" headers="d40644e187 ">
              <p style="margin-bottom:0;">Brown</p>
            </td>

            <td data-label="Object Represented" class="slds-cell-wrap" style="vertical-align:top;" headers="d40644e193 ">
              <p style="margin-bottom:0;">Quote generated for the account</p>
            </td>

          </tr>
        </tbody>
      </table>

![The Relationship tab provides details about the relationships the customer has with other account holders.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/account_relationships_tab.png)