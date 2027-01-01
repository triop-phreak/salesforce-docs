---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35af84172b75e1ff5a418d0a55171cbc29b4ebca34a9073dfff1481a0efee534
title: Recreate an External Service (Save As)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_recreate.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_recreate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7848d5d6dd8fc7342d04fe47de7c544b0257dcff90cc637bd452b1d4302ac97f
description: Clone your external service under a new name, and update the related flows.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Recreate an External Service (Save As)

Clone your external service under a new name, and update the related flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213617e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213617e72 ">To manage connections: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213617e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup in Lightning Experience, enter External Services in the Quick Find box, and select **External Services**.
2. Under Actions, next to the name of the external service that you want to recreate, click **Save As**.
3. Modify the external service name so that it’s different from the original registration. If you don’t provide a name, External Services automatically adds the prefix **CopyOf** in front of the existing external service name.
4. Verify or change the named credential used, description, schema URL, YAML, or JSON.
5. Click **Save & Next**.
6. If needed, modify the selected operations.
7. Click **Next**.
8. Click **Done**.
9. Update the flows that use the actions from the original external service. To locate actions for External Services registrations, filter the actions by type, and select **External Service**. To find actions that aren’t from External Services registrations, filter by type, and select **Apex Action**.
10. Return to External Services in Setup.
11. Under Actions, for the original external service that you recreated, click **Delete**.

#### See Also

- [Register an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_register.htm&release=264.0.0&type=5 "Registering an external service takes only a few steps and no code.")