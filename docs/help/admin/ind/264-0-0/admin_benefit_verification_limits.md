---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 814f562c654165f846b5d89a143ddfbbd80ed9aa6694785c5dd982f9860f0d83
title: Configure Care Limit Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_benefit_verification_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_benefit_verification_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dcd12b6e569483593a908c381e39a20c22b90316962e39cb7f93fad96335214
description: Define care limit types such as co-pay, co-insurance, and more to determine the benefits that are available to a patient.
products:
  - Health
release: "264"
---
# Configure Care Limit Types

Define care limit types such as co-pay, co-insurance, and more to determine the benefits that are available to a patient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228147e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228147e66 ">To create a care limit type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228147e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, use the Quick Find box to search for and select Care Limit Type.
2. Click **New Care Limit Type**.
3. Enter a label and a name for the care limit type. For example, enter Co-Payment, Co-Insurance, Coverage Basis, Deductible, or Out-of-Pocket (Stop Loss).
4. For Metric Type, select the unit by which the benefit limit is counted.
    
    Select **Money** if the limit is on the amount that may be billed or select **Amount** if the limit involves a maximum expenditure. If the limit can’t be measured in terms of money, time, or amount, select **Text** so the user can type a description.
5. Save your changes.
6. Repeat the prior steps to add more care limit types as needed.