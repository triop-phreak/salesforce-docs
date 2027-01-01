---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 760d551bb9e12045499a761314954fefc258935faa4327553a9fa73131949167
title: Get Patient Benefits and Quotes for Home Visit Budgeting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_get_benefit_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_get_benefit_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7640d60a3bb45a1ebf434fe762a2cbfa3c78ec03ca63c55bdfe6da20b00d4d6
description: As a care coordinator, get a list of coverage benefits and quotes associated with a patient for a particular time period so that you can calculate the budget for home visits.
products:
  - Health
release: "264"
---
# Get Patient Benefits and Quotes for Home Visit Budgeting

As a care coordinator, get a list of coverage benefits and quotes associated with a patient for a particular time period so that you can calculate the budget for home visits.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114688e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114688e62 ">To get benefits and quotes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114688e62 ">Home Health Quote</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can manage budgets and quotes depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. From the App Launcher, find and select **Home Health**.
2. From the Accounts tab, open the patient’s record page.
3. On the Budget tab, in the Budget Calculator section, select a start date and an end date.
4. If necessary, enter one or more member plans of the patient.
5. Click **Get Benefits and Quotes**.

The Benefits and Quotes sections list the patient's benefits and quotes respectively for the selected time period and member plans.

#### See Also

- [_Salesforce Help_: Set Up Quoting and Budgeting for Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_quoting_budgeting.htm&type=5&language=en_US)