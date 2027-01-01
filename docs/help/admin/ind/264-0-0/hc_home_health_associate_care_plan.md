---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a4f73a0016df02de0de88ed9c6d2da75bd537a04e2dc102f7c9e260430e607
title: Associate Care Plans With a Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_associate_care_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_associate_care_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3faea6feba9fe0e50d8e93f2efd834463a383481cbf2b7a548d6aace5e48600
description: Provide personalized care and meet the individual needs of your patients by associating the right care plans, goals, and problems with your start of care visit or recurring visit. It’s essential that you partner with patients and help them play an active role in their healthcare to optimize their care and improve health outcomes.
products:
  - Health
release: "264"
---
# Associate Care Plans With a Visit

Provide personalized care and meet the individual needs of your patients by associating the right care plans, goals, and problems with your start of care visit or recurring visit. It’s essential that you partner with patients and help them play an active role in their healthcare to optimize their care and improve health outcomes.

### Required Editions

Use a predefined care plan or create a custom plan that meets your patient’s needs. After you associate a care plan with a recurring visit, the same association is applied to all visits that belong to the selected visit’s care service visit plan. If you update the care plan association for one of the visits, all related visits are also updated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140857e45">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140857e45 ">To associate care plans:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140857e45 ">Manage Home Health and Care Plans Access permission set license</td>
          </tr>
        </tbody>
      </table>

Before you begin, ensure that you’ve set up care plans, goals, and problems. If you can’t find the care plan that you’re looking for, create one by clicking **New Care Plan** under the Care Plan tab.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Home Health only integrates with care plans created using Integrated Care Management.

1. From the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. In the All Home Visits section of the Home Health Visits component, select a visit, click the Action button, and then select **Associate Care Plan**.
    
    The Associate Care Plan window appears.
4. Do one of the following:
    
    - Select a care plan, and then click **Associate**. The care plan is associated with the visit.
    - Select a care plan and problem, and then click **Associate**. The problem, within the context of the care plan, is associated with the visit.
    - Select a care plan, problem, and goal, and then click **Associate**. The goal, within the context of the problem and care plan, is associated with the visit.
    
    That’s it, the care plan association is complete. You can see the details in the Care Plan section.

#### See Also

- [_Salesforce Help_: Integrate Home Health with Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_care_plan.htm&type=5&language=en_US)
- [_Salesforce Help_: Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management.htm&type=5&language=en_US)