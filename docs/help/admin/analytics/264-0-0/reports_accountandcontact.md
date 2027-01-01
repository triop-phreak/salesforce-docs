---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed347613b7d2c72539ca61ece0603e5cab88e0e40bce917ebe214674d3b989f8
title: Account and Contact Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_accountandcontact.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_accountandcontact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 927243d1b21407bd3a05cb823a61329e78cc400c341347dca9ea0e1f6873a232
description: Use account and contact reports to learn about active, neglected, or new accounts, as well as accounts by account owner or partner. The two standard contact reports let you create a mailing list of contacts or track opportunities by contact role.
products:
  - Cross Cloud
release: "264"
---
# Account and Contact Reports

Use account and contact reports to learn about active, neglected, or new accounts, as well as accounts by account owner or partner. The two standard contact reports let you create a mailing list of contacts or track opportunities by contact role.

Standard Report: Field History

If your organization tracks field history on accounts or contacts, you can report on that information using the account history or contact history report.

Standard Report: Person Accounts

If your organization uses person accounts, fields specific to person accounts are available and prefixed with Person Account: in account reports. In addition, you can include the Is Person Account field in both account and contact reports. Your administrator may have given a different label to Person Account.

Mass Mail Merge

You can also create a report of your contact information, export that data to Microsoft® Excel®, and then do a mass mail merge using Microsoft® Word®.

View Filter for Account Reports

The standard View filter for account reports allows you to limit your account data according to the following options. These options vary depending on your organization’s edition and setup.

- My accounts: Shows accounts that you own.
- My account team accounts: Shows accounts where you are on the account team.
- My account team and my accounts: Shows accounts you own and those where you are on the account team.
- My team’s accounts: Shows your accounts and accounts owned by all of your subordinates in the role hierarchy.
- My territories: For organizations that use territory management, this option shows accounts that belong to the territories to which you are assigned.
- My territory team’s accounts: For organizations that use territory management, this option shows accounts that belong to your territories and your territories’ descendants.
- My team’s account team and their own accounts: For users who report to you in the role hierarchy, shows accounts they own or for which they are on the account team.
- All visible accounts: Shows all accounts that you can view, as determined by your sharing model.
- Customer Portal: If your organization uses a Salesforce Customer Portal, add the Customer Portal Account field to your account reports to view which accounts have contacts enabled to use the portal.

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")