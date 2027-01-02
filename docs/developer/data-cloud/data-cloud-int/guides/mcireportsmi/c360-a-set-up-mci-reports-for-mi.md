---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49cf9ba5dff1dbb97cec6c8cff1104d998073cd3186149701f479355493e2d24
title: Set Up MC Intelligence Reports for MI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/mcireportsmi/c360-a-set-up-mci-reports-for-mi.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-mci-reports-for-mi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d3809051bb417f4057efa9b55eb8995f9c40ede3ae2c2b01b85a039af167923
products:
  - Data 360
---
# Set Up MC Intelligence Reports for MI

Set up the MC Intelligence Reports connection to start the flow of report data into Marketing Intelligence (MI).

Before you begin:

- Complete [Create an API Service Account](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_token_api_generate.htm&type=5). You use the service account ID, private key, and discovery endpoint from the API service account when you configure the connector.

1.  In Marketing Intelligence, on the Data Management tab, click **New Pipeline**.

2.  Select the MC Intelligence Reports connector tile.

3.  Name your connection, and enter the service account ID, private key, and discovery endpoint from the prerequisite step.

4.  After authenticating, select your account, workspace, and the report you want to ingest.

    **note:** Make sure that your MCI report meets these requirements:

    - The report is in .csv format.
    - The report includes a date field.
    - If the report includes cost fields, the report also includes a currency field.

5.  On the mapping screen, map source fields from your MCI report to the target MI semantic data model fields.

6.  Validate the mapping, and then save and deploy the pipeline.

7.  Monitor processing progress in the Pipeline Deployment Monitor. Click the status link for your pipeline to view details.
