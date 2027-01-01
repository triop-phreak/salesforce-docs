---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baa4c744a2344dd698ff9d0f3136ba7b172d6a2327e24cf7278d70ab434d4499
title: Create an Approval Process for Referrals and Scoring (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_referrals_approval_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_referrals_approval_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aea8c0934afb2e09a516806749e2892b1d9f2d7602c3c56d6e6e11604484bd4
description: Use an Approval Process to automate the way referrals are approved.
products:
  - Financial Services
release: "264"
---
# Create an Approval Process for Referrals and Scoring (Managed Package)

Use an Approval Process to automate the way referrals are approved.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Before starting this step, create email templates for referral assignment notification and referral update notification emails. For details on how to create email templates, see the [Email Templates in Lightning Experience](https://help.salesforce.com/apex/HTViewHelpDoc?id=email_templates_lightning_parent.htm&language=en_US#email_templates_lightning_parent.htm) help article.

1. From Setup, enter Approval Processes in the Quick Find box, and then select **Approval Processes**.
2. For Manage Approval Processes For, select **Lead**.
3. Select **Create New Approval Process | Use Jump Start Wizard**.
4. For Name, enter Referral Approval Process.
5. Accept the unique name.
6. For Approval Assignment Email Template, enter the name of the referral assignment notification email template you created.
7. For Select Approve, select **Automatically assign to queue**.
8. Select the Referral Approvers queue.
9. Save your changes.
10. Click **View Approval Process Detail Page**.
11. Under Final Approval Actions:
    1. Click **Add New** | **Email Alert**.
    2. For Description, enter Approval Alert Email.
    3. Accept the unique name.
    4. For Email Template, enter the name of the referral update notification email template you created.
    5. In Recipient Type search select **User**, and then click **Find**.
    6. Add the recipients.
    7. Save your changes.
    8. Click **Add New** | **Field Update** to change the owner to Referral Approvals queue.
    9. For Name, enter Approved Referral Owner.
    10. Accept the unique name.
    11. Choose the field to update.
    12. Save your changes.
12. Under Final Rejection Actions:
    1. Click **Add New** | **Field Update**.
    2. For Name, enter Rejection Action.
    3. Accept the unique name.
    4. For Field To Update, choose **Lead Status**.
    5. For Picklist Options, select **A specific value** and choose **Closed - Not Converted**.
    6. Save your changes.

#### See Also

- [_Salesforce Help_: Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_templates_lightning_parent.htm&type=5&language=en_US)