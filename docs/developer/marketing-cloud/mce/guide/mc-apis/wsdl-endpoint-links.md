---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c51e8be8f4c50fd4bc36c60db16f709a08c237b3403236d42e4c067bb1e26e2
title: WSDL and Endpoint Links for the SOAP API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/wsdl-endpoint-links.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/wsdl-endpoint-links.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f0cc5a4bd6ed991a380e55fd174f917d9ade42ca907fb63a07882364715aafe
products:
  - Marketing Cloud Engagement
---
# WSDL and Endpoint Links for the SOAP API

When connecting to the SOAP API, use the WSDL file and service endpoint that are shown in Account Settings or Cloud Preferences, if API User is enabled. Your API calls don’t resolve if they are directed at another tenant’s SOAP API endpoint. Configure your development environment to support WS-Security for authentication to the web service.

## WSDL Link for Your Tenant

All instances: <https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/etframework.wsdl>

## SOAP API with Your Tenant's Endpoints

All instances: <https://YOUR_SUBDOMAIN.soap.marketingcloudapis.com/Service.asmx>

## Related Items

- _Salesforce Help_: [Determine Your Marketing Cloud Engagement Instance](https://help.salesforce.com/articleView?id=mktg.mc_overview_determine_your_marketing_cloud_instance.htm)
- [Your Subdomain and Your Tenant's Endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.md)
