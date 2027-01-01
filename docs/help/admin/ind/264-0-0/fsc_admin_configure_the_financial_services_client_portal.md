---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3812d0b368a7313d53bf6206df76bf59df02a4720236ec049398c001edd305f9
title: Configure the Financial Services Client Portal for Self-Service Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_configure_the_financial_services_client_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_configure_the_financial_services_client_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d887d82be3610daab3e832ee6dbbf511fbe96598fd6dcb918aa30538e8903ac0
description: Create an experience site using the Financial Services Client Portal template to give your customers access to the self-service capabilities.
products:
  - Financial Services
release: "264"
---
# Configure the Financial Services Client Portal for Self-Service Capabilities

Create an experience site using the Financial Services Client Portal template to give your customers access to the self-service capabilities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, and Unlimited editions where <span>Financial Services Cloud</span> license is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d254443e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254443e57 ">To create a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254443e57 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254443e57 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254443e57 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an Experience Cloud admin,
                publisher, or builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you can create a Financial Services Client Portal, enable Digital Experiences in Salesforce.

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
2. Click **New**, and select the Financial Services Client Portal template.
3. Click **Get Started**.
4. Enter a site name.
5. For the URL, enter the name of your site.
    
    This name is appended to the domain that you created when you enabled Digital Experiences. For example, if your site’s domain name is fscna45.my.site.com and you’re creating a bank site, you can enter MyBank to create the URL fscna45.my.site.com/MyBank.
6. Click **Create**.
7. Click **Administration**, and then under Settings, click **Activate**.
8. Under Members, from the Search dropdown, select **Customer**.
9. From Available Profiles, select your cloned community user profile, and then click **Add**.
10. Save your changes.

#### See Also

- [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US)
- [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US)
- [Create a Self-Service Financial Services Client Portal](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_fsc_portal_create.htm)
- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)
- [Create Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&type=5&language=en_US)