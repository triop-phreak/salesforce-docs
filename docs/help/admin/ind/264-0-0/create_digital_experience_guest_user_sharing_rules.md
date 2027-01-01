---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dca09c3b3c75bf1954ec3fb85f86ec310ef3ad338e5f204dfd4bc578c78fc69
title: Create Experience Cloud Site Guest User Sharing Rules for Discovery Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_digital_experience_guest_user_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_digital_experience_guest_user_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab8a715d9695d5f4f4c577a7464965190119b6b789a6d6ebd07e8a867fa04e67
description: Create guest user sharing rules that allow anonymous guest users access to Omnistudio and Discovery Framework content on your Experience Cloud site. A guest user sharing rule is a criteria-based sharing rule that grants read-only access to unauthenticated guest users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Experience Cloud Site Guest User Sharing Rules for Discovery Framework

Create guest user sharing rules that allow anonymous guest users access to Omnistudio and Discovery Framework content on your Experience Cloud site. A guest user sharing rule is a criteria-based sharing rule that grants read-only access to unauthenticated guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4835e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4835e63 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4835e63 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Sharing Settings in the Quick Find box, then select **Sharing Settings**.
2. In the Sharing Rules related list for the object, click **New**.
    
    Create sharing rules for the Omni Data Transformations, Omni Processes, Omni UI Cards, and Assessment Question objects.
3. Enter the label name and rule name.
    
    The label name appears on the user interface. For example, enter Assessment Question Sharing Rule or Omni Process Sharing Rule. The rule name is a unique name used by the API and managed packages.
4. For the rule type, select **Guest user, based on criteria**.
5. Specify the field, operator, and value criteria that records must match to be included in the sharing rule.
    
    The fields available depend on the object selected, and the value is always a literal number or string. To change the AND relationship between filters, click **Add Filter Logic**. The value criteria is limited to 240 characters, and strings or picklist values that go beyond this limit are truncated.
6. Specify the users who get access to the data.
7. Save your work.

#### See Also

- [Create Guest User Sharing Rules](https://help.salesforce.com/s/articleView?language=en_US&id=sf.security_sharing_rules_guest.htm)