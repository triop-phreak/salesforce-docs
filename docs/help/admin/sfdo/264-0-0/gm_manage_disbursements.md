---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6bd8021d400776ccf4815b6ffea208ccaac90d35c811d0e292c418bbbb68696
title: Manage Disbursements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_manage_disbursements.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_manage_disbursements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d7b804e599ab61c8bde4c8121792565108e77f4482af96e7bd97eca9b23a0b8
description: Set up disbursements in Grants Management to track outgoing funds.
products:
  - Nonprofit
release: "264"
---
# Manage Disbursements

Set up disbursements in Grants Management to track outgoing funds.

- **[Create a Disbursement](https://help.salesforce.com/s/articleView?id=sfdo.gm_manage_disbursements.htm&release=264.0.0&type=5)**  
    A Disbursement helps schedule and track outgoing funds to funding recipients. It’s important to note this doesn’t perform the act of disbursement, such as depositing funds into a recipient's bank account.

## Create a Disbursement

A Disbursement helps schedule and track outgoing funds to funding recipients. It’s important to note this doesn’t perform the act of disbursement, such as depositing funds into a recipient's bank account.

1. While viewing a Funding Request that has an Awarded Amount, click **Create Disbursements**.
    
    ![Create Disbursement on the Funding Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/create_disbursement_1.png)
2. Enter the Number of Disbursements. For example, enter 4 for four separate payments to the awardee.
3. Select the disbursement frequency in Interval and Period. For example, an Interval of 1 and Period of Month indicates one payment every month for 4 months.
4. Select a First Date when the initial disbursement begins.
5. Enter the total Amount of the Funding Request to disburse, if different from the Amount Awarded. You can’t disburse funds greater than the Amount Awarded, but you can disburse less.
6. Click **Calculate** to calculate a disbursement schedule based on the Number of Disbursements, Interval, Period, First Date, and Amount fields.
7. Click **Save**.
    
    ![Schedule Disbursements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/resources-product/images/create_disbursement_2.png)