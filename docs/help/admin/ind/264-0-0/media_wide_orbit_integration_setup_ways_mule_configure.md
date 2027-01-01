---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1675a0f82c9c940477fa7d6055723b017d73afd3182873d235ff48e40e36b175
title: Configure MuleSoft Direct App for WideOrbit WO Traffic Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_wide_orbit_integration_setup_ways_mule_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_wide_orbit_integration_setup_ways_mule_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f845b2d6013bf85a2c556733ff1d5b41f354af4f9d78f90fa27270a3769011a
description: Admins must connect their company's Salesforce instance with their MuleSoft instance and then configure the Media External Account WideOrder Integrations API MuleSoft app.
products:
  - Media
release: "264"
---
# Configure MuleSoft Direct App for WideOrbit WO Traffic Integration

Admins must connect their company's Salesforce instance with their MuleSoft instance and then configure the Media External Account WideOrder Integrations API MuleSoft app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73920e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73920e62 ">To use Integration Solutions with MuleSoft Direct:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73920e62 ">
              <p>Salesforce Administrator</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Enable access to MuleSoft Direct integrations and connect your Salesforce and MuleSoft instances.
    
    See [Enable Access to MuleSoft Direct Integrations](https://help.salesforce.com/s/articleView?id=ind.access_integrations.htm&language=en_US) and [Connect Your Salesforce and MuleSoft Instances](https://help.salesforce.com/s/articleView?id=ind.connect_to_mulesoft_instance.htm&language=en_US).
2. Enable the Media External Account WideOrder Integrations API app.
    
    1. In Setup, find and select **Mulesoft Direct**.
    2. For Media External Account WideOrder Integrations API, click **Enable**.
    3. Enter the details of your integration and click **Next**.
    4. Select your integration's authorization protocol and add these parameters.
        
         
        | Key | Value |
        | --- | --- |
        | wide\_orbit.auth.username | Enter the username of the integration user that's used to execute requests to the app. |
        | wide\_orbit.auth.password | Enter the password of the integration user that's used to execute requests to the app. |
        | wide\_orbit.auth.client\_id | Enter the client ID of your company's WideOrbit WO Traffic instance. |
        | wide\_orbit.auth.client\_secret | Enter the client secret of your company's WideOrbit WO Traffic instance. |
    5. Click **Proceed**.
        
        A named credential for the integrated WO Traffic instance and the URL for the integration are created.
    
    See [Enable Integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&language=en_US).