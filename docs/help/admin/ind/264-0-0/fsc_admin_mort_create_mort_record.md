---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ae2d3c61c343d0ff672ba512ce9271c5c89a6973198c45530ea32ec2282e917
title: Set Up and Use Mortgage Record Creation Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_create_mort_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_create_mort_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3299ef4847cbde4734f6f9d0bf47afdc242b3be53c6c89830edaff3f0c3cadea
description: Run the Create Financial Records process to generate financial records, such as financial accounts or property assets, from loan application data. Use the Mortgage Settings to define which records are created when this process runs.
products:
  - Financial Services
release: "264"
---
# Set Up and Use Mortgage Record Creation Settings

Run the Create Financial Records process to generate financial records, such as financial accounts or property assets, from loan application data. Use the Mortgage Settings to define which records are created when this process runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Enable the mortgage settings.
    
    1. From Setup, in the Quick Find box, enter Mortgage, and then select **Mortgage Settings**.
    
    1. Review the setting descriptions. Decide which records to generate when the Create Financial Records process runs for a closed loan application.
    2. Click **Enable** for each type of record to create.
2. Confirm the quick action on the record page.
    1. From Setup, click **Object Manager**.
    2. Click **Residential Loan Application**.
    3. Click **Page Layouts**.
    4. Click **Mobile & Lightning Actions**.
    5. Expand the Salesforce Mobile and Lightning Experience Actions section.
    6. Confirm that the Create Financial Records action is on the record page. If it’s not, add the action to the record page and save your changes.
3. Create a record.
    
    1. On the Residential Loan Application record page click **Create Financial Records**.
    
    Financial Records are created based on the mortgage settings creation settings enabled by your Salesforce admin.