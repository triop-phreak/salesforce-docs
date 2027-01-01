---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5f4af02351c8448cd22eb3116d5344b8602c14f38e578843ffaf632f84b50fc
title: Configure Billing Type Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_billing_type_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_billing_type_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b7b1e5c71a0e4d6e8f55d349505ee541ed9da6a44124e1477af1a075e9fc212
description: Control which billing types are eligible for the Send to Billing action by configuring billing type eligibility in Agency Billing setup.
products:
  - Insurance
release: "264"
---
# Configure Billing Type Eligibility

Control which billing types are eligible for the Send to Billing action by configuring billing type eligibility in Agency Billing setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148877e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148877e70 ">To configure billing context mappings for insurance policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148877e70 ">Context Service Admin, Billing Admin, Billing Operation User,&nbsp;Insurance Brokerage
              Foundation, FSC Insurance, Insurance Brokerage Policy Management User Advanced, and
              Insurance Billing Integration User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Agency Billing Setup**.
2. Select the **Billing Type Eligibility** tab.
3. Click **New**.
4. In the **Eligible Billing Type** field, select the billing types to allow for the Send to Billing action.
5. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note If no billing type eligibility record exists in your org, all billing types are considered eligible. This default behavior ensures that existing orgs aren't impacted after an upgrade. If you create a record but leave the Eligible Billing Type field blank, no billing types are eligible, and the Send to Billing action isn't available for any policy.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important When you configure billing type eligibility, the Send to Billing action is hidden for policies whose Billing Type field doesn't match a configured eligible value. Make sure that all policies have their Billing Type field set to an eligible value before saving this configuration.