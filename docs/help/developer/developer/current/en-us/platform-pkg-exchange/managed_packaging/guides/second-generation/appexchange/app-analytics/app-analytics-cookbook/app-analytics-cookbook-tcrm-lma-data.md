---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d46866f641c7f115a4a598a5c2de3162895cf1a2b2af1c4023d99972b4a83f45
title: Connect to Your License Management App Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-cookbook/app-analytics-cookbook-tcrm-lma-data.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-cookbook-tcrm-lma-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10368768834ce6c81447c9dc1d262a78c5522707fb7dc1d19d8a50de5c75e701
products:
  - AppExchange
---

# Connect to Your License Management App Data

Create an SFDC_Local connection to your License Management App (LMA) data.

## Before You Begin

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience                           |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

In your org in Analytics Studio in CRM Analytics:

1.  Click **Data Manager**.
2.  Click **Connect**.
3.  Click **Connect to Data**.
4.  Click **SFDC_LOCAL**.
5.  Click **Account**.
6.  Click **Continue**.
7.  Select all fields.
8.  Click **Continue**.
9.  Click **Save**.
10. Repeat steps 2 through 8 to connect to these objects.

    - **Lead**
    - **sfLma**License**c**
    - **sfLma**Package**c**
    - **sfLma**Package_Version**c**

11. Next to Account, click the down arrow.
12. Click **Run Data Sync**.
13. Repeat step 11 for these objects in your Connect window.

    - **Lead**
    - **sfLma**License**c**
    - **sfLma**Package**c**
    - **sfLma**Package_Version**c**
