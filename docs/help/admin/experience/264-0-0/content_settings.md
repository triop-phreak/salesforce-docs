---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 726066a4523c25659ce3046a26299780c0e3b229f5ebb034b85dbd2c765f29a9
title: Customize Content Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/content_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.content_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2205809d4be08131ae2c3c580ba358f61166bdf7e0ce204adc88ed7d3a38f13
description: Modify the defaults for your Salesforce CRM Content organization and control settings like feature licenses, multilanguage search, and enhanced document viewer.
products:
  - Experiences
release: "264"
---
# Customize Content Settings

Modify the defaults for your Salesforce CRM Content organization and control settings like feature licenses, multilanguage search, and enhanced document viewer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32457e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32457e80 ">To modify Salesforce CRM Content settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32457e80 ">Manage Salesforce CRM Content</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Salesforce CRM Content in the Quick Find box, then select **Salesforce CRM Content**.
2. You can modify the following defaults for your Salesforce CRM Content organization:
    
     
    | Option | Description |
    | --- | --- |
    | Enable Salesforce CRM Content | If this option is checked, Salesforce CRM Content is enabled for your organization. |
    | Autoassign feature licenses to existing and new users | If this option is checked, Salesforce automatically attempts to assign Salesforce CRM Content feature licenses to all existing users. If there aren’t enough licenses available, no licenses are assigned. Contact Salesforce to request more feature licenses. When a new user is created, a Salesforce CRM Content feature license is automatically assigned as long as licenses are available. A feature license corresponds to the Salesforce CRM Content User checkbox on the user detail page. |
    | Enable multilanguage search and contribute | If this option is checked, a Language dropdown list is available when users publish, edit, or search for content. The Language dropdown list contains all languages that Salesforce supports. If a user doesn’t choose a language when publishing content, that content is associated with the user’s personal language by default. If a user’s personal language setting is different from the organization’s language, content published by that user is associated with the user’s language, not the organization’s language. |

#### See Also

- [Customize Salesforce CRM Content](https://help.salesforce.com/s/articleView?id=experience.content_setup.htm&release=264.0.0&type=5 "Modify content fields, validation rules, library permissions, and other default settings.")
- [Allow Content Previews in Link Posts](https://help.salesforce.com/s/articleView?id=experience.collab_admin_rich_previews.htm&release=264.0.0&type=5 "Salesforce provides rich media support for over 400 URL domains. When you share a supported link in a post, it’s converted into embedded videos, images, and other types of previews.")