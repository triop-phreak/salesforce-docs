---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 176e3a98b89b9903504694b48c5d6a753841f406e920d194b69335d5c3bc3625
title: AgentExchange Marketplace Analytics FAQs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/partner-dashboard-faq.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/partner-dashboard-faq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e097ad7e8cbb9d47cf92053a2d183a47f182ff85fd7edb48ea56321e166880c
products:
  - AppExchange
---

# AgentExchange Marketplace Analytics FAQs

Find answers to common questions about AgentExchange Marketplace Analytics.

## Can I grant access to AgentExchange Marketplace Analytics but not other publishing features?

No. The Manage Listings permission provides access to all Partner Console features. We suggest assigning this permission to team members who also manage your company’s AgentExchange listing.

## What’s the earliest date AgentExchange Marketplace Analytics data is available?

AgentExchange Marketplace Analytics data is available for activity that occurred on your listing in August 2019 or later.

## Does AgentExchange Marketplace Analytics provide aggregated data for all public listings?

No. AgentExchange Marketplace Analytics provides only the data associated with your published listings.

## Is there an AgentExchange Marketplace Analytics API?

No. However, you can export raw data from AgentExchange Marketplace Analytics in .csv format for processing with other tools.

To export data, open Marketplace Analytics, select a listing and time period, and click Download Files.

## Why doesn’t data appear in my AgentExchange Marketplace Analytics activity summary or visualization?

Typically, this issue happens when AgentExchange Marketplace Analytics can’t find data for the selected time period or activity metric. Filter by different metrics, or change the time period.

## Can I view my consulting service listing in AgentExchange Marketplace Analytics?

Yes. AgentExchange Marketplace Analytics supports all listing types, including consulting service listings. If your listing doesn’t include a managed package, some activity metric data, such as installs, isn’t available.

## How often is AgentExchange Marketplace Analytics data updated?

AgentExchange Marketplace Analytics data is updated one time per day.

## Can I customize AgentExchange Marketplace Analytics visualizations?

Yes. From the global filter menu, you can adjust the time period in visualizations. For certain visualizations, you can choose the activity metrics that appear.

**note:** You can’t modify the layout of the dashboard or change the style or formatting of individual visualizations.

## Can I import external data into AgentExchange Marketplace Analytics?

No. Instead, export your AgentExchange Marketplace Analytics data, and combine it with your external data using another tool.

## Why doesn’t the sum of installs, demos, and test drives match the number of leads in AgentExchange Marketplace Analytics?

Typically, this issue happens when Web-to-Lead isn’t set up in your org, or when Web-to-Lead isn’t configured correctly. To learn more about Web-to-Lead, search for “Generate Leads from Your Website for Your Sales Teams” in Salesforce Help.

## Why doesn’t the number of license records in the License Management App match the number of installs in AgentExchange Marketplace Analytics?

In most cases, the number of license records in the License Management App (LMA) closely aligns with the number of installs shown in AgentExchange Marketplace Analytics. However, these numbers can sometimes fall out of alignment. This scenario typically occurs when customers don’t finish the installation process, or if the installation doesn’t succeed for another reason.


### Example
A customer visits your AgentExchange listing and decides to install your solution. Before the installation starts, AgentExchange asks the customer to confirm installation details and agree to Salesforce’s terms and conditions. After the customer clicks **Confirm and Install**, Marketplace Analytics records an install. To finish the installation, the customer logs in to their Salesforce org and clicks **Install** a final time. The LMA creates a license record after the install completes.

In the previous scenario, imagine that the customer clicked **Confirm and Install** but then exited the installation process. In this scenario, Marketplace Analytics records an install, but the no license record is created in the LMA.

## What’s the difference between a Get It Now click and an install in AgentExchange Marketplace Analytics?

AgentExchange Marketplace Analytics records several interactions when a customer installs your solution.

To start the installation process, a customer clicks **Get It Now** on your listing. Marketplace Analytics records this interaction as a Get It Now click. Next, the customer chooses a destination for the package and agrees to our terms and conditions. Then, the customer clicks **Confirm and Install**. Marketplace Analytics records this interaction as an install.
