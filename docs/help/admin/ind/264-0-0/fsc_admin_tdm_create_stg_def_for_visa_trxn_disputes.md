---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6fa82fbb0552655806bf5b5957b1ec200a6d533d2a1d8c2ddfb0bff1937db8c
title: Create a Stage Definition for Visa Transaction Disputes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_tdm_create_stg_def_for_visa_trxn_disputes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_tdm_create_stg_def_for_visa_trxn_disputes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ddf928729883fbe06c88afd5bc8a56a8973803176637923a06cb977679cae34
description: Automate the progression of a disputed Visa transaction through its required lifecycle. Deploy the standard stage definition template to make sure that every disputed transaction adheres to the specific state transitions mandated by the payment network.
products:
  - Financial Services
release: "264"
---
# Create a Stage Definition for Visa Transaction Disputes

Automate the progression of a disputed Visa transaction through its required lifecycle. Deploy the standard stage definition template to make sure that every disputed transaction adheres to the specific state transitions mandated by the payment network.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d159165e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159165e71 ">To create a stage definition for Visa transaction disputes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159165e71 ">
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR Financial Services Cloud Extension OR FSC
                Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Selecting the Visa Dispute Fulfillment template auto-populates the stage definition with pre-configured steps and transitions. The steps automatically point to the correct Omniscripts and integration definitions required to perform specific dispute lifecycle actions, such as submitting the initial dispute to Visa Resolve Online (VROL) or processing a pre-arbitration response.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The portions of the Services and features branded as Visa Resolve Online (VROL) are Non-SFDC Applications and, when enabled, are subject to additional terms and conditions as further described in the applicable Notices and License Information ("NLI") of the [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

1. From Setup, in the Quick Find box, enter Stage Definitions, and then select **Stage Definitions**.
2. Click **New**.
3. Select **Use a Template**, and then click **Next**.
4. For select an object, select **Dispute Item**.
5. From the list of templates, select **Visa Dispute Fulfillment**, and then click **Next**.
6. Enter a name and developer name for the stage definition, and then click **Next**.
7. Activate the stage definition by publishing the definition.