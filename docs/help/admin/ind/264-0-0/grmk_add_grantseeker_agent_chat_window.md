---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab1c765cc0aa764169f4de288a33ae282f95896c99ecf1a2fbefd6c1064cf4ed
title: Add the Applicant and Grantee Support Agent Chat Window to Your Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_add_grantseeker_agent_chat_window.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_add_grantseeker_agent_chat_window.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbac3456ab092c8fe276bfffb5b241a8ec0885858481299d5962f70fe2b854f1
description: Configure Messaging for In-App and Web and deploy an embedded chat widget to your Grantmaking Experience Cloud site so grantseekers can interact with the support agent.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Add the Applicant and Grantee Support Agent Chat Window to Your Site

Configure Messaging for In-App and Web and deploy an embedded chat widget to your Grantmaking Experience Cloud site so grantseekers can interact with the support agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11377e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11377e67 ">To configure Messaging and Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11377e67 ">Customize Application system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11377e67 ">To create an Embedded Service deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11377e67 ">Customize Application system permission</td>

          </tr>
        </tbody>
      </table>

1. Turn on Messaging.
    1. From Setup, enter Messaging Settings in the Quick Find box, then select **Messaging Settings**.
    2. Turn on **Messaging** and click **Save**.
2. Turn on Omni-Channel with skill-based routing and create a Routing Configuration.
    
    1. From Setup, enter Omni-Channel Settings in the Quick Find box, then select **Omni-Channel Settings**.
    2. Turn on **Enable Omni-Channel** and **Enable Skill-Based and Direct-to-Agent Routing**, then click **Save**.
    3. From Setup, enter Routing Configurations in the Quick Find box, then select **Routing Configurations**.
    4. Click **New** and create a routing configuration with these settings:
    
    - Routing Priority: 1
    - Routing Model: Most Available
    - Capacity Type: Inherited
    - Units of Capacity: 1.00
3. Create a Queue for the Applicant and Grantee Support Agent.
    1. From Setup, enter Queues in the Quick Find box, then select **Queues**.
    2. Click **New** and assign the routing configuration you created in the previous step.
    3. Under Supported Objects, add **Chat Transcript**, **Messaging User**, and **Messaging Session**.
    4. Add the agent user to the queue, then click **Save**.
4. Create an Omni-Channel Flow to route conversations to the Applicant and Grantee Support Agent.
    1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
    2. Click **New Flow**, then select **Omni-Channel Flow**.
    3. Add a **Route Work** element (1).
    4. In the Route Work element properties, create a recordId variable to pass to the Route Work element (2).![Route Work element details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/grantmaking/images/grantseeker_route_flow.png)
    5. Set **Service Channel** to **Messaging**.
    6. Set **Route To** to **Agentforce Service Agent**.
    7. For **Agentforce Service Agent**, select your grant support agent.
    8. For **Fallback Queue**, select **Select Queue**, and for **Fallback Queue ID**, select the queue you created in the previous step.
    9. Save and activate the flow.
5. Create a Messaging Channel.
    1. From Setup, enter Messaging in the Quick Find box, then select **Messaging Settings**.
    2. Click **New Channel** and select **Enhanced Chat**.
    3. Enter a name for the channel and click **Next**.
    4. Set the routing type to **Omni-Channel Flow**, select the flow and fallback queue you created in the previous step.
    5. Turn on **User Verification** and click **Save**.
6. Create an Embedded Service Deployment.
    1. From Setup, enter Embedded Service Deployments in the Quick Find box, then select **Embedded Service Deployments**.
    2. Click **New Deployment**, select **Enhanced Chat**, then select **Web** as the deployment type, and click **Next**.
    3. Enter your Grantmaking Experience Cloud domain as the site to deploy the embedded messaging to, and click **Next**.
    4. Select the messaging channel that you created in the previous step.
    5. Turn on **Add credential-based user verification** and click **Save**.
7. Add the embedded messaging component to your Grantmaking Experience Cloud site.
    1. From Setup, enter All Sites in the Quick Find box, then select **All Sites** under Digital Experiences.
    2. Click **Builder** next to your Grantmaking site.
    3. In Experience Builder, open the **Components** panel and search for **Embedded Messaging**.
    4. Drag the **Embedded Messaging** component to your site page.
    5. In the component properties panel, set **Embedded Web Deployment** to the deployment you created in the previous step.
    6. Click **Publish**.
8. Configure Content Security Policy and Trusted Sites for your Grantmaking site.
    
    This step requires the Embedded Service Deployment that you created in step 7. If you haven't completed step 7, do that first before continuing.
    
    1. From Setup, enter All Sites in the Quick Find box, select **All Sites**, then click **Builder** next to your Grantmaking site to open Experience Builder.
    2. Go to **Settings** | **Security & Privacy**.
    3. Under **Content Security Policy**, set **Security Level** to **Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts**.
    4. Get the SCRT URL from your Embedded Service deployment's install code snippet.![SCRT2URL in embedded service chat code snippet.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/grantmaking/images/grantseeker_scrt_url.png)
        
        To find the install code snippet, go to Setup, enter Embedded Service Deployments in the Quick Find box, open your deployment, and click **Install Code Snippet**. The SCRT URL is the domain in the `src2URL` attribute of the script tag.
    5. In Security & Privacy settings in Experience Builder, under **Trusted Sites for Scripts**, add the SCRT URL from the install code snippet.
    6. Add a second entry for the bootstrap URL, by using the format `deployment-URL/assets/js/bootstrap.min.js`.
9. Add your site's domain URLs to CORS, Trusted URLs, and the Embedded Messaging Site.![Domain URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/grantmaking/images/grantseeker_domain_url.png)![Experience Site URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/grantmaking/images/grantseeker_experience_site_url.png)
    
    You need two URLs: your org's My Domain URL (1) and your Experience Cloud site URL (2). To find them, go to Setup and enter My Domain in the Quick Find box for your org URL, and enter All Sites to find your Experience Cloud site URL.
    
    1. From Setup, enter CORS in the Quick Find box, then select **CORS**. To add your URLs to the Allowed Origins list, click **New**.
    2. From Setup, enter Trusted URLs in the Quick Find box, then select **Trusted URLs**. To add your URLs to the Trusted URLs list, click **New Trusted URL**.
    3. From Setup, enter Sites in the Quick Find box, then under User Interface, select **Sites**. Select the Embedded Messaging Site created with your deployment, and click **Add Trusted Domains**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-grantmaking-264-0-0-production-enus/5747f19d-6c0a-4220-83be-54ee1f5a22ff/images/icon_note.png)
        
        Note If you don't see the Embedded Messaging Site, verify that the Embedded Service Deployment saved successfully. The site is created automatically when the deployment is saved.