---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffe201b156cb1f7d2983fb6e3f2ace17ef2f3dbd43161a7af372d33fb34a687d
title: Configure Sharing Rules for Action Plan Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_configure_actionplantemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_configure_actionplantemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb7ae75c5e046e4b5fc0fbadd47e0cd2daf00b5c93b757b119a06a52f7d75c11
description: By default, action plan templates are design-time objects that only the record owner can access. To enable sales representatives and other internal users to view and use action plan templates for provider engagement compliance, configure sharing rules to grant broader access within your organization.
products:
  - Life Sciences
release: "264"
---
# Configure Sharing Rules for Action Plan Templates

By default, action plan templates are design-time objects that only the record owner can access. To enable sales representatives and other internal users to view and use action plan templates for provider engagement compliance, configure sharing rules to grant broader access within your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70725e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70725e66 ">To configure sharing rules for action plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70725e66 ">Life Science Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Sharing Rules section, locate Action Plan Template and click **New**.
3. Configure the sharing rule:
    
    - Label: Enter a descriptive name for the rule (for example, "All Internal Users - Action Plan Templates")
    - Rule Name: The API name auto-populates based on your label
    - Description: (Optional) Add context about the rule's purpose
4. In the Select your rule type section, select **Based on record owner**.
5. For Share records owned by, select **All Internal Users**.
6. In the Share with section:
    
    - Select **All Internal Users**
    - Set the access level to **Read Only**
7. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note After you save, the system recalculates record sharing. This process takes approximately 2–3 seconds. When complete, all internal users can view the Action Plan Template and its associated items.