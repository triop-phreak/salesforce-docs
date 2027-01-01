---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c882b0d4be441be2449a050a2ede0f209de3aa1d5f63b5e2330765f98a0abaab
title: Download Logs with Logpull
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_download_ecdn_logs_logpull.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_download_ecdn_logs_logpull.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70c9a11a7e3ddf0881bb418ddc2b1d4e2111fefa9fdf91f80b284e932d981a84
description: Use Logpull to download recent eCDN request logs for a zone on your B2C Commerce storefront on demand. Logs are available for the past 7 days only.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Download Logs with Logpull

Use Logpull to download recent eCDN request logs for a zone on your B2C Commerce storefront on demand. Logs are available for the past 7 days only.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To stream logs continuously to a customer-owned destination instead, see [Create a Logpush Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_logpush_job.htm&release=264.0.0&type=5 "Create a Logpush job to stream eCDN request, security, and Page Shield logs from your B2C Commerce storefront continuously to a customer-owned destination. The New Logpush Job wizard walks through destination setup and job configuration in two steps.").

1. On the **Logs** tab, in the **Logpull** section, select one or more dates.
    
    Use **Select All Dates** to pick the full week.
2. For each selected date, choose an hour from the **Time** dropdown.
3. Click **Request Logs**.

The download link is delivered when the request is processed.