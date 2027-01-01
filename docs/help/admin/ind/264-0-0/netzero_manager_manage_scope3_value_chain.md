---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47ce0ee75ada1fb926e12c46e7660a1dbd1942a0f4af4d6a544a959b5440a0f5
title: Scope 3 Value Chain Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_scope3_value_chain.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_scope3_value_chain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c41d09ea92a9f6323d69a9e5e663b240b0d05d1ec35b54a35e5c1b009dc14973
description: You can use Scope 3 Value Chain analysis to categorize, visualize, and account for the scope 3 greenhouse gas emissions your company is indirectly responsible for.
products:
  - Net Zero
release: "264"
---
# Scope 3 Value Chain Data

You can use Scope 3 Value Chain analysis to categorize, visualize, and account for the scope 3 greenhouse gas emissions your company is indirectly responsible for.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Based on Greenhouse Gas Protocol’s Corporate Value Chain (Scope 3) Accounting and Reporting Standard, emissions are generally categorized into upstream emissions, downstream emissions, and uncategorized emissions.

Upstream emissions include your company’s purchased goods and used services. Downstream emissions include everything associated with your company’s goods and services reaching your customers and handling of end-of-life products.

Net Zero Cloud supports the accounting for scope 3 emissions, and specifically makes procurement-related scope 3 emissions easy to calculate.

The Scope 3 Hub offers a single point of management for your company’s procurement-related scope 3 emissions:

- Procurement emissions factor set datasets represent reference data that’s used to calculate an amount of currency as an approximate amount of tCO2e (metric tons of carbon-dioxide equivalent).
- Scope 3 procurement summary represents a group of scope 3 procurement items that quantify and classify specific spending and relate that to a carbon footprint.
- Setup Assistant guides you through a step-by-step checklist to set up Net Zero Cloud.
- Apply historical inflation rates to adjust the emissions factors so that procurement data from a year different from the emissions factor data can be used to do the calculations.

- **[Inflation Rate Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_inflation_rates.htm&release=264.0.0&type=5)**  
    Before matching scope 3 procurement summary, add any necessary inflation rates.
- **[Use Setup Assistant to Track Scope 3 Emissions Data](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_scope3_assistant.htm&release=264.0.0&type=5)**  
    Use the Setup Assistant to guide you through setting up Net Zero Cloud for tracking scope 3 emissions data.
- **[Manage Procurement Emissions Factor Sets Data](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_emission_dataset.htm&release=264.0.0&type=5)**  
    Use Net Zero Cloud’s United States Environmentally-Extended Input-Output (USEEIO) dataset to match emissions factors with your company data or to import your own emissions factor calculation model data.
- **[Scope 3 Carbon Footprints](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_carbon_footprint_procurement.htm&release=264.0.0&type=5)**  
    For easy reporting, create a carbon footprint for each fiscal year. If you want to separate emissions by attributes, such as region, or country, create multiple carbon footprint records for the same year. You can also roll multiple procurement summaries into a single carbon footprint record.
- **[Manage Suppliers](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_suppliers.htm&release=264.0.0&type=5)**  
    Add supplier information to aggregate supplier emissions data.
- **[Manage Scope 3 Procurement Summary](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_procurement_dataset.htm&release=264.0.0&type=5)**  
    Load and match your Scope 3 Procurement Summary to calculate and categorize your scope 3 emissions impact.
- **[Recalculate a Scope 3 Procurement Summary](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_procurement.htm&release=264.0.0&type=5)**  
    Any changes to the emissions factors or inflation rates after the original matching can cause the Scope 3 procurement summary records to go out of sync with the reference data. Recalculate the Scope 3 procurement summary if the related carbon footprint record isn’t locked.
- **[Delete Procurement Data](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_delete_proc_data.htm&release=264.0.0&type=5)**  
    Procurement emissions factor set records can be deleted, but only after all related scope 3 procurement item records and scope 3 procurement summary records have been unlinked or removed.