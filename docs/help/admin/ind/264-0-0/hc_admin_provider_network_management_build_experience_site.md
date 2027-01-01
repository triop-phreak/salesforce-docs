---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63048acd894269576254e89cbf2c43e4df250e38863044a3f78c89449b21be49
title: Build an Experience Cloud Site for Your Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_build_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_build_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14bc691bf1e3c0ad310f30a6b3d21f53316a8adbe14fa08f85071b998a031e9b
description: Set up an Experience Cloud site for your providers, and then embed the required Omniscripts and Flexcards for the providers to complete their enrollment in the payer network. New or peer providers can complete the registration or nomination process without logging into the portal. They have an option to use their 10-digit unique National Provider Identifier (NPI) number to pre-fill information and streamline the registration process. Registered providers must log in to complete the credentialing process.
products:
  - Health
release: "264"
---
# Build an Experience Cloud Site for Your Providers

Set up an Experience Cloud site for your providers, and then embed the required Omniscripts and Flexcards for the providers to complete their enrollment in the payer network. New or peer providers can complete the registration or nomination process without logging into the portal. They have an option to use their 10-digit unique National Provider Identifier (NPI) number to pre-fill information and streamline the registration process. Registered providers must log in to complete the credentialing process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93028e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93028e66 ">To set up an Experience site for Provider Network Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93028e66 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Provider Network Management for Experience Cloud Sites</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, under Digital Experiences, click **All Sites**.
2. Click **New**, select a template, and click **Get Started**.
3. Enter a name and the URL for your provider portal.
4. Click **Create**.
5. From Workspaces, click **Builder** to open the Experience Builder.
6. In the Builder, create a standard page named Join Our Network with the URL /joinournetwork.
    1. Open the Home menu at the top of the page, and then click **New Page**.
    2. Select a **Standard** page, and then click **New Blank Page**.
    3. Select the **Flexible Layout**, and then click **Next**.
    4. Enter Join Our Network as the page name and enter /joinournetwork as the URL. The API name defaults from the page name.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
        
        Note The Builder appends the API name you enter with \_\_c so that your API name uses the appropriate format. For example, if you enter JoinOurNetwork, the API name for the page is JoinOurNetwork\_\_c.
7. Click **Create**.
8. Access the page settings from the page menu at the top of the page, and then select **Public** in the Page Access setting to make the page publicly available for your provider users.
9. From the Components menu, find and select the Flexcard component, and then drag two Flexcard components onto the Join Our Network page.
10. Configure the Flexcards to launch the Registration and Nomination process. To integrate NPPES NPI Registry to enable users to register using their NPI number, select **HealthCloudPNMJoinOurNetworkCardWithNPPES** as the Flexcard name in the first Flexcard component, and then select **HealthCloudPNMNominatePeerWithNPPES** as the Flexcard name in the second Flexcard component. If you're not integrating with the NPPES NPI Registry, select these Flexcards instead: **HealthCloudPNMJoinOurNetworkCard** and **HealthCloudPNMNominatePeer**. This table lists the Omniscripts that launch from each Flexcard.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d93028e259-option" id="d93028e263">HealthCloudPNMJoinOurNetworkCardWithNPPES</th><td style="vertical-align:top;" headers="d93028e259-desc d93028e263">Launches ProviderRegistrationWorkflowWithNPPES</td></tr><tr class=""><th style="vertical-align:top;" headers="d93028e259-option" id="d93028e272">HealthCloudPNMNominatePeerWithNPPES</th><td style="vertical-align:top;" headers="d93028e259-desc d93028e272">Launches ProviderNominationWorkflowWithNPPES</td></tr><tr class=""><th style="vertical-align:top;" headers="d93028e259-option" id="d93028e281">HealthCloudPNMJoinOurNetworkCard</th><td style="vertical-align:top;" headers="d93028e259-desc d93028e281">Launches ProviderRegistrationWorkflow</td></tr><tr class=""><th style="vertical-align:top;" headers="d93028e259-option" id="d93028e290">HealthCloudPNMNominatePeer</th><td style="vertical-align:top;" headers="d93028e259-desc d93028e290">Launches ProviderNominationWorkflow</td></tr></tbody></table>
11. Go to your site's Home page by selecting it from the page dropdown.
12. Access the page settings from the page menu at the top of the page, and then select **Requires Login** in the Page Access setting to make the page available only to authenticated users.
13. Drag and place another Flexcard component onto the page, and then select **HealthCloudPNMApplicationCredentiallingPortalCard** as the Flexcard name.
14. To guide providers through the creation of a referral, add the Create Referral flow to a new or an existing page.
    
    For example, add a Referral page, drag the Flow component to the canvas, and then select the Create Referral flow. Then add a menu item for your new page to the default navigation.
15. Publish your site.
16. Go back to the Digital Experiences page, click **Workspaces** next to your site, and then select **Administration**.
17. Go to **Settings**, and then activate the site.

Your users can now see the Join Our Network and Nominate Peer Provider buttons on the unauthenticated Join Our Network page and they can launch the registration and nomination processes respectively. The registered and recruited providers also see the Start Credentialing button on the home page and can launch the credentialing process. If you added the Create Referral flow to the site, your users can follow the flow steps to create a referral for a new or an existing patient.

#### See Also

- [_Salesforce Help_: Add a Standard OmniScript Component to an Experience Cloud Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_standard_omniscript_component_to_an_experience_page_20341.htm&type=5&language=en_US)
- [Configure the Create Referral Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_flow.htm&release=264.0.0&type=5 "Use Flow Builder to automate your referral creation process. With the Create Referral Flow, your users provide relevant patient, provider, and facility details, and the flow creates related referral records for them. Add the Create Referral flow to the patient account record page and the Clinical Service Request detail page. The flow is also available as a quick action for provider search results.")