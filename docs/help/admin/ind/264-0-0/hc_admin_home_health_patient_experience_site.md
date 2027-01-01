---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e9d94f79c1c40fe10a6d48f9720deee5bb7b82387cbb23a26a94f31a09680b8
title: Build an Experience Site for Home Health Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_patient_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f8696a3fe914a008a55d69d0166b78a9edb883ecc58f9d96413554db8dbc9ce
description: Set up an Experience Cloud site with the Home Health Patient Visits lightning component to keep your patients connected with their home health agency. Patients can easily access the site from their personal devices to manage their past, current, and upcoming home visits.
products:
  - Health
release: "264"
---
# Build an Experience Site for Home Health Patients

Set up an Experience Cloud site with the Home Health Patient Visits lightning component to keep your patients connected with their home health agency. Patients can easily access the site from their personal devices to manage their past, current, and upcoming home visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Health Cloud for Community Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104833e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104833e63 ">To set up an Experience site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104833e63 ">
              <p style="margin-bottom:0;">Health Cloud Foundation Permission Set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If your organization already has an Experience cloud site set up for patients, you can use the same to add the Home Health Patient Visits component.

1. From Setup, under Digital Experiences, click **All Sites**.
2. Click **New**, select the Build Your Own (Aura) template, and click **Get Started**.
3. Enter a name and URL for the site, and then click **Create**.
4. From the Workspaces page, select **Administration**.
5. In the Members section, add the community user profile that you set up for patients.
6. From the Administration menu, click **Builder**.
7. In the Builder, place the Home Health Patient Visits component on the home page.
8. (Optional) If your org wants to use the Amazon Connect feature for connecting patients to the home health agency, select **Show Call Option**, and enter the home health agency’s phone number.
    
    If you don’t enter a phone number, the site connects the patients to the care resource of the particular visit.
9. Preview and publish your site.
    
    (Optional) Use [Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps.htm&type=5&language=en_US) if your org wants to publish the site as a mobile app.

#### See Also

- [_Salesforce Help_: Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Mobile Publisher for Salesforce App](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps.htm&type=5&language=en_US)
- [_Salesforce Help_: Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US)
- [_Salesforce Help_: Build and Customize Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build.htm&type=5&language=en_US)