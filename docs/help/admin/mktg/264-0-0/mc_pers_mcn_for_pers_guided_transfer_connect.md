---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 696412f804cc2837f6b9b691858a810e14833d9461975a6779718f3d7e55f0f0
title: Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8957f0853a02591c3f96c3e722cfd16709d7efaad64bc4ada71cefc3f3eb7f84
description: Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org

Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.

Before connecting your dataset, make sure to create an external client app. See [Create an External Client App for the Guided Transfer](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_eca_create.htm&release=264.0.0&type=5 "The first step in the guided transfer is to create an External Client App. You use this app in your Salesforce org to authorize Marketing Cloud Personalization to deploy your data model, data streams, and metadata to the org. Create a separate External Client App for each dataset that you connect.") for details.

If you also send data to your own Amazon S3 bucket, first set up the bucket and an IAM user in AWS. The IAM user needs read and write access to the bucket. Then expand **S3 Destination**, and enter the **Bucket Name**, **Target Directory**, **Region**, **Access Key ID**, and **Secret Access Key**. When you deploy, the guided transfer creates the Amazon S3 connection for your dataset from these details, so you don’t create the connector manually in Data 360.

To connect the dataset to your org:

1. In Marketing Cloud Personalization, go to **Settings** | **Salesforce Personalization** | **Guided Transfer**.
2. In the **Authenticate** step, locate the **Salesforce Connection** panel, and click **Show connection details**.
3. If you haven’t already, copy the **Callback URL** into your External Client App.
4. Enter the consumer key and consumer secret from your External Client App.
5. **Optional:** To connect to a sandbox org, select **Connect to a sandbox**.
6. Click **Establish Connection**, and then authorize the app in the Salesforce login window.
    
    When the connection succeeds, the panel shows **Connected**. For a sandbox org, the panel shows **Connected (Sandbox)**. If the panel later shows a connection error and requests that you re-establishg the connection, click **Show connection details**, and then click **Establish Connection** again.
7. **Optional:** Connect an Amazon S3 destination.
    
    If you don’t use Amazon S3, leave **S3 Destination** collapsed. When you deploy your metadata, deselect **Include S3 connection and streams**.

#### See Also

- [Create an External Client App for the Guided Transfer](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_eca_create.htm&release=264.0.0&type=5 "The first step in the guided transfer is to create an External Client App. You use this app in your Salesforce org to authorize Marketing Cloud Personalization to deploy your data model, data streams, and metadata to the org. Create a separate External Client App for each dataset that you connect.")
- [_Developer Documentation:_ Set Up Amazon S3 Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awss3-connection)
- [_Salesforce Help:_ IP Addresses Used by Data 360 Services](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5&language=en_US)