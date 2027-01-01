---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6e2b4ba3a4291ff7b2c9f90c24518e44f0360f2caea5c85bec34eab91759611
title: Work with Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_work_with_cds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_cds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0655937c4fea6289d5e86d019de48b51b555940deb07401c962caa6e86073262
description: Administrators can enable Compliant Data Sharing for Account and Opportunity objects. Administrators and compliance managers then configure data sharing roles with associated access levels to adhere to compliance with regulations and company policies. An account or opportunity record owner shares a record with other relevant users.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Work with Compliant Data Sharing

Administrators can enable Compliant Data Sharing for Account and Opportunity objects. Administrators and compliance managers then configure data sharing roles with associated access levels to adhere to compliance with regulations and company policies. An account or opportunity record owner shares a record with other relevant users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions in Financial Services Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Public Sector Solutions</td></tr></tbody></table>

A participant is an internal user who’s been assigned a Participant Role for a record. The participant role assigned to the participant determines their record access level.

- **[Share Records Using Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_part_to_record.htm&release=264.0.0&type=5)**  
    Share records with Compliant Data Sharing in Experience Cloud or in Salesforce CRM for orgs with strict sharing policies. Record owners and non-owner participants who were given edit access through Compliant Data Sharing can assign participants to that record.
- **[Manage Participants for Private Opportunities in Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_cds_manage_participants_private_opportunities.htm&release=264.0.0&type=5)**  
    Private opportunities behave differently from other objects that use Compliant Data Sharing. When an opportunity is private, it can’t be shared using Compliant Data Sharing and you can’t assign opportunity participants to an opportunity that’s set to Private.
- **[View Users with Compliant Data Sharing Record Access](https://help.salesforce.com/s/articleView?id=ind.fsc_cds_view_record_access.htm&release=264.0.0&type=5)**  
    To see all the users who have access to a record you own, use the Sharing button on the record’s detail page.