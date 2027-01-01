---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619abd0b2e46a32e832d8da1426ae38b1df2ad35c70890e93ea9796ed6309f67
title: Chat Deployment Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/live_agent_deployment_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.live_agent_deployment_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 456f4ad46f7fcdf4e0011c83c6e27972fdc6a785171d588cb1e8f353fc883876
description: Chat deployment settings control the functionality that’s available to agents and their supervisors while agents chat with customers.
products:
  - Service Cloud
release: "264"
---
# Chat Deployment Settings

Chat deployment settings control the functionality that’s available to agents and their supervisors while agents chat with customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_important.png)

Important

Legacy Chat will be retired on February 14, 2026. To avoid service interruptions to your end users, switch to enhanced Chat (formerly Messaging for In-App and Web). Enhanced Chat offers many of the legacy Chat [features that you love](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&language=en_US) plus asynchronous conversations that can be picked back up at any time. Learn about migrating in [Help](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US) and [Trailhead](https://trailhead.salesforce.com/content/learn/modules/migrating-from-legacy-chat-to-enhanced-chat).

Apply settings when you create or edit a Chat deployment.

## Basic Information

Configure the basic functionality that’s available on a particular Chat deployment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41668e90">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41668e93">What It Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Chat Deployment Name</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">
              <p>Names the deployment.</p>
              <p style="margin-bottom:0;">This deployment name, or a version of it, automatically
                becomes the <samp class="parmname">Developer Name</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Developer Name</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">Sets the API name for this deployment.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Chat Window Title</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">Sets the name of the chat window as it appears to customers.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Allow Visitors to Save Transcripts</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">Indicates whether customers can save copies of their chat transcripts after they
              finish chatting with an agent.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Allow Access to Pre-Chat API</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">
              <p>Indicates whether developers can access and implement the pre-chat API. </p>
              <p style="margin-bottom:0;">The
                pre-chat API gives developers access to potentially personal information that customers
                provide in pre-chat forms, such as the customer’s name and email address.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Permitted Domains</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">
              <p>Determines the domains that can host the deployment.</p>
              <p>When using permitted
                domains:</p>
              <ul>
                <li>List as many domains as needed, but only one per line.</li>
                <li>Use only the domain and subdomain. For example, use xyz.domain.com, domain.com, or
                  www.domain.com. Don’t include https:// or mappings to specific pages within a domain, such
                  as domain.com/page.</li>
                <li>Make sure that you specify all the domains that you want to allow to host the
                  deployment.</li>
                <li>To make the deployment usable on any domain, leave the Permitted Domains field
                  empty.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Enable Custom Timeouts</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">
              <p>Indicates whether the agent encounters a warning and timeout when one of these issues occurs:</p>
              <ul>
                <li>The customer has a network issue that isn’t resolved before the warning time
                  expires</li>
                <li>The customer closes the browser tab/window without ending the chat</li>
              </ul>
              <p style="margin-bottom:0;">If the customer is idle but keeps the chat window open, no warning or timeout
                occurs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Idle Connection Warning Duration</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">Indicates the additional duration, in seconds, that the customer can remain
              unavailable or disconnected before a warning is sent to the agent. This value is added to
              the base value of 40 seconds to determine the total duration. Appears when <samp class="parmname">Enable
                Custom Timeouts</samp> is selected.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e90 ">
              <samp class="parmname">Idle Connection Timeout Duration</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e93 ">Indicates the additional duration, in seconds, that the customer can remain
              unavailable or disconnected before the chat ends. The default value is 110 seconds. This
              value is added to the base value of 40 seconds to determine the total duration. Appears when
              <samp class="parmname">Enable Custom Timeouts</samp> is selected.
            </td>

          </tr>
        </tbody>
      </table>

## Chat Window Branding

You can optionally customize your chat windows with custom images by associating your deployment with a Salesforce Site and its static resources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41668e263">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41668e266">What It Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e263 ">
              <samp class="parmname">Branding Image Site</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e266 ">
              <p>Determines the Salesforce Site that’s associated with the deployment.</p>
              <p style="margin-bottom:0;">By associating
                your deployment with a Salesforce Site, you can customize your deployment with branding
                images. Store your branding images as static resources with your Salesforce
                Site.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e263 ">
              <samp class="parmname">Chat Window Branding Image</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e266 ">Sets the custom graphic that appears in the customer’s chat window.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e263 ">
              <samp class="parmname">Mobile Chat Window Branding Image</samp>
            </td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d41668e266 ">Sets the custom graphic that appears in the customer’s chat window when the customer
              accesses chat from a mobile site.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Customize Your Chat Branding with Salesforce Sites](https://help.salesforce.com/s/articleView?id=service.live_agent_customize_branding_with_sites.htm&release=264.0.0&type=5 "To customize your Chat implementation with images, use a Salesforce Site to upload the images for your chat window and chat buttons.")