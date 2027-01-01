---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 962e0ce5333ebe0ca010b176f06999f83b382d0cd6df7beb38c33aa2621593e9
title: Use Quip in a Salesforce Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/anywhere_add_sandbox_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.anywhere_add_sandbox_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 731651cbbe453231793483a35b3f9038278f594c8e6a8a49cbe3da3ea6e99890
description: Use Quip Advanced and Quip (previously Quip for Customer 360) features in a Salesforce sandbox.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Use Quip in a Salesforce Sandbox

Use Quip Advanced and Quip (previously Quip for Customer 360) features in a Salesforce sandbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33814e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33814e52 ">To connect a Salesforce sandbox:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33814e52 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all sandbox
              types)</td>

          </tr>
        </tbody>
      </table>

Connect an existing Quip production site to a Salesforce sandbox.

1. Go the Quip Admin Console and log in with your Quip admin credentials.
2. Under Settings, click **Integrations**.
3. Create an API key and enable the User Read, User Manage, User Write, Admin Read, Admin Write, and Admin Manage scopes.
4. View your new API key and copy the Client ID and Client Secret.
5. In Salesforce, log in to your Salesforce sandbox.
6. In Setup, from the Quick Find box, enter Quip, then select **Quip (Salesforce Anywhere)**.
7. Click **Get Started**, and set up Quip with an existing site. Use your copied Quip Client ID and Client Secret.