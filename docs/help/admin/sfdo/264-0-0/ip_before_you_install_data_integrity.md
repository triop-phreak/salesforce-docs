---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66e9ec4be35906b98651ab2a4013bfcd7cd87198c46c92db196593bffb2e0db9
title: Before You Install Data Integrity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ip_before_you_install_data_integrity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ip_before_you_install_data_integrity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff38d3756b741bd979efea28aaf9d55e10c588dad73e794c10bcaa833aa48062
description: Learn about prerequisites to install Data Integrity and what's included in the managed package.
products:
  - Nonprofit
release: "264"
---
# Before You Install Data Integrity

Learn about prerequisites to install Data Integrity and what's included in the managed package.

- **[Prerequisites](https://help.salesforce.com/s/articleView?id=sfdo.ip_before_you_install_data_integrity.htm&release=264.0.0&type=5)**  
    Make sure you fulfill these requirements before you install Data Integrity.
- **[What's Installed](https://help.salesforce.com/s/articleView?id=sfdo.ip_before_you_install_data_integrity.htm&release=264.0.0&type=5)**  
    When you install the Data Integrity manage package you get access to these tools and features.

## Prerequisites

Make sure you fulfill these requirements before you install Data Integrity.

You must have:

- A Salesforce Enterprise or Unlimited edition org with a Sales Cloud or Sales and Service Cloud license, and NPSP version 3.175 or later installed.
- My Domain enabled and deployed in your org.
- A license for **SFDO Insights Data Integrity** with a current start date. You can install Data Integrity if the start date is in the future, but you won't be able to use the app until the date that the license is active. Conversely, if your license expires you'll receive an error message and jobs will not run.
- A **SFDO Insights Data Integrity Addon Contacts** license for each additional 10,000 Contacts over the first set of 10,000 records.

## What's Installed

When you install the Data Integrity manage package you get access to these tools and features.

- Address standardization updates to ensure addresses meet global standards.
- An active Matching Rule named Insights Platform Contact Matching Rule, and access to Duplicate Jobs to find duplicate Contacts.
- National Change of Address (NCOA) updates to keep up with constituents who register a forwarding address. You'll need a Melissa Data SmartMover license for constituents in the U.S. and Canada, and a Data8 license for those in the UK.

The Data Integrity application has these tabs:

- Get Started—Get quick access to set up an NCOA provider, schedule address standardization and NCOA updates, set up Matching Rules, and see and merge duplicates.
- Address Updates—Schedule one-time and recurring address standardization and NCOA updates.
- Settings—Set up an NCOA provider, and delete or export data for data compliance purposes.
- Contact Merge—See and merge duplicate Contacts.