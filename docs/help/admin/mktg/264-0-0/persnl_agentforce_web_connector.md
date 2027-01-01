---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e86aad01ca4bdb53ba27d0fc14655dfb824e729de28ca0017bce98eea3ba2255
title: Configure a Data 360 Web Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_web_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_web_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68d98011b13416375eb6320ca8a968059d5f33189a5b1f06eab87f53ab500526
description: To enable real-time behavioral tracking and provide the IndividualId context for personalized agent conversations, create a Data 360 web connector. The web connector captures customer engagement events and sends them to Data 360, where they enrich customer profiles for improved personalization.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Data 360 Web Connector

To enable real-time behavioral tracking and provide the `IndividualId` context for personalized agent conversations, create a Data 360 web connector. The web connector captures customer engagement events and sends them to Data 360, where they enrich customer profiles for improved personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24156e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24156e41 ">To set up a web or mobile app connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24156e41 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. Connect your website to Data 360 using a connector.
    
    See [Connect a Website or Mobile App to Data 360](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mobile-web-connection.html).
2. Create and upload a sitemap for the website.
    
    A sitemap is a JavaScript file that defines the logic to capture data across different pages of your website. It's used by the SDK to collect interaction data and share it with Data 360.
    
    See [Create and Upload a Sitemap](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#create-and-upload-a-sitemap).
3. Add this JavaScript configuration to the sitemap section.
    
    Use the configuration values from your Enhanced Chat deployment. See Step 7 in [Create an Enhanced Chat Deployment](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_embedded_service.htm&release=264.0.0&type=5 "To integrate agent conversations into your website, create a web deployment. For adaptive website implementations, create a custom web chat deployment to use the Enhanced Chat REST API for agent conversations outside of the standard Salesforce chat widget.").
    
    ```
    // Set local session variable with constants needed to power the Adaptive Web
    // Agent Component (AWAC)
    if (window.sessionStorage.getItem("SEARCH_COMPONENT_WEB_STORAGE_00D1Q000001fdJS") == null) {
        window.sessionStorage.setItem(
            "SEARCH_COMPONENT_WEB_STORAGE_00D1Q000001fdJS", 
            JSON.stringify({
                ORGANIZATION_ID: "00D1Q000001fdJS",
                MESSAGING_URL: "https://pspdemo.my.salesforce-scrt.com",
                DEPLOYMENT_DEVELOPER_NAME: "Web_Curation_Custom_Channel"
            })
        )
    }
    // This function must be generated from the Adaptive Web Agent Component (AWAC)
    // Library and added to the sitemap
    window.addSearchComponentToPage()
    // YOU MUST ADD THIS SECTION FROM AWAC REPO
    function addSearchComponentToPage() {
        // LIBRARY COMPILED CODE GOES HERE
    }
    ```
    
    This JavaScript connects Data 360 behavioral tracking, your website's session storage, and the Adaptive Web Agent Component (AWAC) so that the agent can conduct meaningful conversations using real-time customer context and product data.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note The `sessionStorage` key includes the OrgId (for example, `SEARCH_COMPONENT_WEB_STORAGE_00D1Q000001fdJS`). If you ever change the JSON configuration values, you must update the key.

#### See Also

- [_Salesforce Help:_ Web and Mobile App Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_web_mobile_app_connector.htm&language=en_US)