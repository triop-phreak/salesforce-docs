---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf57e3bfca42c824878cf4ad4a270873738d776b3e6f3b1340b0c904b4089119
title: Install the Sales Concierge Service Process Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_sales_conc_for_cust_install_svc_proc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_conc_for_cust_install_svc_proc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20565785444554d70ffdf9b6eaa336c72e4779af3c264b7b1052a68ebde8ce7d
description: Activate the service process template from Unified Catalog, then copy its Product2 record ID. You replace placeholders in the Sales Concierge flows with this ID.
products:
  - Automotive
release: "264"
---
# Install the Sales Concierge Service Process Template

Activate the service process template from Unified Catalog, then copy its Product2 record ID. You replace placeholders in the Sales Concierge flows with this ID.

### Required Editions

| User Permissions Needed |
| --- |
| To install a Unified Catalog template: Unified Catalog Admin AND Context Service Admin |

Complete Prepare Your Org and Configure User Permissions for Automotive Sales Concierge for Customers.

The Sales Concierge service process (developer name SlsCncrgAutoSvcProc\_SalesConcierge) creates the Product2 record that the agent flows use to create cases for quotes and appraisals.

1. From the App Launcher, search for and select Unified Catalog.
2. Go to the Home tab.
3. Click **Templates**.
4. Search for and select Sales Concierge.
5. Install and activate the template.
    
    A Product2 record is created for the service process definition.
6. Open the installed service process record and copy its Product2 record ID from the URL.
    
    You replace the service process ID placeholders in the cloned Sales Concierge flows with this ID.