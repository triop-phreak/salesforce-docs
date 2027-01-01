---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7610cee0eedb8d6839a30ac51ad5a750c8b7643d52ae59d984cd346bb1d28943
title: Move a Call Center to Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_service_cloud_move_call_center.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_service_cloud_move_call_center.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8641d4e1314a48b4f33b2b05888f1659c3694d87f93a3d103bbd72419ede94a5
description: Relocate your call center to Salesforce Government Cloud to take advantage of a Federal Risk and Authorization Management Program (FedRAMP)-authorized environment for call-center operations.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Move a Call Center to Government Cloud

Relocate your call center to Salesforce Government Cloud to take advantage of a Federal Risk and Authorization Management Program (FedRAMP)-authorized environment for call-center operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d858e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d858e63 ">Author Apex</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d858e63 ">Required to initiate the sandbox creation process</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d858e63 ">Modify All Data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d858e63 ">Grants access to all data in the org, including metadata</td>

          </tr>
        </tbody>
      </table>

Make sure you have Federal Information Processing Standards (FIPS)-compliant endpoints on your telephony services.

If you're a Government Cloud customer using the publicly available version of Service Cloud Voice, follow these steps to move your call center to a FedRAMP-authorized environment.

1. From Setup, in the Quick Find box, enter Sandboxes, then select **Sandboxes**.
2. Click **New Sandbox**.
3. Enter a name and description for the sandbox.
4. Provision your telephony service with your selected partner using FIPS-compliant endpoints.
5. Connect your telephony service to your sandbox and test the new call center experience.
6. Prepare for a maintenance window while you move your production Salesforce from the commercial version of Salesforce Voice to Government Cloud. This window is typically 30 minutes.

#### See Also

- [Set Up Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_setup.htm&type=5&language=en_US)
- [Manage Call Centers](https://help.salesforce.com/s/articleView?id=service.cti_admin_managecc.htm&type=5&language=en_US)