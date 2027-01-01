---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b888c3d67e36f5b2f49532dc31c01583bbb6f18f3c040f52b1e95c21c4ed9079
title: Provide Access to OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/provide_access_to_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.provide_access_to_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b0f1b796cba43d23abdbde414b4c84348938ed4407dc37ead3da6bc658e976
description: Give standard users or contact center agents (CCA) access to OmniScripts so that the users can see OmniScripts in the Action Launcher search results.
products:
  - Manufacturing
release: "264"
---
# Provide Access to OmniScripts

Give standard users or contact center agents (CCA) access to OmniScripts so that the users can see OmniScripts in the Action Launcher search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d900e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d900e80 ">To give users access to Action Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d900e80 ">Industry Service Excellence permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d900e80 ">To give users access to OmniScripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d900e80 ">Omnistudio User permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Edit** next to the Standard User profile or another profile that’s assigned to the CCAs.
3. In the Standard Object Permissions section, enable the **Read** and **View All Records** permissions for the Omni Processes object.
4. Save your changes.

#### See Also

- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)