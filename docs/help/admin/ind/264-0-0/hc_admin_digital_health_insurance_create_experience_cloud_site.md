---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87a923fd019f0de955983c0fe025bec39748fd67957a81a5ce72f2ff30d5c134
title: Create an Experience Cloud site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance_create_experience_cloud_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_experience_cloud_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cd4c1298a0d34178e1cad48eef8caec5f170e505a97e453ba34e8e9b30cb669
description: To give brokers a dedicated external site where they can log in and work with quotes, create an Experience Cloud site by using the partner template.
products:
  - Health
release: "264"
---
# Create an Experience Cloud site

To give brokers a dedicated external site where they can log in and work with quotes, create an Experience Cloud site by using the partner template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d223628e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d223628e64 ">To set up an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d223628e64 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter All Sites in the Quick Find box, and then select **All Sites**.
2. Click **New**.
3. To create a broker-facing site, select the **Partner Central (Enhanced)** template.
4. Enter a name for the site, and then click **Create**.
5. To make the site accessible to the required users, open the site workspace, go to Administration, and then select **Members**.
6. Add **System Administrator**, **DHI Partner User**, and **Medicare Sales Partner User** to the Selected Profiles list.
7. To make the site available for use, return to the site details page and click **Activate**.
    
    To share the site, copy the URL from the All Sites page.
8. Open **Builder**, and open the quote detail page.
9. Remove the component at the bottom of the page.
10. Add the **Tab Layout** component.
11. Add the **Insurance Quote Line Item Grid** component.
12. Publish the site.