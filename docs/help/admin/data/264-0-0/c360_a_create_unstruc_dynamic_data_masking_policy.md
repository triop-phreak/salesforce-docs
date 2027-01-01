---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d905966dd53117cbaadfcad10d3db0336000c4d6284b9e834b576b002390617e
title: Create a Dynamic Data Masking Policy for Unstructured Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_unstruc_dynamic_data_masking_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_unstruc_dynamic_data_masking_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f151865a7f09f40b480c3aaaecf0937961dbe4e4a6cce95879c52d0f9989bfd
description: Define a masking policy to protect sensitive information in unstructured files, such as PDFs and text documents.
products:
  - Data 360
release: "264"
---
# Create a Dynamic Data Masking Policy for Unstructured Data

Define a masking policy to protect sensitive information in unstructured files, such as PDFs and text documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

 
| User permission needed |   |
| --- | --- |
| To create a dynamic data masking policy: | Data Cloud Architect permission set |

To create a dynamic data masking policy:

1. In Data Cloud, go to the Data Governance tab.
2. In the left pane, click **Policies**.
3. Click **New**, select **Dynamic Data Masking**, and click **Next**.
4. In Policy Builder, enter a unique policy name and an optional description. Data 360 fills in the policy API name based on your policy name. Edit the API name if needed.
5. Select the user authorization level. For more information, see [Controlling External User Access in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_control_external_user_access.htm&type=5&language=en_US). After you save the policy, the authorization level is fixed.
6. Click **Next**.
7. Select **Rules**, and select the resources to protect. In the **Resource** dropdown, select **String in Unstructured Data**.
    
    By default, Data 360 applies the rule across all data spaces, including data spaces added later.
8. (Optional) To restrict the policy to specific data spaces, click **Customize Scope**, deselect **Apply to the resources in all Data Spaces in Data Cloud**, select the data spaces, and click **Save**.
9. Select the action to take on the resource. From the **Action** dropdown, select **Mask**.
10. Select a masking method:
    - Redaction: Replaces masked characters with X. Select the number of characters to redact.
    - Nullification: Replaces data with NULL.
11. Define the conditions that trigger the action.
    
    For example, set a condition to trigger the rule when the `Financial Data.Account Info` tag is present in the object. Or, when the `Personal Data.Digital Identifier.Browsing History` tag isn't present.
12. To apply the policy to users, select **Users**.
13. Apply the policy to all users, and define AND and OR conditions based on custom permissions assigned to users.
14. To add conditions, click **Add Condition**. To group conditions into sets, click **Add Group**. Use the OR operator between groups to apply the action when any group meets its conditions.
15. Click **Save and Activate**.