---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d64e91dce0dc07d73942059f806cb8df1300f89e727eaf2782950a965574584e
title: Configure Add-Ons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_addons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_addons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ed8590bcff36b42f3eb302cc8105bad96372cf5a6aaf41058d82510361b42ea
description: "Configure the add-ons available for Consumer Goods Trade Promotion Management: Dashboards, Reports, and Batches."
products:
  - Consumer Goods
release: "264"
---
# Configure Add-Ons

Configure the add-ons available for Consumer Goods Trade Promotion Management: Dashboards, Reports, and Batches.

1. **[Download Add-Ons](https://help.salesforce.com/s/articleView?id=ind.configure_addons.htm&release=264.0.0&type=5)**  
    Download add-ons from the add-on repository.
2. **[Install Salesforce CLI](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_source_code_using_sfdx.htm&release=264.0.0&type=5)**  
    You need Salesforce CLI, which is a Salesforce DX tool, to deploy your source code.
3. **[Deploy Reports](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_reports.htm&release=264.0.0&type=5)**  
    Deploy the CG managed package's report source code to your org to customize the out-of-the-box reports or add them to a dashboard.
4. **[Deploy Dashboards](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_dashboards.htm&release=264.0.0&type=5)**  
    Deploy dashboard source code in your org.
5. **[Assemble Batches Before Deploying Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_assemble_batches.htm&release=264.0.0&type=5)**  
    Your downloaded metadata zip file contains batches that can’t be deployed with other metadata. To successfully deploy your metadata, remove the unnecessary batches from the zip file.
6. **[Deploy Batches](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_deploy_batches.htm&release=264.0.0&type=5)**  
    Deploy batch source code in your org.
7. **[Log Out of Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_log_out_of_sfdx.htm&release=264.0.0&type=5)**  
    After deploying the reports, dashboards, and batches that you need, you can log out of your org.