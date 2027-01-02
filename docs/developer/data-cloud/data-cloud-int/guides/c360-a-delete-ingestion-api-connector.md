---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92de903b4441d65ca22e8ccc0747b6b87883a596e96227bfe1bfe64401946522
title: Delete Ingestion API Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-delete-ingestion-api-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-delete-ingestion-api-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38f48fa1737b2d1f464a0a0c1934dd1ea918678b5a1cee43f62195dbe5c48caf
products:
  - Data 360
---
# Delete Ingestion API Connector

As an admin in Data 360, you can delete an Ingestion API connector.

| User Permissions Needed      |                                                             |
| ---------------------------- | ----------------------------------------------------------- |
| To add or remove connectors: | System Admin profile or Data Cloud Architect permission set |

1.  In Data Cloud, click **Data Cloud Setup**.

2.  Select Ingestion API from the left navigation bar.

3.  In the Ingestion API connectors setup table, find the connector name that you want to delete.

4.  Click the down arrow next to the connector name and click **Delete**. You can also delete on the connector setup page by clicking **Delete**.

5.  After you confirm, the API connector is deleted. Deleting a connector also deletes all associated Ingestion API data.

    **note:** API connectors can only be deleted after all associated data streams are removed. Delete the data stream before deleting an Ingestion API connector.
