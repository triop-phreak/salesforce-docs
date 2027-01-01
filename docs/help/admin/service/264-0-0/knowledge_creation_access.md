---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5df431605b5cb9aac4e4a3fc0a77079da7c7902e4129aa440ade85433956cec3
title: Give Service Reps Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_creation_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_creation_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efc55743f5b827df0243787d0c29f455bb4a597d8178d60e5082a54483f6b31c
description: Give service reps access to Knowledge Creation.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Give Service Reps Access

Give service reps access to Knowledge Creation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110013e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110013e57 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110013e57 ">
              <p>Assign Permission Sets </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)

## Add Permissions for Knowledge Creation

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the service reps you want to use Knowledge Creation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note Drafting with Einstein cuts down on the effort to grow your knowledge base, but it can’t replace your service reps. To ensure your knowledge base includes only accurate, high-quality articles, create an approval process to ensure that the generated articles are reviewed by the appropriate experts before they’re published. Selective publishing can also boost article accuracy and improve grounding. Use permissions to control which service reps can publish articles directly and which need to submit their articles for approval.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Assign your selected service reps the Einstein Knowledge Creation permission set. The permission set is included with the Agentforce for Service add-on.
5. Save your work.