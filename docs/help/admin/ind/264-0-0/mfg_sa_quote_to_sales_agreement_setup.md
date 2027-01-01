---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d115e9f58c8129bddb69e055c43cccd4086353c85cf2389093f84aaa87bfab
title: Configure Quote and Sales Agreement Conversion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_quote_to_sales_agreement_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_quote_to_sales_agreement_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a62fcf5ba72fadc39bb04d37abadd8c457db23f3dbd14b953df0a22d724f2cf
description: Help key account managers use simple workflows to easily convert sales agreements to quotes and quotes to sales agreements. Quotes and sales agreement conversion helps them speed up the sales cycle, prevent manual errors, reduce manual data entry tasks, and deliver a seamless sales experience. To configure the record conversion, ensure you enable the required features, grant permissions to users, review the preconfigured context definition and flow, and add the actions to the required page layout.
products:
  - Manufacturing
release: "264"
---
# Configure Quote and Sales Agreement Conversion

Help key account managers use simple workflows to easily convert sales agreements to quotes and quotes to sales agreements. Quotes and sales agreement conversion helps them speed up the sales cycle, prevent manual errors, reduce manual data entry tasks, and deliver a seamless sales experience. To configure the record conversion, ensure you enable the required features, grant permissions to users, review the preconfigured context definition and flow, and add the actions to the required page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26190e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">To enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">Customize Application user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">To manage context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">Context Service Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">To manage flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">Manage Flow user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">To set up sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">Manufacturing Sales Agreements permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">To modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26190e72 ">Customize Application user permission</td>

          </tr>
        </tbody>
      </table>

Ensure that you've set up Quotes and Context Service in Setup. To learn more, see [Quotes](https://help.salesforce.com/s/articleView?id=sales.quotes_overview.htm&type=5&language=en_US) and [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US).

The Convert Record screen flow outlines the steps for converting a sales agreement to a quote or a quote to a sales agreement. The flow uses Context Service to efficiently fetch the sales agreement and quote information and create records with the required information. The preconfigured SalesAgreementQuotesConversion context definition maps data between sales agreement and quotes records. It includes mappings that define the source and target fields from the quotes and sales agreement objects for the record conversion.

1. To grant users the ability to use quotes and sales agreement conversion, assign them the Context Service Runtime and Manufacturing Sales Agreements permission sets and the Run Flows user permission.
    
    See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).
2. Review the SalesAgreementQuotesConversion context definition, and extend it if necessary.
    
    If you use custom fields on sales agreement or quote objects, you can clone and extend the context definition to create mappings for the custom fields. To learn more, see [Verify Context Definition Mapping](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_commercial_excellence_verify_context_definition_mapping.htm&type=5&language=en_US).
3. Review the Convert Record flow, and extend it if necessary.
    
    If you clone and extend the context definition for record conversion, then you must update the flow with the information of the cloned context definition and mapping.
4. Ensure that the Convert Sales Agreement to Quote action is added to a Quote page layout and the Convert Quote to Sales Agreement action is added to a Sales Agreement page layout.
    
    To learn more, see [Customize Page Layouts for Sales Agreement Foundations](https://help.salesforce.com/s/articleView?id=ind.sa_admin_pagelay_task.htm&release=264.0.0&type=5 "Give users the visibility into key information about sales agreements and help them submit sales agreements for approval by customizing the Sales Agreement and Sales Agreement Product record pages. A page layout controls the placement and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on an object record page. The page layout also determines which fields are visible, read only, and required.").

To convert a sales agreement to a quote, on a sales agreement record, in the quick action menu, click **Convert Sales Agreement to Quote**. Specify the required details, and save your changes.

To convert a quote to a sales agreement, on a quote record, in the quick action menu, click **Convert Quote to Sales Agreement**. Specify the required details, and save your changes.

#### See Also

- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)
- [Configure Record Conversion for Quotes and Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_commercial_excellence_configure_record_conversion.htm&type=5&language=en_US)