---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753d71e06fa7caabf75046cad5718db8a670096080f8e13bd9c3719a90503330
title: Create Distance Reimbursement Rules in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_timesheets_reimbursement_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_timesheets_reimbursement_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81bc0370e9329e5dd700e20ed5895c72b266f916d983f8683c872831ae17c073
description: Track your reps’ distances that qualify for reimbursement when your reps rely on Salesforce Maps for customer visits. Your reps benefit from you automating distance tracking, because they get more time to focus on growing the business.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Create Distance Reimbursement Rules in Salesforce Maps

Track your reps’ distances that qualify for reimbursement when your reps rely on Salesforce Maps for customer visits. Your reps benefit from you automating distance tracking, because they get more time to focus on growing the business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1950e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1950e62 ">To configure installed packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1950e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Click **Configure** next to the Salesforce Maps package.
3. Select **Mileage Administration**.
4. Under Reimbursement Rules, select **Create**. Add a rule name that corresponds with the type of rule that you select for starting or stop-based distances.
    
    ![Reimbursement rule for calculating qualified distances](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/maps_settings_timesheets_distance_rules.png)
5. Specify parameters for distances that don’t qualify for reimbursement.
    
    For example, your company reimburses for all distances except the first 5 miles from your reps’ homes. You create a starting distance rule with a minimum distance to start calculations for 5 miles.
6. Save your work.