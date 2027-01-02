---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b971b60163bcb33b7c6c5aa9c8f4447e6f632d3512eb306ef46220fc575e5b9
title: Show Rep Availability for Transfer and Conference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/agent-availability.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/agent-availability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9a99dd6ec3e3d84b22f078291adae55b95d8654df08c66f6f56b23cc5098316
products:
  - Digital Engagement
---
# Show Rep Availability for Transfer and Conference

Bring Your Own Channel for CCaaS supports showing rep availability in the Omni-Channel transfer and conference UI. There are two options for showing rep availability.

- **Vendor-Provided Availability**. If a partner wants to provide availability data as part of the contacts list for transfer or conferencing, they can provide the rep availability as an availability field on the Contact object. This value is shown in the UI as an availability icon. In order for the UI to use the vendor-provided availability, the connector must also set `hasAgentAvailability` to true in the [`SharedCapabilitiesResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-sharedcapabilitiesresult.html).

- **Salesforce-Provided Availability**. If the partner doesn’t provide rep availability as part of the contacts list for transfer or conferencing (`hasAgentAvailability` is `false` in [`SharedCapabilitiesResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-sharedcapabilitiesresult.html)), Salesforce tries to map the contacts list to Salesforce reps in the current org and calculates the availability. This rep mapping is done based on the CallCenterRoutingMap entries. If there are matches, Salesforce shows the rep availability for matched reps. The rep availability is calculated based on the following criteria:

  - **Available**: Rep is available and has 100% percent capacity available.
  - **Busy**: Rep isn’t available.
  - **Offline**: Rep is offline in Omni-Channel.
