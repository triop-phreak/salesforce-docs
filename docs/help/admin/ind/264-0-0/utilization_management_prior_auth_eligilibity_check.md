---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdef2dce73de92267d71116dad12ecdb8610d12fd44e58db369824ca8cd44ff7
title: Run an Eligibility Check for Your Care Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_prior_auth_eligilibity_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_eligilibity_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9352397d255f5eafee2cb78b439ca4a32465156ea63dfa2fbd71e3170a8d2143
description: Verify members’ benefits coverage and check which care request services require an authorization.
products:
  - Health
release: "264"
---
# Run an Eligibility Check for Your Care Request

Verify members’ benefits coverage and check which care request services require an authorization.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You aren’t required to run an eligibility check for a concurrent review that's linked to an existing request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82749e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82749e69 ">To run an eligibility check:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82749e69 ">Health Cloud Utilization Management, OmniStudio User, and RuleEngine Runtime
              permission sets</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, go to the Utilization Management for Payers app.
2. Select an authorization request type.
3. In the Check Eligibility window, search for the member by name or ID.
    
    The member name and birthdate are auto-populated.
4. For concurrent review that’s not linked to an existing request, select the review type as Inpatient or Outpatient.
5. Select the service date for the authorization request, and click Show Member Plans.
6. Select an insurance plan your member is enrolled in.
7. Check if the member’s required service needs authorization.
    1. Click **Search Codes**.
    2. Enter and select a code set name or code. The available codes and code set names are set up by your admin.
    3. Save your changes.
    4. Back on the Check Eligibility screen, select **Search Codes** to add more codes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note You can add a total of 12 codes.
    5. Click **Check**.
        
        You can see which of the searched codes require an authorization. This check is automatically run based on rules configured by your admin. Contact your admin for more information.
8. Click **Next** to go to the next screen in the Authorization process.