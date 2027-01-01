---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f831f129183c4a414ab34bb997e51a5c5b847575ecfd3bd3b25f380951bd3ccd
title: Create a Configuration to Sync Events as Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_eac_create_a_configuration_to_sync_events_as_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_eac_create_a_configuration_to_sync_events_as_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14e40f524f2ae2789c1ba409a19fd74e15cf77c445da0acae414de8ae48cc0f9
description: Einstein Activity Capture configurations define how data flows from the connected accounts to Salesforce. Review the default sync settings and change the settings, if necessary. After you have enabled Einstein Activity Capture for Financial Services Cloud, all references to events in the configuration UI, depending on the context, means interactions.
products:
  - Financial Services
release: "264"
---
# Create a Configuration to Sync Events as Interactions

Einstein Activity Capture configurations define how data flows from the connected accounts to Salesforce. Review the default sync settings and change the settings, if necessary. After you have enabled Einstein Activity Capture for Financial Services Cloud, all references to events in the configuration UI, depending on the context, means interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> and Einstein Activity Capture are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177110e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177110e69 ">To create or edit an Einstein Activity Capture configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177110e69 ">
              <p>View Setup and Configurations</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Activity Capture, and then select **Settings**.
    
    If it’s your first time setting up Einstein Activity Capture, the setup flow guides you through the steps. If you’re moving from Lightning Sync or you already use Einstein Activity Capture but it’s your first time creating a configuration, click **Add Contact and Interaction Sync** and follow the guided steps.
2. On the Configuration tab, click **New Configuration**.
3. Give the configuration a name and description.
4. Review the interaction settings, and then click **Next**.
5. Add users and profiles to the configuration, and then click **Next**.

#### See Also

- [_Sales Productivity_: Create a Configuration for Einstein Activity Capture (can be outdated or unavailable during releae preview)](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&type=5&language=en_US)