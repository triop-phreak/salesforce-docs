---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8e7959b24642e7a1a4367c49943d18557944f13a467d239765ecd93e019f95
title: Prepare Your Heretto Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/heretto/c360-a-prepare-your-heretto-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-heretto-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 749fa3b24fb394cd27dd55062fc141e4f15a847e4eed33d7b7e9a70a08e17af6
products:
  - Data 360
---
# Prepare Your Heretto Connection

Before you create a Heretto connection, complete these prerequisites. The Heretto connector uses a Secure File Transfer Protocol (SFTP) staging area to transfer your content to Data 360 and requires Secure Shell (SSH) key authentication. Create a staging area, generate an SSH key pair, and gather your connection details.
For instructions, see [Working with a Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md)

## Find Your Username and Hostname

After you create the [Staging Area](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#create-a-staging-area), Data 360 provides a username and hostname. You need to give this information to your Heretto Customer Support.

1. In Data 360, click **Setup**, and select **Data Cloud Setup**.
2. From the left navigation menu, click **Staging Area**.
3. From the staging area details page, locate the **Username** and **Host Name**.
4. Copy and save these values in a secure location. You need to give this information to your Heretto Support Representative. 

## Configure Heretto Publishing

Decide what content you want to upload to Data 360. 
Prepare the content and note the following stipulations:

- HTML5/Portal Scenario required: You must run a Publishing Scenario configured for HTML5 or Web Help output. Other output types are currently not supported by Data 360.
- Map Hierarchy restriction: Any topic or resource that is not explicitly dragged into or referenced within your active DITA Map hierarchy will be excluded from the generated package.
- Committed Content requirement: Any content not saved and committed to the architecture prior to launching the build will not be included. Ensure all open topics are saved in the editor, so that the cloud publishing engine fetches the latest iteration.
- Automated ZIP Packaging: Data 360 expects to receive a ZIP archive containing the output. The Heretto Publishing Engine automatically compresses HTML5 outputs into a single ZIP download. Once the build finishes in the Builds tab, simply download the packaged ZIP file directly from your browser. Ask your Heretto service representative for assistance if needed. 

Contact your Heretto support representative. Ask them to help you configure
a method to publish content to the Data 360 staging area over SFTP. Explain to the representative that you need to perform a DITA transformation where the output is an HTML5 zipped file. 

You will need to give the support representative:
- The **Host Name** from your [Staging Area](#find-your-username-and-hostname).
- The **Username** from your [Staging Area](#find-your-username-and-hostname).
- The **Private Key** from your [Generate an SSH Key Pair](https://developer.salesforce.com/docs/data/data-cloud-int/c360-a-staging-area.md#prerequisite-generate-an-ssh-key-pair)


## Next Steps

[Set Up a Heretto Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-heretto-connection.md)

[Create a Heretto Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-heretto-udlo.md)

[Heretto Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-heretto-connector-limitations.md)
