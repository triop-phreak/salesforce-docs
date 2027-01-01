---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c67b6d2684cff1bd5b65668a67ed74bfdb6ad41fb0c1ea1c003fd3ce637e7e07
title: Create Enhanced Chat v2 Code Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enhanced_chat_v2_code_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enhanced_chat_v2_code_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa5bbc16d0adbb43d1a10ae23bc9d9b30dcccb41c2438f64f925964ca3258846
description: Customize Enhanced Chat v2 deployments with JavaScript static resource files, called code settings, that contain Enhanced Chat v2 snippet settings. Code settings load before the chat window and override any matching settings in Setup.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Enhanced Chat v2 Code Settings

Customize Enhanced Chat v2 deployments with JavaScript static resource files, called code settings, that contain Enhanced Chat v2 snippet settings. Code settings load before the chat window and override any matching settings in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="enhanced_chat_v2_code_settings__d1200e991"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="enhanced_chat_v2_code_settings__d1200e991" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
              <strong>This article applies to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced Web Chat channels</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/resources-global/_corporate/images/crossmark.png" alt="X icon"></span>
              <strong>This article doesn’t apply to:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Enhanced In-App Chat, Enhanced WhatsApp, Enhanced Facebook Messenger, Enhanced
              SMS, Enhanced Apple Messages for Business, Enhanced LINE, and Bring Your Own
              Channel</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86202e97">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86202e97 ">To create and edit an Enhanced Chat v2 deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86202e97 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify Metadata Through Metadata API Functions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86202e97 ">To set up code settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86202e97 ">Author Apex</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86202e97 ">To edit the Embedded Messaging component on an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86202e97 ">Create and Setup Experiences</td>

          </tr>
        </tbody>
      </table>

1. Create a JavaScript file that contains [Enhanced Chat v2 snippet settings](https://developer.salesforce.com/docs/service/messaging-web/references/m4w-reference/settingsAPI.html).
    
    Here's an example of a JavaScript file with snippet settings.
    
    ```
    window._snippetSettingsFile = (function() 
        embeddedservice_bootstrap.snippetSettingsFile.displayMode = 'inline';
    })();
    ```
2. [Upload the file as a static resource](https://help.salesforce.com/s/articleView?id=platform.pages_static_resources_create.htm&language=en_US). For the Cache Control field, select **Public**.
    
    Make sure that your file doesn't contain sensitive information. Public static resource files are accessible to all internet traffic, including unauthenticated users.
3. From Setup, in the Quick Find box, enter Embedded Service Deployment, and then select **Embedded Service Deployment**.
4. Click the name of your Enhanced Chat v2 deployment. Then, on the Embedded Service Deployment Settings Setup page, click **Edit Settings**.
5. In the Code Settings section, click **Add Code Setting**. Give your code setting a name and select the static resource file that you defined. Then click **Save**.
6. To use the code setting, publish your embedded service deployment.
7. To reference a code setting in Experience Builder, select your Embedded Messaging component and then enter the name of the code setting in the property editor.
8. Or, if you're using an external site, reference the code setting by name in your Enhanced Chat v2 deployment’s code snippet. For more information, see [Get started With APIs for Enhanced Web Chat](https://developer.salesforce.com/docs/service/messaging-web/guide/api-overview.html).
    
    Here's an example of how to reference a code setting for an external site.
    
    ```
    embeddedservice_bootstrap.init(
    	'000000000000000',
    	'ExampleDeployment',
    	'https://example.my.site.com/',
    	{
    	    scrt2URL: 'https://example.my.salesforce-scrt.com',
    	    codeSettingsNames: ['MyCodeSetting']
    	}
    );
    ```

To update a code setting, upload an updated file to the existing static resource.