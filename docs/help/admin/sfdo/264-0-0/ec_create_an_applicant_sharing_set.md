---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f3c9659ed3e9075a3aeeb9042e1f69b0d45b5bf2bce3b357a88c1968765e582
title: Create a Sharing Set for Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_an_applicant_sharing_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_applicant_sharing_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27ca4b26dda74477b3f46f3d0c21ba6629d00d0d437927fb5a4bbcfc7704d2b1
description: Create a sharing set for the users who apply for themselves.
products:
  - Education
release: "264"
---
# Create a Sharing Set for Applicants

Create a sharing set for the users who apply for themselves.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create an applicant sharing set: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. Under Sharing Sets, click **New**.
3. For Label, enter Applicant Portal Sharing Set.
4. Under Select Profiles, add your self-applicant profile to Selected Profiles.
5. Select the **Account** object.
6. In the Configure Access section, click **Set Up**.
7. Select these fields:
    
    - User: **Account.PersonContact**
    - Target Account: **PersonContact**
    - Access Level: **Read/Write**
8. Click **Update**.
9. Save your changes.