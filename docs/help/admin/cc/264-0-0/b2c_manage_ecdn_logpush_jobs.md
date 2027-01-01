---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f49821bb697c402a17c2504c96b423792aef121d145b88f863c1b3baa40b83a
title: Manage Logpush Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manage_ecdn_logpush_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manage_ecdn_logpush_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 874b990cccd7dd3f922543f2fe0a486f95f28e297ded4632feaf29e32d67f467
description: Pause, edit, or delete the eCDN Logpush jobs configured for a zone on your B2C Commerce storefront. The Logpush table on the Logs tab lists every job configured for the zone, with a header counter such as Logpush (2) and You have used 2 out of 2 Logpush jobs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Logpush Jobs

Pause, edit, or delete the eCDN Logpush jobs configured for a zone on your B2C Commerce storefront. The Logpush table on the Logs tab lists every job configured for the zone, with a header counter such as Logpush (2) and You have used 2 out of 2 Logpush jobs.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To create the jobs that appear in this table, see [Create a Logpush Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_logpush_job.htm&release=264.0.0&type=5 "Create a Logpush job to stream eCDN request, security, and Page Shield logs from your B2C Commerce storefront continuously to a customer-owned destination. The New Logpush Job wizard walks through destination setup and job configuration in two steps."). The Logpush table shows these columns.

- **Dataset**: The dataset being pushed (HTTP Requests, Firewall Events, or Page Shield Events).
- **Destination**: A short summary of the destination, including provider logo, bucket or site, and any encryption flag.
- **Status**: Pushing when delivery is healthy, Pending when the destination hasn't been validated, or an error state.
- **Enabled**: Toggle the job on or off without deleting it.
- **Actions**: Per-row actions menu with Edit and Delete.

1. On the **Logs** tab, find the job you want to manage in the Logpush table.
2. To pause delivery without losing the configuration, switch the **Enabled** toggle off.
    
    The job remains in the table and counts toward the 2-job limit.
3. To change the destination, dataset, filter, or directives, open the row's actions menu and select **Edit**.
    
    A confirmation appears before destination-changing edits.
4. To permanently remove the job, open the row's actions menu, select **Delete**, and confirm.
    
    A confirmation appears before delete.