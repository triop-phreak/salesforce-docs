---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b13564a0638123493124076ff86196c654bb25e68b4922d9ff636b797002361b
title: Error and Exception Handling during Fund Auto-Determination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_error_and_exception_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_error_and_exception_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c5b7f28a8b800b478e3df7f9659e6945ed771df614cc07c0ce428d8e054cb4a
description: Review the errors and exceptions that can occur during fund auto-determination when you save or close Smart UI promotions with the anchor type set to Customer or Customer Product.
products:
  - Consumer Goods
release: "264"
---
# Error and Exception Handling during Fund Auto-Determination

Review the errors and exceptions that can occur during fund auto-determination when you save or close Smart UI promotions with the anchor type set to Customer or Customer Product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

## Is Locked Option Selected as False

| Scenario | If | and | the system |
| --- | --- | --- | --- |
| No Matching Product-Agnostic Fund | the anchor type of the fund is Customer | the system is unable to determine matching funds for the tactic | saves the promotion, but shows a Chatter notification that provides details on exception handling. |
| Duplicate Product-Agnostic Fund | the anchor type of the fund is Customer | the system determines duplicate matching funds for the tactic | shows all the detected funds including the duplicate funds in the Tactic Funds card. The system saves the promotion, but shows a Chatter notification that provides details on exception handling. |
| No Matching Product-Related Fund | the anchor type of the fund is Customer Product | the system is unable to determine matching funds for the tactic | saves the promotion but shows a Chatter notification that provides details on exception handling. |
| Duplicate Product-Related Fund | the anchor type of the fund is Customer Product | the system determines duplicate matching funds for the tactic | shows all the detected funds including the duplicate funds in the Tactic Funds card. The system saves the promotion, but shows a Chatter notification that provides details on exception handling. |
| No relevant fund template found | the system is unable to determine the relevant fund templates for the tactic | NA | saves the promotion, but shows a Chatter notification informing the user that no relevant fund templates are found for the tactic. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note All the scenarios specified are also applicable when copying promotions.

## Is Locked Option Selected as True 

The phase of the promotion isn’t Canceled.

| Scenario | If | and | the system |
| --- | --- | --- | --- |
| No Matching Product-Agnostic Fund | the anchor type of the fund is Customer | the system is unable to determine matching funds for the tactic | doesn’t save the promotion and shows a popup message that provides details on the error and its resolution. |
| Duplicate Product-Agnostic Fund | the anchor type of the fund is Customer | the system determines duplicate matching funds for the tactic | shows all the detected funds including the duplicate funds in the Tactic Funds card. The system doesn’t save the promotion, but shows a popup message that provides details on the error and its resolution. |
| No Matching Product-Related Fund | the anchor type of the fund is Customer Product | the system is unable to determine matching funds for the tactic | doesn’t save the promotion and shows a popup message that provides details on the error and its resolution. |
| Duplicate Product-Related Fund | the anchor type of the fund is Customer Product | the system determines duplicate matching funds for the tactic | shows all the detected funds including the duplicate funds in the Tactic Funds card. The system doesn’t save the promotion, but shows a popup message that provides details on the error and its resolution. |
| No relevant fund template found | the system is unable to determine relevant fund templates for the tactic | NA | doesn’t save the promotion and shows a popup message informing the user that no relevant fund templates are found for the tactic. |