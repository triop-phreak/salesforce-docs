---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dd0c6985ff9e09a3ef859559e6f5fc3d2e91f355f046b9add6a746eb45dac6f
title: Site Bulk Upload
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_site_bulk_upload_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_site_bulk_upload_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8345890f57831821529401a22a9ed654a4be8f54134ecaadc05c082eedf20986
description: You can bulk upload site data to accelerate the quoting process. Large commercial and industrial customers with many service points can efficiently upload site data by using CSV files. It enables sales support teams and Salesforce admins to import large volumes of service point (site) data directly into an Opportunity or Quote by using standard CSV files.
products:
  - Energy and Utilities
release: "264"
---
# Site Bulk Upload

You can bulk upload site data to accelerate the quoting process. Large commercial and industrial customers with many service points can efficiently upload site data by using CSV files. It enables sales support teams and Salesforce admins to import large volumes of service point (site) data directly into an Opportunity or Quote by using standard CSV files.

In the commercial and industrial energy market, sales representatives often manage quotes for large utility customers who operate across extensive networks. A single opportunity, such as a quote for a national retail chain or a manufacturing conglomerate, can involve thousands of distinct service points. Each site requires specific details—such as Market Identifiers, Estimated Annual Consumption (EAC), and Service Types—to be accurately captured for pricing.

Traditionally, capturing this data involves manual entry, which creates a significant bottleneck in the quoting lifecycle and increases the risk of data entry errors. Site bulk upload addresses this challenge by automating the ingestion of customer data.

Upload your sites in bulk to gain these advantages:

- **Automate Data Ingestion**: Rapidly upload and process large datasets (up to 10,000 sites) from a single CSV file, eliminating the need for manual record creation.
- **Ensure Data Accuracy**: Validate the site data before importing it. The system detects issues such as missing headers or unmapped fields, so you can preview and correct errors before submitting the data to the system.
- **Map Data Flexibly**: Map columns from a customer's CSV file to the appropriate system fields dynamically. This flexibility makes sure that files aren’t perfectly pre-formatted before upload.
- **Manage Data Granularly**: Supplement the bulk upload process with an **Add Manually** option, allowing users to enter or adjust individual site details as needed without re-uploading the entire file.
- **Integrate with Quoting Flows**: Start the upload process directly from an Opportunity or Quote page, ensuring that imported sites are automatically associated with the correct business transaction.

- **[Set Up Bulk Site Upload](https://help.salesforce.com/s/articleView?id=ind.ene_setup_site_bulk_upload.htm&release=264.0.0&type=5)**  
    Enable, configure, and verify the essential features, user permissions, flows, and constraint models to fully implement the bulk site upload feature for Energy and Utilities Cloud.
- **[Upload Sites in Bulk](https://help.salesforce.com/s/articleView?id=ind.ene_upload_sites_bulk.htm&release=264.0.0&type=5)**  
    Upload a CSV file containing customer site information to add multiple sites to an opportunity at once.
- **[Customize Site Upload in Bulk](https://help.salesforce.com/s/articleView?id=ind.ene_customize_site_upload_bulk.htm&release=264.0.0&type=5)**  
    Select to use only one upload method, define mandatory columns for the uploaded CSV files, set opportunity product recipient fields for mapping, and exclude the manual site creation process.
- **[Troubleshooting Bulk Site Upload](https://help.salesforce.com/s/articleView?id=ind.ene_troubleshooting_bulk_site_upload.htm&release=264.0.0&type=5)**  
    Troubleshoot common errors related to the automatic mapping feature, upload notifications, and CSV data failures.