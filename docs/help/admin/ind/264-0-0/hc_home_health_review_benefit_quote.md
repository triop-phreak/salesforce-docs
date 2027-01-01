---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26d73c88c6a7a76049f5eeab67a2430935f10887656ce127992fa04c6d91dbce
title: Review Patient Benefits and Quotes for Home Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_review_benefit_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_review_benefit_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a32ecd8575356fbb75b8b6a21ce26be186a210a53f3f7c2cfede38fc1705a9ea
description: As a care coordinator, review the patient's benefit and quote information for accurate budget calculation. Make the required changes before you send the budget document for your patient's approval.
products:
  - Health
release: "264"
---
# Review Patient Benefits and Quotes for Home Visits

As a care coordinator, review the patient's benefit and quote information for accurate budget calculation. Make the required changes before you send the budget document for your patient's approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on
                license
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181587e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181587e62 ">To review benefits and quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181587e62 ">Home Health Quote</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can manage budgets and quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Budget tab, review the budget details.
    1. Get the benefits and quotes for the patient.
    2. Add benefits for the patient.
4. Review the coverage benefits and quotes for any updates.
5. If necessary, edit the benefits.
    
    1. Click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png), and select **Edit**.
    2. Update the unit count for the benefit and save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    You can't edit a quote on the Budget tab. To make any changes, go to the Quote record page.
6. If necessary, remove a benefit or quote from the budget calculation.
    1. Click ![Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png), and select **Remove**.
        
        A message confirming the removal appears.
    2. Click **Remove**.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)