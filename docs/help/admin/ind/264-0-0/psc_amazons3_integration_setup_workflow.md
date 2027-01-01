---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73b3f4070170fb7f61496b3712f0896f2a5583e256d6303bae8f519c5a2293ba
title: Amazon S3 Integration Setup Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_amazons3_integration_setup_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_amazons3_integration_setup_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 374adbf435eea599fdaf2150e0423c86a92f4f1c581fbc636d92e0530c10f3c1
description: "Explore the steps to integrate Amazon S3 with Salesforce to access and upload files. The setup is divided into two key steps: File Access and File Upload. You can assign permissions to control which users can only access files and which users have permission to both access and upload them."
products:
  - Public Sector
release: "264"
---
# Amazon S3 Integration Setup Workflow

Explore the steps to integrate Amazon S3 with Salesforce to access and upload files. The setup is divided into two key steps: File Access and File Upload. You can assign permissions to control which users can only access files and which users have permission to both access and upload them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Prerequisite: Set Up Amazon S3

Before you connect to Salesforce, you must configure your external data storage system. This setup process involves creating an S3 bucket, along with IAM users, roles, and policies.

Step 1: Set Up File Access

First, set up file access so users can link files from Amazon S3 to a Salesforce record. This step requires you to assign the correct permissions to admins and business users and to set up the Salesforce connection to Amazon S3.

Step 2: Set Up File Upload

Lets users upload files directly to Amazon S3 from Salesforce. To enable this feature, you must assign specific user permissions and verify that the file upload path meets your requirements.