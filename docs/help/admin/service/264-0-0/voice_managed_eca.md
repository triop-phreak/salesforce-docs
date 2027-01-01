---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 266587b4498912f9c13e5a2b8f05962703a3877afca5c63720a5ab5392bb97b4
title: Maintain Your Managed External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_managed_eca.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_managed_eca.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d48d48894692bd23b32a342831a8dc28dcfa2d2600665673ffbc7a4c93d3081
description: When you create a contact center, Salesforce automatically generates a managed external client app (ECA) to handle your SAML single sign-on (SSO) authentication. Because Salesforce manages this external client app as part of your contact center provisioning, you can’t access or edit it from the External Client App Manager in Setup. Instead, manage all settings and policies for this app from your contact center settings.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Maintain Your Managed External Client App

When you create a contact center, Salesforce automatically generates a managed external client app (ECA) to handle your SAML single sign-on (SSO) authentication. Because Salesforce manages this external client app as part of your contact center provisioning, you can’t access or edit it from the External Client App Manager in Setup. Instead, manage all settings and policies for this app from your contact center settings.

### Required Editions

When you refresh a sandbox and recreate your contact center, manage the profiles or permission sets from the **Contact Center Details** page. This is because only packaged external client apps are copied to the sandbox during a sandbox refresh.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13189e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13189e71 ">To view the Amazon Contact Centers page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13189e71 ">Customize Application AND Manage Call Centers</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13189e71 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13189e71 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note For Voice that’s manually integrated with your Amazon Connect instance by importing the contact center definition file, you can edit the local external client app only from the External Client Apps Manager. See [Create Local External Client App for Manually Integrated Contact Centers](https://help.salesforce.com/s/articleView?id=service.voice_create_connected_app.htm&type=5&language=en_US).

To view or edit the settings for your managed external client app:

1. From Setup, in the Quick Find box, enter `Voice`, and then select **Voice Settings**.
2. Click the name of your contact center to open the Contact Center Details page.

From the Contact Center Details page, manage these external client app configurations:

- SAML Policies: Update your authentication settings, such as the Entity URL, ACS URL, Issuer, and identity provider certificates.
- Custom Attributes: Edit the values for specific custom attributes, such as the RoleSessionName attribute used in the custom username format of contact center users.
- App Policies: Assign or remove user profiles and permission sets to control which users can log in to the contact center and your telephony provider.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

If you use Salesforce Contact Center with Amazon Connect (SCC-AC) and rely on connected apps, contact Salesforce Support to enable the **Allow creation of connected apps** org setting to create new connected apps. Existing SCC-AC connected apps continue to work and can be installed in new orgs via the SCC-AC package installation. For more information, see [this page](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US).