---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06363f0edbfd6f6fa1843a7a2ee4245b170fa30033f2236f19ae3c606159843b
title: View Users with Compliant Data Sharing Record Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_cds_view_record_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_cds_view_record_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b9e3a3a0b8907d80f329befc7407cee04825629b5205592d48f23bc575aa923
description: To see all the users who have access to a record you own, use the Sharing button on the record’s detail page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Users with Compliant Data Sharing Record Access

To see all the users who have access to a record you own, use the Sharing button on the record’s detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

The Sharing Detail page in Salesforce Classic shows users with access to a record, their level of access, and the reason they have access. The share table entries for Compliant Data Sharing show a sharing reason of Compliant Data Sharing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note

You must be an admin or the record owner to see the **Sharing** button on a record’s detail page.

Non-owner users have sharing table records only when their assigned level of access exceeds that granted by default in your org.

1. In Salesforce Classic click the **Accounts** or **Opportunities** tab.
2. For account records on the Accounts or tab, click **All Accounts** and click **Go**.
3. For opportunity records, on the Opportunities or tab, click **All Opportunities** and click **Go**.
4. Select the account or opportunity name to view.
5. Click **Sharing**. The list shows of users with access to the record. Account participant and opportunity participant users are shown with a sharing reason of Compliant Data Sharing.
6. To see an expanded list of users, including administrators, with access to the record, click **Expand List**.
7. In the expanded view, click **Why?** next to a user for details about how this user obtained their access level.

#### See Also

- [View Users with Compliant Data Sharing Record Access](https://help.salesforce.com/articleView?id=fsc_cds_view_record_access.htm&language=en_US)
- [Viewing Which Users Have Access to Your Records in Salesforce Classic](https://help.salesforce.com/articleView?id=viewing_which_users_have_access.htm&language=en_US)
- [Viewing Which Users Have Access to Your Records in Lightning Experience](https://help.salesforce.com/articleView?id=viewing_which_users_have_access_lex.htm&language=en_US)
- [Add the Sharing Button to Page Layouts for Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_sharing_button.htm&release=264.0.0&type=5 "Use the Sharing button on page layouts to allow users to review the detailed sharing rows in effect for those records in Salesforce Classic.")