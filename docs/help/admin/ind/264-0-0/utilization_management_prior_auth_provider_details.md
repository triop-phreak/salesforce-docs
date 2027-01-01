---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 966bbe72f1fb1bffbf25cdcc7477624c6dc03285b988c6f251aa2e51cea4dd0f
title: Add Provider Details to the Authorization Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_prior_auth_provider_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_prior_auth_provider_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de24d0e53acb27e1c4d247de0cea8baadf2676329f96a5bebea18214936215bf
description: Enter information about the requesting provider, servicing provider, and the servicing facility where the service will occur. You can automatically see if the provider is inside or outside the payer network.
products:
  - Health
release: "264"
---
# Add Provider Details to the Authorization Request

Enter information about the requesting provider, servicing provider, and the servicing facility where the service will occur. You can automatically see if the provider is inside or outside the payer network.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You aren’t required to add provider details for a concurrent review that's linked to an existing request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d250477e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d250477e69 ">To add provider details:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d250477e69 ">Health Cloud Utilization Management, OmniStudio User, and RuleEngine Runtime
              permission sets</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, go to the Utilization Management for Payers app, and do the following:
    1. Select an authorization request type.
    2. Run an eligibility check for your care request.
    3. Add care request details to the authorization request.
2. Under Requesting Provider, add the provider’s name. The NPI (National Provider Identifier), Taxonomy Code, and Certification Type are auto-populated.
3. By default **The servicing provider is the same as the requesting provider** is selected. If the requesting provider doesn’t provide the service requested, deselect the checkbox and add the provider’s name under Servicing Provider.
4. For Servicing Facility, enter the name of the healthcare facility where the patient receives the requested care. The Location and Location Type are automatically displayed.
5. Click **Next** to upload supporting documents for the care request.