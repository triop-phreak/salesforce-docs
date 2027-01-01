---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c34a0e51297eb38570e2f578f56cac1f2f9b7ae35ac6b0478ceb0fe6a56484b2
title: Verify Home Visits Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_verify_visits_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_verify_visits_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71c4aa42547001713dadb00ad4898c1906e11f4244b7e72d2c428e5179ca0fdb
description: As a scheduler or agent, you can help your care resource to manually verify their visit when they face disruptions such as limited mobile connectivity, app issues, or any unexpected error during automatic verification. Manual verification is useful in such difficult situations, and helps to easily track visit details on time and with accuracy. Care resources call you from either their device or another device, and request a manual verification. You verify the visit and the start and end details are updated.
products:
  - Health
release: "264"
---
# Verify Home Visits Manually

As a scheduler or agent, you can help your care resource to manually verify their visit when they face disruptions such as limited mobile connectivity, app issues, or any unexpected error during automatic verification. Manual verification is useful in such difficult situations, and helps to easily track visit details on time and with accuracy. Care resources call you from either their device or another device, and request a manual verification. You verify the visit and the start and end details are updated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d196427e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d196427e60 ">To verify visits manually:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d196427e60 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

1. Verify the start details of a visit manually.
    1. From the App Launcher, find and select **Home Health**.
    2. Go to the Accounts tab and open the patient’s record page, or go to the Care Resource tab and open the care resource’s record page.
    3. In the All Home Visits section, select the visit for verification, click the Action button, and then select **Verify Visit Start**.
        
        The manually verified visit start date and location are saved in the Care Service Visit record.
2. Verify the end details of a visit manually.
    
    1. From the App Launcher, find and select **Home Health**.
    2. Go to the Accounts tab and open the patient’s record page, or go to the Care Resource tab and open the care resource’s record page.
    3. In the All Home Visits section, select the visit for verification, click the Action button, and then select **Verify Visit End**.
        
        The manually verified visit end date and location are saved in the Care Service Visit record.
    
    That’s it. The manual verification of the visit is complete.

#### See Also

- [_Salesforce Help_: Set Up Electronic Visit Verification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_verification.htm&type=5&language=en_US)