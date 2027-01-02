---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a140b4c2d501a0b259e4489d0149ac177b8e8dd51c85b83b766bf3eb7bd69c3
title: Test Custom Integrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-test-custom-integrations.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-test-custom-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e2f77993b3eeb8034b8880effcad1e4dc3626f04e036b2d5fc535dde77e980
products:
  - AppExchange
---

# Test Custom Integrations

To test your custom integrations in a nonproduction environment, use AgentExchange App Analytics Simulation Mode. Submit an App Analytics query request and receive sample usage data.

## Before You Begin

| User Permissions Needed    |                |
| -------------------------- | -------------- |
| To enable simulation mode: | ModifyMetadata |

**note:** AgentExchange App Analytics is subject to certain usage restrictions as described in the [AgentExchange Program Policies](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/alliance-agreements-and-terms/salesforce-partner-program-policies.pdf).

To receive sample usage data, enable simulation mode, then submit a query request that includes a simulation mode package ID.

1.  Enable simulation mode in your test org using the Metadata API [AppAnalyticsSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_appanalyticssettings.htm) `enableSimulationMode` org preference.

2.  To simulate package usage log, usage summary, or subscriber snapshot downloads, complete the required fields in your SOAP API [AppAnalyticsQueryRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_appanalyticsqueryrequest.htm). Include `DataType`, and leave `OrganizationIDs` blank. For `PackageIDs`, include at least one simulation mode package ID that matches the scenario you’re testing.

    | Package Dataset | Simulation Mode Package ID                                                                                                                | Description                                                                                                                             |
    | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
    | Small Dataset   | `033xx00SIMsmall`                                                                                                                         | Contains a small amount of data. For use with all query types. Use this package ID to download data for any query-allowed timespan.     |
    | Large Dataset   | `033xx00SIMlarge`                                                                                                                         | Contains a large amount of data for two org IDs (`00Dxx00SIM00foo` and `00Dxx00SIM00bar`). For use only with package usage log queries. |
    | Empty Dataset   | Use any other 15-character package ID prefixed with `033xx00SIM`. Examples: <ul><li>`033xx00SIMempty`</li><li>`033xx00SIM44444`</li></ul> | Contains no data. For use with all query types. Use one of these package IDs to return an empty dataset.                                |

3.  Submit your query.

4.  Check your API request.


    1.  If successful, retrieve the App Analytics Query Request object created in the API request. The `DownloadURL` field populates when the request is completed.

    2.  If you get an error, edit your query. Use a smaller time window, such as a 14 days, or specify one org ID. Then resubmit your query.

5.  Download the comma-separated value (.csv) file containing sample usage data from the DownloadURL field in the App Analytics Query Request object.

## Result

**important:** When simulation mode is enabled, you can only access our sample usage data. Disable simulation mode to access your production data.
