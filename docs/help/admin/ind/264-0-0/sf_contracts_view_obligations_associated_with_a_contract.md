---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb909f9c841f502e80bd37011e7fff6cf7567a88c4d5d6157f094d84ba76dbe6
title: View Obligations Associated with a Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_view_obligations_associated_with_a_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_obligations_associated_with_a_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f86481462b4b11114ad26dd3ff6b762c6029a97f1309bd27d16ee383d5c469e
description: Preview the obligations associated with a contract from the contract’s record page. The default obligation statuses are Compliant, Non-Compliant, and At Risk. The obligation manager can also configure additional custom obligation statuses.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# View Obligations Associated with a Contract

Preview the obligations associated with a contract from the contract’s record page. The default obligation statuses are Compliant, Non-Compliant, and At Risk. The obligation manager can also configure additional custom obligation statuses.

You need the ObligationManagement platform license to see the Obligations tab.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To view obligations:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Obligation Manager permission set</p>
              <p>OR</p>
              <p>Obligation Assignee permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Obligation User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Contract record detail page, click the **Obligations** tab.
    
    The tabs available for obligations depend on the number of obligations associated with the contracts and their status.
    
    ![Default obligation statuses and sample custom statuses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_obligation_statues_3.png)
2. View obligation sub-tabs that are based on the obligation status:
    
    - **All**: Default tab that lists all the obligations associated with the contract, irrespective of their status.
    - **Complaint**: Available only when the contract has obligations in the Compliant status.
    - **Non-Compliant**: Available only when the contract has obligations in the Non-Compliant status.
    - **At Risk**: Available only when the contract has obligations in the At Risk status.
    - {Custom Status}: Available only when the contract has an obligation in any custom st
    - {Custom Status}: Available only when the contract has an obligation in any custom status.
3. Filter obligations.
    
    Apply the filter options on the obligation sub-tabs to filter obligations by states and parties.
    
    ![Filter obligations by parties and states](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_obligation_filters_4.png)

**See Also**

[Create Obligation Status Picklist Value](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_obligation_status_picklist_value.htm&release=264.0.0&type=5 "The default obligation statuses are Compliant, Non-Compliant, and At Risk. Configure additional custom obligation statuses. These custom obligation statuses are available when you create and update any obligation.")