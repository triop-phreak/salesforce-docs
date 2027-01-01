---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 206847659afc8882d2c2b2da31aebecb826d21fd39165548d2bc8182dbefc73c
title: Create a Provider Affiliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_create_provider_affiliations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_create_provider_affiliations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efcfcaf55b8b473239b2e0ba09c801259f8a274df50489b50c762d2c20c93676
description: Define the affiliation between Healthcare Professionals (HCPs) and Healthcare Organizations (HCOs) by creating provider affiliation records. Use these records to track their roles, interests, and influence for comprehensive relationship management.
products:
  - Life Sciences
release: "264"
---
# Create a Provider Affiliation

Define the affiliation between Healthcare Professionals (HCPs) and Healthcare Organizations (HCOs) by creating provider affiliation records. Use these records to track their roles, interests, and influence for comprehensive relationship management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97253e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97253e68 ">To create a provider affiliation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97253e68 ">
              <p>Life Sciences Core </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts**.
2. Select the account record that you want to create the affiliation for.
3. Select **Affiliations**, and then click **New**.
4. Select an account and a related account.
5. Select a role.
6. If it’s a primary affiliation, select **Primary**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When you mark an HCP-HCO affiliation as primary, the primary flag is cleared on the HCP's other HCP-HCO affiliations. Affiliations between two HCPs (HCP-HCP) are exempt and keep their primary flag. This automatic change doesn't start the Data Change Request approval process. See [Considerations for Primary Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_considerations_primary.htm&release=264.0.0&type=5 "Review how the primary flag behaves across an account's affiliations and how primary affiliation changes interact with Data Change Requests.").
7. For workplace affiliations, select **Hard** as the affiliation type; otherwise, select **Soft**.
8. Select an effective start date and an effective end date for the affiliation.
9. Save your changes.