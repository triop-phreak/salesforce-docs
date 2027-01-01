---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982a15a5ffaf8033a6a3ed8b4852330bb1684bd574d9e378eb4d914444a93bd6
title: Schedule an Apex Job To Calculate Referral Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_schedule_apex_to_calculate_referral_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_schedule_apex_to_calculate_referral_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f2a1638f2aa0e44f57817fb711f6d8804ce4b0de962e72760700c370d457519
description: Keep your referral scores for each practitioner up-to-date by scheduling an Apex job to calculate the number of converted referrals.
products:
  - Health
release: "264"
---
# Schedule an Apex Job To Calculate Referral Scores

Keep your referral scores for each practitioner up-to-date by scheduling an Apex job to calculate the number of converted referrals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d245815e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d245815e66 ">To schedule an Apex job:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d245815e66 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Instead of using Lead and Opportunity objects to manage referrals, use the Clinical Service Request object and automation tools built for the FHIR R4-aligned Clinical Data Model. To benefit from new and enhanced referral management features in the future, you must use objects in the Clinical Data Model.

Referral Scores tell you the conversion percentage for each referring practitioner. The scores are based on the number of converted referrals vs. the total referrals for each practitioner.

Total referrals are the count of referrals submitted in the last six months by this referring practitioner. Converted referrals are a count of those referrals that have a status of “Closed-Converted”. To keep these values up-to-date, schedule an Apex job that calculates these numbers and displays them in the Total Referrals and Converted Referrals fields on the contact record:

1. From Setup, in the Quick Find box, enter Apex Classes, then select **Apex Classes**.
2. Click **Schedule Apex**.
3. Enter a Job Name such as Calculate Referral Scores.
4. For Apex Class, search for and select **HcReferrerScoreScheduledJob**.
5. Specify how often you want the job to run.
    
    - For **Weekly**—enter one or more days of the week that the job runs (such as Monday and Wednesday).
    - For **Monthly**—enter either the date that the job runs or the day (such as the second Saturday of every month).
    - Specify the start and end dates. If you enter a single day, the job runs only one time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note We recommended scheduling the job to run daily by choosing Weekly and selecting each day.
6. Save your changes.
    
    View or change the details of your scheduled job by going to **Settings** > **Scheduled Jobs**, and clicking **Manage** next to the job name.

#### See Also

- [Schedule an Apex Class](https://help.salesforce.com/s/articleView?id=ind.tpm_task_schedule_server_process.htm&type=5&language=en_US)