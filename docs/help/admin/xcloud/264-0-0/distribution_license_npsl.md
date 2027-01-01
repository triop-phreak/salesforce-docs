---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba77bda812dc94e44b0253961b94369c2eb76c7311cb4eb26a83672ed34fdd7
title: Namespace Permission Set Licenses in Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_license_npsl.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_license_npsl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f0bd5108aa15a1c1a63ef21ea6608e56adb4e81799948547e8681692b29638
description: If you install a managed package that has an associated namespace permission set license, you can use it to entitle users access to one or more packages in that namespace. Namespace permission set licenses function in a similar way to managed package licenses.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Namespace Permission Set Licenses in Packages

If you install a managed package that has an associated namespace permission set license, you can use it to entitle users access to one or more packages in that namespace. Namespace permission set licenses function in a similar way to managed package licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The availability of each permission set license depends on the edition requirements for permission sets and the related feature.</td></tr></tbody></table>

Namespace permission set licenses appear on the Company Information page along with other permission set licenses. You assign them in the same manner as other permission set licenses. You can entitle access to an entire package or multiple packages, respectively, within a single namespace.

To view the properties and permissions of your namespace permission set license, from Setup, in the Quick Find box, enter Users, and then select **Users**. Select a user and from the Permission Set License Assignments related list, click **Edit Assignments**. Here you can view the contents of a permission set license, the package namespace, and license expiration policy details.

![An example of a namespace permission set license displayed in an org that includes the package namespace, license expiration policy, and custom permission detail.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/npsl_final_small.png)

License Expiration Policy indicates whether package access is blocked for existing users when all namespace permission set licenses expire.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can assign a permission set unconstrained by licenses that has components from a managed package. If you assign such a permission set, at assignment time Salesforce validates whether the user has a namespace permission set license for the relevant managed package namespace. If users don’t have the license, the permission set assignment fails.