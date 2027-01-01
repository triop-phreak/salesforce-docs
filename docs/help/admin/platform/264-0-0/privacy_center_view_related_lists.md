---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 702c310adabbb9add555be069baf801e5eaf0de82fe108c14b6a7be2a6ec3543
title: View Records with Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/privacy_center_view_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.privacy_center_view_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a1f80b9c0bb3515c6838cac25ccbbd68616619e114ea5ce1973888bcc3072c
description: Use related lists to view the external objects that you synced with your Privacy Center retention store.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View Records with Related Lists

Use related lists to view the external objects that you synced with your Privacy Center retention store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

To display an external object in a related list:

1. From Setup, in the Quick Find box, enter External Data Sources, and then select **External Data Sources**.
2. Select the data source associated with your Privacy Center retention store.
3. Under External Objects, find the object that you want to configure as a related list, and then click **Edit**.
4. Click **Fields and Relationships**.
5. Select a field relating to an object within Salesforce where you want the external object to be visible.
    
    For example, say that you have an external object for retained Cases, and you want it to appear as a related list on the Account object. In this step, you select the Account ID field because it relates Cases with Accounts.
6. Click **Edit**, and then click **Change Field Type**.
7. Click **Lookup Relationship**, then **Next**.
8. From the Related To dropdown menu, select the corresponding object in Salesforce.
    
    For example, if you selected the Account ID field in Step 5, then select Account.
9. Optionally, update the label for the field, and then click **Next**.
10. Choose which user profiles have field visibility, and then click **Next**.
11. Enter a name in the Related List Label field.
12. Select the page layouts that you want to display the list in.
    
    To prevent slow performance, avoid showing the related list by default. For example, place the related list on a separate tab so that users access the retained data only when needed. This approach prevents automatic, large queries on every page load.
13. Save your work.

The external object is now available as a related list when you view the corresponding object in Salesforce.