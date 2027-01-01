---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1948d6395d104b63b0c3557d4718aa00c761a637168d5e1033c9edc70b772796
title: Provide Access to Salesforce Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_provide_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_provide_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09f71e725e1db22f3945b14ba3c1c6651c76e5d7225459ec2e4dda52a9edae2f
description: To get actions and service processes, data streams need access to the Record Action Selectable Item Extract and Service Process Product Category Product Extract Salesforce objects, respectively.
products:
  - Manufacturing
release: "264"
---
# Provide Access to Salesforce Objects

To get actions and service processes, data streams need access to the Record Action Selectable Item Extract and Service Process Product Category Product Extract Salesforce objects, respectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select the **Data Cloud Salesforce Connector** permission set label.
3. Click **System Permissions**, and then click **Edit**.
4. To grant access to the Record Action Selectable Item Extract and Service Process Product Category Product Extract Salesforce objects and fields, select the **Service Excellence Platform User** system permission, and then save your changes.
5. Click **Permission Set Overview** in the breadcrumb, and then click **Object Settings**.
6. Select **Record Action Selectable Item Extracts**, and then click **Edit**.
7. Select the **Read** and **View All Records** object permissions, and then save your changes.
8. Click **Object Settings** in the breadcrumb.
9. Select **Service Process Product Category Product Extracts**, and then click **Edit**.
10. Select the **Read** and **View All Records** object permissions, and then save your changes.