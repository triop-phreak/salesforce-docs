---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06eaaa4034bf36aa480da723967028dcb9d85ec191234385f81f74f05a68a4bd
title: Prepare Your Zendesk Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/zendesk/c360-a-prepare-your-zendesk-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-zendesk-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa2a997ef0c71d0ffaa8517db65d4967b1f4e5ef26c540084f011fe9fdb2b76
products:
  - Data 360
---
# Prepare Your Zendesk Connection

To set up a Zendesk connection with Data 360, you need to provide some details. Gather this information before you get started.

## Zendesk Authentication Details

Prepare the authentication details for the Zendesk environment you want to ingest.

1. **Domain URL**: Identify your Zendesk domain URL. It should have the following format: https://{subdomain}.zendesk.com.
2. **API Token**: Prepare your Zendesk email (username) and a Zendesk API token. The user associated with your username must have access to the content you want to ingest, as the Zendesk connector gets the same access permissions as this user. To get an API token, [generate a Zendesk API access token](https://support.zendesk.com/hc/en-us/articles/4408889192858-Managing-API-token-access-to-the-Zendesk-API#topic_bsw_lfg_mmb).

## Ingested Zendesk Content

If you want to ingest Zendesk Knowledge articles (unstructured data) into Data 360, decide which ones to ingest.

1. **Included Content Details**: You can ingest articles by their Zendesk Knowledge category and section. To do this, identify the specific categories or sections you want to ingest, and look at their URL. The identifying number is the string that follows `/categories` or `/sections`. For example, in the category URL `yourdomain.zendesk.con/knowledge/arrange/categories/33947411893029?brand_id=33559025487903`, the category number is `33947411893029`. For each section you include, make sure you know its parent category.
2. **Content Filtering Details**: If you want to include specific articles from a Zendesk Knowledge category or section, set the appropriate filters. You can filter by Zendesk tags or labels, and by date of creation or last update. Each filter you set narrows the filtering criteria. For example, if you include a label and filter by creation date, Data Cloud ingests only articles that match the specified category, have the specified label, and were created on or after the specified date.

- **Included Tags**: Articles with these tags are ingested.
- **Excluded Tags**: Articles with these tags aren’t ingested.
- **Included Labels**: Articles with these labels are ingested.
- **Excluded Labels**: Articles with these labels aren’t ingested.
  **note:** If an article has both an excluded and an included tag or label, it’s not ingested.
- **Created On or After Date**: Articles created on or after this date are ingested.
- **Last Updated On or After**: Articles that were last updated on or after this date are ingested.

## Next Step

- [Set Up a Zendesk Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-zendesk-connection.md)
