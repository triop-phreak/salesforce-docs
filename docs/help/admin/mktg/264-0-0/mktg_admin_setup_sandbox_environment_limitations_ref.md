---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a704b60c3422fcce99876919c798260fea19d399945b0c10d42319a04bdcac11
title: Environments and Limitations for Sandboxes in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_setup_sandbox_environment_limitations_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_sandbox_environment_limitations_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f32abfafed98547eced37c5293606f16fbf2d16d8f788500b398e28b01f9d8f8
description: When you create a sandbox, most Marketing Cloud Next features are available for customization and testing. If an object isn’t replicated from the production org, you can re-create it in the sandbox org.
products:
  - Marketing
release: "264"
---
# Environments and Limitations for Sandboxes in Marketing Cloud Next

When you create a sandbox, most Marketing Cloud Next features are available for customization and testing. If an object isn’t replicated from the production org, you can re-create it in the sandbox org.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16112e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16112e55 ">To create a sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16112e55 ">
              <p>Manage Dev Sandboxes (Developer or Developer Pro only)</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage
                Sandboxes (all sandbox types)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16112e55 ">To deploy <span>Data 360</span> objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16112e55 "><span>Data Cloud Architect</span></td>

          </tr>
        </tbody>
      </table>

## Supported Features and Objects

The table lists the Marketing Cloud Next objects that are replicated to and deployable from a sandbox. To learn how specific platforms work in a sandbox org, see [Sandboxes: Staging Environments for Customizing and Testing](https://help.salesforce.com/s/articleView?id=platform.deploy_sandboxes_parent.htm&language=en_US).

    
| Feature | Replicated in developer/developer pro Sandbox | Replicated in partial copy sandbox | Replicated in Full sandbox | Deployable to another org |
| --- | --- | --- | --- | --- |
| Brief records | No | Yes | Yes | No |
| Business Units | Yes | Yes | Yes | No |
| Campaign records | No | Yes | Yes | No |
| Communication subscription | No | Yes | Yes | No |
| Marketing flows | Yes | Yes | Yes | Yes |
| Scoring rules | Yes | Yes | Yes | No |
| Preference page | No | No | Yes | No |
| CMS Marketing workspace | No | No | Yes | Yes |
| Brand content | No | No | Yes | Yes |
| Content block (email) | No | No | Yes | Yes |
| Content block (landing page) | No | No | Yes | Yes |
| Email content | No | No | Yes | Yes |
| Email template | No | No | Yes | Yes |
| Expression content | No | No | Yes | No |
| Form content | No | No | Yes | Yes |
| Form handler content | No | No | Yes | Yes |
| Image content | No | No | Yes | Yes |
| Landing page content | No | No | Yes | Yes |
| Landing page template | No | No | Yes | Yes |
| Mobile App Messaging content | No | No | Yes | Yes |
| Multi-channel content block | No | No | Yes | No |
| RCS content | No | No | Yes | Yes |
| SMS content | No | No | Yes | Yes |
| Tracked link content | No | No | Yes | No |
| WhatsApp content | No | No | Yes | Yes |