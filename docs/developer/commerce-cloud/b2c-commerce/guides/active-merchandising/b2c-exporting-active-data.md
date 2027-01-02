---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13084417ba7c60c9468bf6e00ebd0e312a12075b8a29a0d01df8e99fde43257c
title: Export Active Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/active-merchandising/b2c-exporting-active-data.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-exporting-active-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a7c639795fbeda7c08e80d321ec674eeb8a8d3bb5efc604a5c165e9d696ceef
products:
  - B2C Commerce
---
# Export Active Data

Active data doesn't need to be exported to be added to other instances. It’s always collected from the Production instance and automatically uploaded to any instance that uses it. Active data is only exported for extra analysis or reporting outside Salesforce B2C Commerce.

Exported active data files can't be reimported onto the same instance. It fails validation. However, upload and import the .csv file onto a Sandbox system for further analysis.





1.  Select **_site_** > **Merchant Tools** > **Online Marketing** > **Active Data** > **Import & Export.**

2.  On the Import & Export page, click **Download**.

3.  Click a file link to open it.

    The file has the following format:

    - First line is empty.
    - Second line contains the type of active data, either Product Active Data or Customer Active Data.
    - Third line contains column headers, which are the attribute IDs for the data included in the file.
    - Remaining lines contain active data values. The attribute value formats match the formats used for active data import.
