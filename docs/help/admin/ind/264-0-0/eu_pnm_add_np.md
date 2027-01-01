---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00e103d7292702ca35a33d80fca76814bed707d7d791a2ab129cc8e19ef3d24a
title: Register Network Participations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_add_np.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_add_np.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d56991fc794df9dec9e9ee0521bafa8de5f7c959d669600b4a502e9b2096b69e
description: To register network participations for a provider, use the Network Participation component on the provider’s business account or person account record page.
products:
  - Health
release: "264"
---
# Register Network Participations

To register network participations for a provider, use the Network Participation component on the provider’s business account or person account record page.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68679e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68679e66 ">To create network participations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68679e66 ">
              <p>Create, Edit, Update, and Delete access on Payer Provider Contract</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create, Edit, Update, and Delete access on Healthcare Facility
                Network</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68679e66 ">To manage network participations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68679e66 ">
              <p>Read access on Healthcare Facility</p>
              <p>AND</p>
              <p>Read access on Healthcare
                Practitioner Facility</p>
              <p>AND</p>
              <p>Read access on Healthcare
                Provider</p>
              <p>AND</p>
              <p>Read access on Healthcare Payer
                Network</p>
              <p>AND</p>
              <p>Read access on Contract</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Read access on
                Account</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the account record of the provider or provider group that you want to register network participations for.
2. Click **New Participation**.
3. Select the practice locations that you want to enroll in your network participation, and click **Next**.
4. If you’re creating a network participation for a provider group from its Business Account record, choose whether to create network participations only for specific members or for all members. Then, select the members that you want to create network participations for, and click **Next**.
    
    If you selected multiple locations on the previous page, a network participation is created for each provider associated with those locations.
    
    If the provider group doesn’t have any members, then network participations are created for just the provider group.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note This step is bypassed if you’re creating a network participation for a person account record. The provider for this network participation is the provider represented by that person account.
5. Select the payer networks that you want to affiliate your network participations with, and click **Next**.
6. Enter a start date and an end date for the network participations, and click **Next**.
    
    If you have a contract in place for these network participations, you can add that on this page too.
7. Review your network participations that you want to register, and save your selections.

After you save the network participations, you can view them in the Network Participation component on the Business Account, Person Account, and Healthcare Payer Network record pages. The network participations listed in the component are filtered by the record where you’re viewing the list from.