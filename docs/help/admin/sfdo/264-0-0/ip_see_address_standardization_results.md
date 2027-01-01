---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bab0d9dea82b5783a01fffea85448cdcc382c0c73c330a30e73a6ae6bfc88619
title: See Address Standardization Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ip_see_address_standardization_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ip_see_address_standardization_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07cf0a4bdcd780119e799560134cefa1c1ebda3740bde10c6751ca08e0361b04
description: View the results of address standardization results and learn how Data Integrity handles errors.
products:
  - Nonprofit
release: "264"
---
# See Address Standardization Results

View the results of address standardization results and learn how Data Integrity handles errors.

- **[Address Standardization Results](https://help.salesforce.com/s/articleView?id=sfdo.ip_see_address_standardization_results.htm&release=264.0.0&type=5)**  
    View the results of an address standardization update.
- **[Error Handling](https://help.salesforce.com/s/articleView?id=sfdo.ip_see_address_standardization_results.htm&release=264.0.0&type=5)**  
    Data Integrity has a robust system for logging transient Melissa Data and core API errors, as well as automatically attempting retries on failure.

## Address Standardization Results

View the results of an address standardization update.

1. Click the **Update Schedule** tab.
2. Find the job in the **In Progress and Past Updates** section. Jobs can be in one of these states:
    
    - In progress jobs are indicated by an In Progress Ring icon.
    - Successfully completed jobs have a white checkmark inside a green circle.
    - Partially successful jobs are signified by a white checkmark inside an orange circle.
3. Click the address standardization update you want to see.
4. Click a tab to see results:
    
    - **Overview**: See the number of addresses standardized, the total number of addresses reviewed, and the number of errors.
    - **All Updates**: See the status for each address that was reviewed. You can also search by address or status.
    - **Details**: See details about the update, including the start and finish date and time.
    - **Errors**: See a list of errors that were found during the update. Run the job again if you get any errors.
5. Optionally, from the **All Updates** tab, click the **Download** button to obtain a CSV file with all addresses in the update, including the current address, prior address, and status.

After an address standardization update, you'll also see these changes on Address records:

- The **Verified** checkbox will be selected for all addresses that were evaluated in the update.
- The **Verified Date** will be updated for all addresses that were evaluated in the update.
- The **Ambiguous** checkbox will be selected on addresses for which no matching address was found.

## Error Handling

Data Integrity has a robust system for logging transient Melissa Data and core API errors, as well as automatically attempting retries on failure.

This system:

- Breaks large requests for **Addresses** from the CRM into a number of batches, enabling job processing to continue regardless of failure for a subset of these batches. The average batch contains about 30,000 records.
- Displays error count for partially successful address standardization jobs on the **Overview** tab of the results interface.

Furthermore, after receiving an error:

- Failed API calls to Melissa Data for Address Standardization, NCOA, and Contact Standardization updates are automatically retried in case of network errors. Each batch sent to Melissa Data contains up to 100 records. Data Integrity attempts 3 retries per batch.
- Data Integrity automatically attempts retries following errors fetching access tokens from the CRM Core API. The application attempts up to 4 retries over 5 seconds.

Data Integrity does not attempt a retry and the job fails in these scenarios:

- Melissa Data SmartMover license key has expired or is invalid.
- Melissa Data service is down.

If you have a partially successful Address Standardization, NCOA, or Contact Standardization job:

- Review the Data Integrity installation prerequisites and complete any missed steps.
- View the [Manage Bulk Data Load Jobs](https://help.salesforce.com/s/articleview?id=xcloud.monitoring_async_api_jobs_overview.htm&type=5) within Salesforce Setup.

Then run the job again.