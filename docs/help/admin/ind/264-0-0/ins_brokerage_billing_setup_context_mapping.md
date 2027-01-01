---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 828fcdac6c4ca814face60609e3694551cf10a89142b4676d0dba68c2b05e327
title: Configure Context Mappings for Insurance Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_context_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_context_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73d30f70a3c980f8a45614edd9182337e5d5f724818b2eb647df5b65ec7a0825
description: Configure and customize the context mappings that are used to create billing schedules.
products:
  - Insurance
release: "264"
---
# Configure Context Mappings for Insurance Policies

Configure and customize the context mappings that are used to create billing schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237417e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237417e70 ">To configure billing context mappings for insurance policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237417e70 ">Context Service Admin, Billing Admin, Billing Operation User,&nbsp;Insurance Brokerage
              Foundation, FSC Insurance, Insurance Brokerage Policy Management User Advanced, and
              Insurance Billing Integration User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Agency Billing Setup**.
2. Select the context definition and relevant mappings to load policy transactions and transaction details to generate billing schedules.
    
    - **Context Definition:** Defines the out-of-the-box context that is used to generate billing transactions from insurance policy transactions and their associated details. The default value is InsBillingTransactionContext\_\_stdctx.
    - **Context Mapping for Insurance Policy Transactions and Details:** Specifies how nodes from Insurance Policy Transaction Details are mapped to billing transaction records, ensuring accurate transfer of policy and transaction data into billing. The default value is InsBillingTransactionMapping.
    - **Context Mapping for Billing Schedule Group:** Defines how billing transactions are used to create Billing Schedules, Billing Schedule Groups, and Billing Schedule Relationships. These objects drive invoice generation through the billing scheduler. The default value is BSGEntitiesMapping.
    - **Context Mapping for Intra Context:** Enables mapping of custom objects or fields that aren’t available out of the box to Billing Schedules and Billing Schedule Groups, and ultimately to invoices, using intra-context mappings. The default value is null.