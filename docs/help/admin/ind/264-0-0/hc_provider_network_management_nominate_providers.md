---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f207655351f561f93ee2a267621399150bdd7c39d6f452b7d8560ff359683b7
title: Nominate a Provider to Join a Payer Network
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_network_management_nominate_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_network_management_nominate_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0735046f95c4c48cfcc2b5a7bef8b7bbfa1d9a2d5963eb9c3a27936926611fe
description: As an existing provider or a non-registered provider, you can nominate another provider to the health plan using the provider portal. Make your job easier by using the embedded forms in the portal instead of expensive, inefficient legacy paper-driven processes.
products:
  - Health
release: "264"
---
# Nominate a Provider to Join a Payer Network

As an existing provider or a non-registered provider, you can nominate another provider to the health plan using the provider portal. Make your job easier by using the embedded forms in the portal instead of expensive, inefficient legacy paper-driven processes.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44470e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44470e66 ">To nominate providers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44470e66 ">Provider Network Management for Experience Cloud Sites permission set </td>

          </tr>
        </tbody>
      </table>

1. From the provider portal, click **Nominate Peer Provider**.
2. Enter basic information such as the nominated provider’s name, address, and specialty.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important You must enter a unique combination of first name, last name, and email ID, or else the nomination fails. Also, ensure that the email ID isn’t associated with an already recruited provider.
3. Click **Nominate**.

That's all! You see an acknowledgment of your nomination. Salesforce creates a lead record for your nominated provider. Recruiting staff at the payer’s office use this lead record to complete the provider recruiting process.