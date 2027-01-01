---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a2686e738c8f59d6593696684487b53ffdba8980905e8735a08a6fe2f23b49
title: Set Up Experience Site for Self Check-In with QR Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_experience_site_for_self_check_in_with_qr.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_experience_site_for_self_check_in_with_qr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07feb6d6292f4fd77c7a1616d383fde405d9efaa8b2fa2e29e2cb34a370035d8
description: Create an experience site for your authenticated and unauthenticated users to check in to a waitlist using a QR code.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Set Up Experience Site for Self Check-In with QR Codes

Create an experience site for your authenticated and unauthenticated users to check in to a waitlist using a QR code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60728e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60728e66 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60728e66 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60728e66 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60728e66 "><a name="ls_set_up_experience_site_for_self_check_in_with_qr__ul_lnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_self_check_in_with_qr__ul_lnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60728e66 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60728e66 "><a name="ls_set_up_experience_site_for_self_check_in_with_qr__ul_mnq_2lk_sbc"><!-- --></a>
              <ul id="ls_set_up_experience_site_for_self_check_in_with_qr__ul_mnq_2lk_sbc">
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Create an Experience Cloud Site.
    
    See [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US).
2. In the builder, create a custom page with public access.
    
    See [Create Custom Site Pages with Experience Builder](https://help.salesforce.com/s/articleView?language=en_US&id=sf.community_builder_create_page.htm&type=5).
3. Add the QR Code component to a new page.
    1. Open the Pages menu on the top toolbar, and then click **New Page**.
    2. Click **Standard Page**, and then click **New Blank Page**.
    3. Select a layout, and then click **Next**.
    4. Enter a name, such as Self Check-In and a URL, such as self-check-in.
    5. Enter an API Name, and then click **Create**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
        
        Note If you don’t specify an API name, Salesforce assigns one by using the name that you entered. You can find the name used in the properties of the page.
    6. In the Builder, click **Components** ![components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_exp_site_components_icon.jpg), and then drag the **Self Check-in** component onto your page.
4. Save your changes and publish them.