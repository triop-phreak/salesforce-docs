---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e87f6e2e118db360232f0f5090c7453befbe3ab54f884de962f3b6b99349a7d4
title: Select Records with Related Object Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/select_records_with_related_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.select_records_with_related_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a54dea9a89eeb9942428f30b9625ffc9d23395710405e03bb9b87481e800ef7
description: Create a briefcase that selects records using three levels of related object rules.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Select Records with Related Object Rules

Create a briefcase that selects records using three levels of related object rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To access the Service Resource object, enable Salesforce Field Service licenses and permissions.

Create a briefcase so that your field technicians can view work order records for their location. The record objects are Service Resource, Location, and Work Order.

1. From Setup, in the Quick Find box, enter Briefcase Builder, and then select **Briefcase Builder**.
2. Click **New Briefcase**.
3. Enter a name, developer name, and a description for the briefcase. Click **Next**.
4. From the Object Rules pane, click the plus sign (+), then select **Service Resource**.
5. For Filter By, select **User ID**. For Criteria, select **Equals**. For Value, select **Current User ID**. Click **Next**.
6. With the Service Resource rule still selected in the Object Rules pane, click **Add Related Object**. Then, under Lookup Fields, click **Location ID**.
7. In the Location object rule, to delete the default filter, click the trash icon.
    
    ![The Location object is selected as a related rule. The default filter's delete icon is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_location.png)
8. Click **Add Related Object**, then under Related Lists, click **Work Order**.
9. In the Work Order object rule, to delete the default filter, click the trash icon.
10. Confirm the hierarchy of related object rules. The Service Resource rule is the top-level rule. The Location rule is nested in the Service Resource rule. The Work Order rule is nested in the Location rule. Click **Next**.
    
    ![The Work Order rule is nested in the Location rule. The Location rule is nested in the Service Resource rule. The Next button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_related_object_rules.png)
11. Select the users or groups assigned to this briefcase, then click **Next**.
12. Select applications to associate with the briefcase.
13. To save your briefcase settings and use it, click **Activate**.

#### See Also

- [Related Object Rules](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_related_record_priming.htm&release=264.0.0&type=5 "To give your briefcase users access to related records across different objects, set up related object rules.")
- [Advanced Ways to Select Records for a Briefcase](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_select_records_advanced.htm&release=264.0.0&type=5 "Learn advanced ways to create a briefcase that contains the most relevant records for your mobile workers.")