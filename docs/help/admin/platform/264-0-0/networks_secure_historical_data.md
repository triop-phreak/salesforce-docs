---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a81622c2ad08ec1863670f41dc6ef902923ba75fdc1db00896a7d955d6ad60
title: Secure Data Accessible by Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_secure_historical_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_secure_historical_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e30a364b3a5686c29d14509106669097e29785dcf81138d078f81cc01afd918
description: Protect your data by securing the data created by unauthenticated guest users prior to Salesforce’s enforcement of the guest user security policies in the Winter ’21 and Spring ’21 releases.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Secure Data Accessible by Guest Users

Protect your data by securing the data created by unauthenticated guest users prior to Salesforce’s enforcement of the guest user security policies in the Winter ’21 and Spring ’21 releases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Secure records that were created by or shared with guest users before the enforcement of the guest user security policies in the Winter ’21 and Spring ’21 releases. This data includes records created before Winter ’21 that are:

- Owned by guest users
- Shared to queues or public groups that a guest user is a member of
- Shared with a guest user manually or using Apex-managed sharing

After the enforcement of the new security policy in Winter ’21, guest users could no longer own records, be added to queues or public groups, or have records shared with them using manual- or Apex-managed sharing. However, the security policy didn’t work retroactively: If guest users had access to records before Winter ’21, they continue to have access until you secure the records.

- **[Discover Which Records Are Available to Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_accessible_by_guests.htm&release=264.0.0&type=5)**  
    Use Authenticated and Guest User Access Report and Monitoring, available for free on AppExchange to see which objects and permissions users can access from your public sites. The report shows you the total number of records per object that users can access. The report also categorizes records owned by users, records shared with manual or Apex sharing, and queue or public group membership information.
- **[Reassign Records Owned by Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_reassign_historical_data_owned_by_guests.htm&release=264.0.0&type=5)**  
    After the enforcement of the security policies introduced in Winter ’21, any record created by guest users is assigned to a default internal owner. However, guest users still own records they created before Winter ’21.
- **[Remove Guest Site Users from Queues and Public Groups](https://help.salesforce.com/s/articleView?id=platform.networks_remove_guests_from_queues.htm&release=264.0.0&type=5)**  
    Queues and public groups created before the Winter ’21 enforcement of guest user security policies can still have guest site users as members. Guest users being part of a queue or public group is a concern because any record shared with the public group is visible to the guest user, which can be anyone on the internet. Also, it’s possible that other members in the group aren’t aware of the guest user’s access to their records.
- **[Remove Records Shared Manually or via Apex Managed Sharing](https://help.salesforce.com/s/articleView?id=platform.networks_remove_apex_manual_sharing_guests.htm&release=264.0.0&type=5)**  
    With the Guest User Access Report, you can find records that were shared with guest users manually or via Apex sharing before the Winter ’21 enforcement of the guest user security policy. You can then delete the records manually or by using DataLoader.