---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0632ccc91daa8198fb5e7d70a0655b9b90c16ee2df645b3bd03e55026733752f
title: Create a Portability Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_create_portability_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_create_portability_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f4309cde5a6110cfbb60d0ccaa1d7ee28206587fcb13c49cefb32aff731cd6b
description: Use Portability policies to compile data from both default and custom objects linked to the Individual, Account, Contact, Lead, or User objects. You can select individual fields on these objects that contain the data subject’s PII for inclusion in the policy. The fields are then compiled into a file.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Portability Policy

Use Portability policies to compile data from both default and custom objects linked to the Individual, Account, Contact, Lead, or User objects. You can select individual fields on these objects that contain the data subject’s PII for inclusion in the policy. The fields are then compiled into a file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20815e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e68 ">To use the Data Subject Access Requests feature:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20815e68 ">ModifyAllData, ManageDsarPolicy, and ExecuteDsarPolicy</td>

          </tr>
        </tbody>
      </table>

Create a portability policy for sharing data with customers.

1. From the Privacy Center dashboard, under Portability Policies, click **Go to the DSAR Policy Manager** in Setup. Then click **New Policy**.
2. Under Policy Editor, click **Add Object**.
3. Choose a primary object to add to your policy, and then click **Save**.
4. Click an object name to see available fields on the object. We recommend adding fields marked with the compliance categorization icon to your policy, as they likely hold sensitive information or PII. For more information on compliance categorizations, see [Data Classification Metadata Fields](https://help.salesforce.com/s/articleView?id=platform.data_classification_metadata_fields.htm&type=5&language=en_US).
5. Select the fields that represent the subject’s PII data for inclusion in the policy. Be careful to include only the PII data for the subject whose request you're processing. Select at least one field on each object.
6. Optionally, add one or more child objects to your policy. Click the name of an object under Policy, and then click **Add Object**. Next to each child object is the field that relates to the primary object.
7. Save your changes.
8. Click the names of any child objects you added, and then select fields to include in the policy.
9. Click **Save**, and then enter a name and optional description for your policy. The name must be alphanumeric with no spaces or special characters.
10. Save your changes, and then activate your policy using the dropdown.

You can deactivate your policy at any time using the dropdown.