---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04ce61d3d11deeab56ea3bfe9b0ac557ba9779d96e98a149a6fc2d151234c253
title: Sample Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81adef39eec3f6cb33d156b488739722c1607d93454408b2ad267e98a73772e4
description: Sample limits provide precise control over sample distribution to help ensure your organization’s compliance with governmental regulations and organizational policies. Use sample limit templates and rules based on products and accounts to enforce limits. Streamline administrative tasks, optimize resource allocation, and reduce audit risks, especially for new product launches or controlled substances.
products:
  - Life Sciences
release: "264"
---
# Sample Limits

Sample limits provide precise control over sample distribution to help ensure your organization’s compliance with governmental regulations and organizational policies. Use sample limit templates and rules based on products and accounts to enforce limits. Streamline administrative tasks, optimize resource allocation, and reduce audit risks, especially for new product launches or controlled substances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Create sample limit templates that contain the rules, operations, and limits to evaluate for each product and account. Assign sample limit templates to individual products or to parent products and their child products. Update the sample limit rules for individual products as needed.

Then, run a job to initialize individual accounts or account segments with the appropriate sample allocation amounts based on the sample limit template’s rules. Or set up automatic initialization to apply sample limits when new healthcare professional (HCP) and healthcare organization (HCO) accounts are created.

Each time a sales rep disburses a sample, a provider visit sample limit transaction record is created, and the related provider sample limit records update automatically. When disbursing samples, errors or warnings make sure that sales reps stay within the defined limits.

To replace the sample limits for an account or product, run a batch job to delete the existing provider sample limit records associated with the applied sample limit template. Then, apply a new template and run another job to create the new provider sample limit records for that account and product.

- **[Sample Limit Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_templates.htm&release=264.0.0&type=5)**  
    Sample limit templates contain the rules, operations, and limits to evaluate for each assigned product and account. View the sample limit templates included with Life Sciences Customer Engagement. Create generic templates that use default rules and conditions, or configure advanced templates with complex sample limit rules.
- **[Manage Sample Limit Template Product Assignments](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_template_assignments.htm&release=264.0.0&type=5)**  
    To enforce rules and manage distribution based on the template’s defined limits, assign sample limit templates to individual products or parent products and their child products.
- **[Update Sample Limit Rules for Products](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_rules.htm&release=264.0.0&type=5)**  
    See the template and sample limit rules applied to each product. To help ensure your organization’s compliance with governmental regulations and organizational policies, customize sample limit rules for individual products.
- **[Account Segments for Sample Limits](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_account_segments.htm&release=264.0.0&type=5)**  
    Group accounts into reusable segments by using Salesforce actionable lists. Use segments to customize business rules and configurations, such as sample limits, for different account groups. Create segments by using actionable segmentation with a data processing engine or by using List Builder for Data 360.
- **[Initialize Sample Limits and Create Sample Limit Records](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_create_update_jobs.htm&release=264.0.0&type=5)**  
    Sample limits rely on dedicated batch jobs and trigger handlers to handle large-scale data processing. These sample limit batch jobs automate the creation of provider sample limit records for each combination of account, product, and assigned sample limit template.
- **[Delete Sample Limit Rules for a Product](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_delete_rules.htm&release=264.0.0&type=5)**  
    To clear all limits for an account and product, delete the product's sample limit rules. Then, you can reestablish new rules for that product.
- **[Delete All Sample Limits for an Account](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_delete.htm&release=264.0.0&type=5)**  
    To remove outdated restrictions on sample distribution across all accounts, delete sample limits for a specific template. Then, you can apply new templates for those accounts.
- **[Monitor and Run Batch Jobs for Sample Limit Triggers](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_monitor_batch_jobs.htm&release=264.0.0&type=5)**  
    Sample limit trigger handlers use batch jobs to automate the processing of large volumes of records. Track the status and health of sample limit batch jobs, and reprocess records if the batch jobs fail.