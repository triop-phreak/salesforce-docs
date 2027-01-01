---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e9518256b1fc5def75639d4ef20b27e5737323faa845bcd33bcf4a4970908bb
title: Configure Sharing Settings for Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_sharing_appt.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_sharing_appt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3211f21faf082839443e18f8691541e58717f56bf2c748e12dd66d46c1776ede
description: Control how staff members and learners access data with sharing settings.
products:
  - Education
release: "264"
---
# Configure Sharing Settings for Appointments

Control how staff members and learners access data with sharing settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To configure sharing settings for appointments in Education Cloud: | Education Cloud Full Access |

We provide recommendations for organization-wide sharing settings, but extend or restrict access as needed. Use sharing rules to fine-tune access beyond those settings. For example, let your staff create their own appointment topics or change the duration by setting the default internal access to Public Read/Write for the Work Type object. You can also create rules for specific staff members to restrict who can make changes. See [Grant Access to Records with Manual Sharing in Lightning Experience](https://help.salesforce.com/s/articleview?id=platform.granting_access_to_records_lex.htm&type=5).

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Click **Edit**.
3. Select **Public Read Only** for these objects' default internal and external accesses:
    - Engagement Channel Type
    - Location
    - Operating Hours
    - Service Resource
    - Service Territory
    - Shift
    - Success Team
    - Work Type
    - Work Type Group
4. Select **Public Read Only** for the User object's default internal access. We recommend that you keep its default external access to Private. This restriction prevents learners from accessing all other users in Salesforce. To enable learners to schedule appointments with users with the support staff role, create a sharing rule that restricts access only to those users.
5. Save your changes.

For information about how Salesforce applies sharing settings, see [Organization-Wide Sharing Default](https://help.salesforce.com/s/articleview?id=platform.security_sharing_owd_about.htm&type=5).