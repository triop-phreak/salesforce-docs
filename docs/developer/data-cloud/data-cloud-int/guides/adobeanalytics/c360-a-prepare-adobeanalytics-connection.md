---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98cbc78a5719d4c3f52c9291a63bce442e0ff60e30eb8712f519368015424e3a
title: Prepare Your Adobe Analytics Connection (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/adobeanalytics/c360-a-prepare-adobeanalytics-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-adobeanalytics-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdec27b95f948c24a8a8ae1814673c25f03e8b4ca5e9e11903cdcc0f8c566e5d
products:
  - Data 360
---
# Prepare Your Adobe Analytics Connection (Beta)

Before you can set up an Adobe Analytics connection in Data 360, gather the required information and complete the necessary actions in Adobe Analytics.

## Confirm Adobe Analytics Access

| Product                   | Required?                 | Notes                                                                                                                              |
| ------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Adobe Analytics           | Required                  | Your company must have an active Adobe Analytics license. Foundation, Select, Prime, and Ultimate editions support this connector. |
| Adobe Launch              | Not sufficient on its own | Adobe Launch customers also need an Adobe Analytics license to set up this connector.                                              |
| Adobe Experience Platform | Not required              | Use Adobe Analytics to set up this connector. Adobe Experience Platform isn't required.                                            |

Give the service user access to the Adobe Analytics product profile, required API permissions, and the report suites that you want to use.

## Gather Info in Adobe Analytics

1. Identify the Adobe Analytics report suite that you want to use and gather its Report Suite ID.
2. Gather your Global Company ID.

## Create Adobe Developer Console Credentials

1. Create a project in [Adobe Developer Console](https://developer.adobe.com/console).
2. Add Adobe Analytics API to the project.
3. Create OAuth Server-to-Server credentials. Gather the Client ID, Client Secret, Organization ID (also called IMS Org ID), and Technical Account ID.

**note:** Adobe no longer supports creating JWT credentials. Existing JWT credentials continue to work. For new connections, use OAuth Server-to-Server credentials.

These requirements apply to the Adobe Analytics connector and the Adobe Analytics 2.0 connector.

## Next Steps

- [Create External Credentials for Adobe Analytics](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-adobeanalytics-cred.md)
