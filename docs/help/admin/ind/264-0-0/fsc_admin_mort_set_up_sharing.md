---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 214c3094c92d3fd6a1053343c55357725732d8dbc98feacf0fa2922b9698efa2
title: Set Up Account Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_set_up_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_set_up_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c886851a05822639b648ec62aef02b6accb9552621a242e72f92ab407669679
description: Use sharing settings to control user access to mortgage records.
products:
  - Financial Services
release: "264"
---
# Set Up Account Sharing

Use sharing settings to control user access to mortgage records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Set up sharing for mortgage object records using an account sharing model. This can include account team, sharing rules, or a role hierarchy.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Example This examples sets up Account Teams for sharing.

1. From Setup, in the Quick Find box, enter Account Teams, and then select **Account Teams**.
2. If account teams are disabled, enable account teams for your organization.
    1. On the Account Team Setup page, click **Enable Account Teams**, select **Account Teams Enabled**, and then click **Save**.
    2. On the Page Layout Selection page, select the page layout used by your mortgage teams, enable Add to users’ customized related lists, and save.
3. On the Account Team Setup page, click **Team Roles**.
4. On the Team Role Picklist Edit page, click **New**.
5. Enter Loan Officer, Underwriter, and other mortgage-related team roles at your company each on their own lines and save.
6. To move the new roles to the top of the picklist, click **Reorder**, select the new roles, then click **Top**, and save.

#### See Also

- [Who Has Access to Account Records?](https://help.salesforce.com/articleView?id=faq_record_access.htm&language=en_US)