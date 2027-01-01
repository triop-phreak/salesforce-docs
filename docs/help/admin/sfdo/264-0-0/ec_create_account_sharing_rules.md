---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd9fb1bbbc6756beb3e9762626b5df3693d6404c11abbe6d0523c3d7ad802b11
title: Create Account Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_account_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_account_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9697404254fe341fda25f4658df6503c2af0e79b882b22dcb411ecd762bb803
description: After you create the Secondary School and College record types for the Account object, create a sharing rule that grants portal users Read Only access to the records.
products:
  - Education
release: "264"
---
# Create Account Sharing Rules

After you create the Secondary School and College record types for the Account object, create a sharing rule that grants portal users Read Only access to the records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create account sharing rules: | Education Cloud Full Access |

1. From Setup, in the Quick Find box, enter Sharing Settings, then select **Sharing Settings**.
2. Next to Account Sharing Rules, click **New**.
3. Enter a label name and rule name.
4. If required, enter a description.
5. Select **Based on criteria** as the rule type.
6. For Select which records to be shared, add these criteria:
    
    - For Field, select **Account Record Type**.
    - For Operator, select **Equals**.
    - For Value, select **Business**, **College**, **Secondary School**, and **Military**.
7. For Select the users to share with, select **Public Groups** and **All Customer Portal Users**.
8. For Select the level of access for the users, select these fields:
    
    - Default Account and Contract Access: **Read Only**
    - Opportunity Access: **Private**
    - Case Access: **Private**
9. Save your changes.

See [Create Criteria-Based Sharing Rules](https://help.salesforce.com/s/articleview?id=platform.security_sharing_rules_criteria.htm&type=5).