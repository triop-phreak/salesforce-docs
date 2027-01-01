---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75a87c3dd7750fe3b06d0113dd5f20396fa2a899dc448334a0d5d35fc82578db
title: Select Records with a Custom Formula Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/select_records_custom_formula_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.select_records_custom_formula_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adc1671968b7d5923ac2244b3542fd1f2646238626ab1f4f08c27751117019c3
description: Create a briefcase that filters an object rule using a custom formula field.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Select Records with a Custom Formula Field

Create a briefcase that filters an object rule using a custom formula field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Create a briefcase so that your mobile workers can view records from accounts located in their U.S. state.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. To view account object details, click **Account**.
3. Click **Fields & Relationships**, then click **New**.
4. For Data Type, select **Formula**. Click **Next**.
5. For Field Label, enter a label to help you identify the field, such as Is In Current User State.
6. For Formula Return Type, select **Checkbox**. Click **Next**.
7. Click the **Advanced Formula** tab, then click **Insert Field**.
8. In the Insert Field window, select **Account >**, select **Billing State/Province**, and then click **Insert**.
9. Click **Insert Operator**, then select **\= Equal**.
10. Click **Insert Field**, select **$User**, and then select **State/Province**. Click **Insert**.
11. Confirm that you see the formula BillingState = $User.State.
    
    ![The formula for the custom formula field evaluates when the account's billing state matches the current user's state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_formula_field.png)
12. Click **Next**.
13. Select the profiles that can view this field, then click **Next**.
14. If needed, select the page layouts to add this field to, then save your work.
15. From Setup, in the Quick Find box, enter Briefcase Builder, and then select **Briefcase Builder**.
16. Click **New Briefcase**.
17. Enter a name, developer name, and a description for the briefcase. Click **Next**.
18. From the Object Rules pane, click the plus sign (+), then select **Account**.
19. For Filter By, select your new custom formula field. For Criteria, select **Equals**. For Value, select **True**. Click **Next**.
    
    ![The Account object is selected as a briefcase rule. The rule has a filter that evaluates whether the custom formula field is true.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_account_object.png)
20. Select the users or groups assigned to this briefcase, then click **Next**.
21. Select applications to associate with the briefcase.
22. To save your briefcase settings and use it, click **Activate**.

#### See Also

- [Custom Formula Fields](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_custom_formula_fields.htm&release=264.0.0&type=5 "To select records based on information in multiple objects, create a custom formula field.")
- [Advanced Ways to Select Records for a Briefcase](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_select_records_advanced.htm&release=264.0.0&type=5 "Learn advanced ways to create a briefcase that contains the most relevant records for your mobile workers.")