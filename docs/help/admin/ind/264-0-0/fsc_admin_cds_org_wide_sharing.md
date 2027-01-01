---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f53cbc375745cd522e1d915cf2c8eba8f93e259e5cbbe7b795b50a07daf594
title: Set Org-Wide Sharing Defaults for Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_cds_org_wide_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_org_wide_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7edd1f0960d665b23c49d368ec5c82e2d776a3dc1486540b4afedb6f56d42fd7
description: To get the benefits of Compliant Data Sharing, set org-wide sharing settings for supported objects to Private or Public Read-Only.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Org-Wide Sharing Defaults for Compliant Data Sharing

To get the benefits of Compliant Data Sharing, set org-wide sharing settings for supported objects to Private or Public Read-Only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

Compliant Data Sharing works when a supported object’s org-wide sharing default is Private or Public Read-Only. If the sharing default is set to Public Read/Write, everyone can access that object and Compliant Data Sharing has no effect on a participant’s access to a record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/images/icon_note.png)

Note Before changing an org-wide sharing setting away from Public Read/Write, consider the impact on current business processes. Changing to Public Read Only or Private prevents some users from seeing or editing records until Compliant Data Sharing setup is complete and participant roles are assigned.

To review and update org-wide sharing settings for the Account and Opportunity objects:

1. From Setup, in the Quick Find box, enter Sharing, and then select **Sharing Settings**.
2. Under Organization-Wide Defaults, review the access levels for the Account, Opportunity, custom objects, and objects provided by your cloud. By default, the sharing setting for Account and Contract is Public Read/Write, and the sharing setting for Opportunity is Public Read Only.
    
    ![Org-wide sharing settings for the Account and Opportunity objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-compliant_data_sharing-264-0-0-production-enus/87611f8a-40dd-43fc-92d2-8fc79a0ab307/compliant_data_sharing/images/fsc_cds_org_wide_sharing.png)
3. To change an access level, click **Edit**.
4. For each object, select the default access you want to use.
5. Save your changes.

#### See Also

- [Control Who Sees What with Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_cds_admin_overview.htm&release=264.0.0&type=5 "Compliant Data Sharing is an addition that Salesforce offers for sharing data.")
- [Organization-Wide Sharing Defaults](https://help.salesforce.com/articleView?id=security_sharing_owd_about.htm&language=en_US)
- [Set Your Organization-Wide Sharing Defaults](https://help.salesforce.com/articleView?id=admin_sharing.htm&language=en_US)