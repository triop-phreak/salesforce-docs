---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cec0968268205dff8906af5a9148b7cc61208bacea2eafd9616699cd7f1baa7a
title: Release Your Patient or Member Experience Cloud Site as an App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_community_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_community_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ead0d0fdf92b1a7f24fa50037392bcdb7c63a36777f8784ff84ec0ca319f465b
description: With Salesforce Mobile Publisher, you can create your own dedicated, branded app that helps people stick with goals and get faster access to treatment. You can convert an existing Experience site to a mobile app, or you can create one using a handy template provided by Health Cloud.
products:
  - Health
release: "264"
---
# Release Your Patient or Member Experience Cloud Site as an App

With Salesforce Mobile Publisher, you can create your own dedicated, branded app that helps people stick with goals and get faster access to treatment. You can convert an existing Experience site to a mobile app, or you can create one using a handy template provided by Health Cloud.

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
      </table>

1. Make sure your care coordinators have access to associated goals when they work with care plans.
    
    If your care plan interface doesn't have a tab representing the Goals custom object, create one.
2. Install the Health Cloud App Template for Patients and Members package from [http://industries.force.com/healthcloudextensionpatientapp](http://industries.force.com/healthcloudextensionpatientapp).
3. Set up a new patient or member Experience Cloud site especially for mobile use.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip You can use an existing Experience Cloud site, but our special template makes it easy and quick to create a fresh Experience Cloud site that's optimized for mobile.
    
    1. In Setup, find **Digital Experiences** and select **All Sites**.
    2. Click **New** and select **Health Cloud App Template**.
        
        Health Cloud App Template is a pre-built Experience Cloud site that you can customize to fit your own organization's requirements.
    3. Click **Get Started** and follow the wizard.
        
        ![Customize your patient app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/health_patient_app_builder.png)
4. Create your mobile app using the [Mobile Publisher instructions](https://help.salesforce.com/articleView?id=branded_apps_commun_app.htm&language=en_US).

Your users can now download and install the app from the App Store or Google Play.

#### See Also

- [Salesforce Help: Mobile Publisher](https://help.salesforce.com/articleView?id=branded_apps_commun_app.htm&language=en_US)